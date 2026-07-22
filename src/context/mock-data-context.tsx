import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { BatteryPassport, Device } from "@/types";
import { buildMockDataset, generatePassportForDevice } from "@/lib/mock-data";

interface MockDataContextValue {
  devices: Device[];
  passports: BatteryPassport[];
  addDevice: (d: Omit<Device, "id" | "addedAt" | "passportStatus">) => Device;
  deleteDevice: (id: string) => void;
  generatePassport: (deviceId: string) => BatteryPassport | null;
}

const MockDataContext = createContext<MockDataContextValue | null>(null);

export function MockDataProvider({ children }: { children: ReactNode }) {
  const initial = useMemo(() => buildMockDataset(42), []);
  const [devices, setDevices] = useState<Device[]>(initial.devices);
  const [passports, setPassports] = useState<BatteryPassport[]>(initial.passports);

  const value: MockDataContextValue = {
    devices,
    passports,
    addDevice: (input) => {
      const nextIdx = devices.length + 1;
      const device: Device = {
        ...input,
        id: `DEV-${(1000 + nextIdx).toString()}`,
        passportStatus: "Pending",
        addedAt: Date.now(),
      };
      setDevices((prev) => [device, ...prev]);
      return device;
    },
    deleteDevice: (id) => {
      setDevices((prev) => prev.filter((d) => d.id !== id));
      setPassports((prev) => prev.filter((p) => p.deviceId !== id));
    },
    generatePassport: (deviceId) => {
      const device = devices.find((d) => d.id === deviceId);
      if (!device) return null;
      const existing = passports.find((p) => p.deviceId === deviceId);
      if (existing) return existing;
      const passport = generatePassportForDevice(device);
      setPassports((prev) => [passport, ...prev]);
      setDevices((prev) =>
        prev.map((d) => (d.id === deviceId ? { ...d, passportStatus: "Generated" } : d)),
      );
      return passport;
    },
  };

  return <MockDataContext.Provider value={value}>{children}</MockDataContext.Provider>;
}

export function useMockData() {
  const ctx = useContext(MockDataContext);
  if (!ctx) throw new Error("useMockData must be used inside MockDataProvider");
  return ctx;
}