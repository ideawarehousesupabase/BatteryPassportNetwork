export type BpnGrade = "BPN-A" | "BPN-B" | "BPN-C" | "BPN-D" | "BPN-E" | "BPN-X";
export type RiskLevel = "Low" | "Medium" | "High" | "Critical";
export type ComplianceStatus = "Compliant" | "Review" | "Non-Compliant";
export type ReplacementStatus = "Original" | "OEM Replacement" | "Third-Party" | "Unknown";
export type PassportStatus = "Generated" | "Pending" | "Draft";

export interface AppUser {
  id: string;
  companyName: string;
  fullName: string;
  email: string;
  createdAt: number;
}

export interface Device {
  id: string;
  brand: string;
  model: string;
  serialNumber: string;
  batteryHealth: number; // %
  cycleCount: number;
  batteryType: string;
  replacementStatus: ReplacementStatus;
  passportStatus: PassportStatus;
  addedAt: number;
}

export interface BatteryPassport {
  id: string;
  deviceId: string;
  grade: BpnGrade;
  commercialLifeMonths: number;
  authenticity: "Verified" | "Unverified" | "Suspect";
  risk: RiskLevel;
  compliance: ComplianceStatus;
  aiSummary: string;
  generatedAt: number;
}