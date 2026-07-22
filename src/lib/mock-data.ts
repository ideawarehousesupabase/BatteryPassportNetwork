import type { BatteryPassport, BpnGrade, Device, RiskLevel, ComplianceStatus } from "@/types";

// Deterministic PRNG so demos are stable across reloads.
function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const BRANDS: Array<{ brand: string; models: string[] }> = [
  { brand: "Apple", models: ["iPhone 12", "iPhone 13", "iPhone 13 Pro", "iPhone 14", "iPhone 15"] },
  { brand: "Samsung", models: ["Galaxy S21", "Galaxy S22", "Galaxy S23", "Galaxy Note 20"] },
  { brand: "Google", models: ["Pixel 6", "Pixel 7", "Pixel 8"] },
  { brand: "OnePlus", models: ["OnePlus 9", "OnePlus 10 Pro", "OnePlus 11"] },
  { brand: "Xiaomi", models: ["Mi 11", "Mi 12", "Redmi Note 12"] },
];

const BATTERY_TYPES = ["Li-ion", "Li-Polymer"];

export function gradeForHealth(healthPct: number, authentic: boolean): BpnGrade {
  if (!authentic) return "BPN-X";
  if (healthPct >= 95) return "BPN-A";
  if (healthPct >= 85) return "BPN-B";
  if (healthPct >= 70) return "BPN-C";
  if (healthPct >= 55) return "BPN-D";
  if (healthPct >= 40) return "BPN-E";
  return "BPN-X";
}

export function riskForGrade(grade: BpnGrade): RiskLevel {
  switch (grade) {
    case "BPN-A":
    case "BPN-B":
      return "Low";
    case "BPN-C":
      return "Medium";
    case "BPN-D":
      return "High";
    default:
      return "Critical";
  }
}

export function complianceForGrade(grade: BpnGrade): ComplianceStatus {
  if (grade === "BPN-A" || grade === "BPN-B" || grade === "BPN-C") return "Compliant";
  if (grade === "BPN-D") return "Review";
  return "Non-Compliant";
}

function commercialLifeMonths(healthPct: number, cycles: number): number {
  // Rough mock: healthier + lower cycles → longer commercial life.
  const base = Math.round(healthPct / 5) - Math.floor(cycles / 250);
  return Math.max(0, Math.min(24, base));
}

function summaryFor(grade: BpnGrade, health: number, life: number, authentic: boolean): string {
  if (!authentic) {
    return "Battery authenticity could not be verified. Replacement components detected outside OEM specifications — recommend removal from resale pipeline pending manual review.";
  }
  if (grade === "BPN-A" || grade === "BPN-B") {
    return `Battery health remains excellent at ${health}%. Electrochemical signature aligns with an authentic cell, and residual commercial life is estimated at ${life} months. Cleared for premium resale tier.`;
  }
  if (grade === "BPN-C") {
    return `Battery shows moderate degradation at ${health}% with stable chemistry. Suitable for standard resale with an estimated ${life} months of residual commercial life.`;
  }
  if (grade === "BPN-D") {
    return `Battery health is reduced to ${health}%. Recommend disclosure at point of sale; residual commercial life estimated at ${life} months. Monitor for early swelling or thermal drift.`;
  }
  return `Battery is significantly degraded (${health}%). Recommend replacement before resale; residual commercial life below viability threshold.`;
}

export interface MockDataset {
  devices: Device[];
  passports: BatteryPassport[];
}

export function buildMockDataset(seed = 42): MockDataset {
  const rand = mulberry32(seed);
  const devices: Device[] = [];
  const passports: BatteryPassport[] = [];
  const now = Date.now();

  for (let i = 0; i < 20; i++) {
    const b = BRANDS[Math.floor(rand() * BRANDS.length)];
    const model = b.models[Math.floor(rand() * b.models.length)];
    const health = Math.round(35 + rand() * 65); // 35..100
    const cycles = Math.round(50 + rand() * 1500);
    const authentic = rand() > 0.15;
    const replacementStatus = authentic
      ? rand() > 0.7
        ? "OEM Replacement"
        : "Original"
      : rand() > 0.5
        ? "Third-Party"
        : "Unknown";
    const deviceId = `DEV-${(1000 + i).toString()}`;
    const addedAt = now - Math.floor(rand() * 60) * 86400000;

    const device: Device = {
      id: deviceId,
      brand: b.brand,
      model,
      serialNumber: `SN${Math.floor(rand() * 1e9)
        .toString()
        .padStart(9, "0")}`,
      batteryHealth: health,
      cycleCount: cycles,
      batteryType: BATTERY_TYPES[Math.floor(rand() * BATTERY_TYPES.length)],
      replacementStatus: replacementStatus as Device["replacementStatus"],
      passportStatus: rand() > 0.15 ? "Generated" : "Pending",
      addedAt,
    };
    devices.push(device);

    if (device.passportStatus === "Generated") {
      const grade = gradeForHealth(health, authentic);
      const life = commercialLifeMonths(health, cycles);
      passports.push({
        id: `BPN-${(2000 + i).toString()}`,
        deviceId,
        grade,
        commercialLifeMonths: life,
        authenticity: authentic ? "Verified" : rand() > 0.5 ? "Suspect" : "Unverified",
        risk: riskForGrade(grade),
        compliance: complianceForGrade(grade),
        aiSummary: summaryFor(grade, health, life, authentic),
        generatedAt: addedAt + 3600_000,
      });
    }
  }

  return { devices, passports };
}

export function generatePassportForDevice(device: Device): BatteryPassport {
  const authentic = device.replacementStatus !== "Third-Party" && device.replacementStatus !== "Unknown";
  const grade = gradeForHealth(device.batteryHealth, authentic);
  const life = commercialLifeMonths(device.batteryHealth, device.cycleCount);
  return {
    id: `BPN-${Math.floor(Math.random() * 9000 + 1000)}`,
    deviceId: device.id,
    grade,
    commercialLifeMonths: life,
    authenticity: authentic ? "Verified" : "Suspect",
    risk: riskForGrade(grade),
    compliance: complianceForGrade(grade),
    aiSummary: summaryFor(grade, device.batteryHealth, life, authentic),
    generatedAt: Date.now(),
  };
}