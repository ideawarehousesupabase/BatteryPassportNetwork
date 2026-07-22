import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/app/PageHeader";
import { KpiCard } from "@/components/app/KpiCard";
import { useMockData } from "@/context/mock-data-context";
import {
  ShieldCheck,
  Smartphone,
  AlertTriangle,
  TrendingUp,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GradeBadge } from "@/components/app/GradeBadge";
import type { BpnGrade } from "@/types";

export const Route = createFileRoute("/app/dashboard")({
  component: DashboardPage,
});

const GRADE_ORDER: BpnGrade[] = ["BPN-A", "BPN-B", "BPN-C", "BPN-D", "BPN-E", "BPN-X"];
const GRADE_COLORS: Record<BpnGrade, string> = {
  "BPN-A": "#10b981",
  "BPN-B": "#84cc16",
  "BPN-C": "#f59e0b",
  "BPN-D": "#f97316",
  "BPN-E": "#ef4444",
  "BPN-X": "#71717a",
};

function DashboardPage() {
  const { devices, passports } = useMockData();

  const totalDevices = devices.length;
  const passportsGenerated = passports.length;
  const highRisk = passports.filter((p) => p.risk === "High" || p.risk === "Critical").length;
  const avgHealth =
    devices.length > 0
      ? Math.round(devices.reduce((s, d) => s + d.batteryHealth, 0) / devices.length)
      : 0;

  const gradeData = GRADE_ORDER.map((g) => ({
    name: g,
    value: passports.filter((p) => p.grade === g).length,
    color: GRADE_COLORS[g],
  })).filter((d) => d.value > 0);

  const healthBuckets = [
    { range: "40–55%", min: 40, max: 55 },
    { range: "55–70%", min: 55, max: 70 },
    { range: "70–85%", min: 70, max: 85 },
    { range: "85–95%", min: 85, max: 95 },
    { range: "95–100%", min: 95, max: 101 },
  ].map((b) => ({
    range: b.range,
    count: devices.filter((d) => d.batteryHealth >= b.min && d.batteryHealth < b.max).length,
  }));

  const trend = Array.from({ length: 8 }).map((_, i) => ({
    week: `W${i + 1}`,
    passports: Math.round(3 + Math.sin(i / 2) * 3 + i * 1.5),
    risk: Math.max(0, Math.round(2 + Math.cos(i / 2) * 1.5)),
  }));

  const recent = [...passports].sort((a, b) => b.generatedAt - a.generatedAt).slice(0, 5);

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Real-time overview of your battery risk certification pipeline."
        actions={
          <Button asChild>
            <Link to="/app/devices">Manage Devices</Link>
          </Button>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label="Devices Tracked" value={totalDevices} icon={Smartphone} accent="brand" />
        <KpiCard
          label="Passports Issued"
          value={passportsGenerated}
          icon={ShieldCheck}
          accent="brand"
        />
        <KpiCard
          label="High Risk"
          value={highRisk}
          hint="Devices requiring review"
          icon={AlertTriangle}
        />
        <KpiCard label="Avg Battery Health" value={`${avgHealth}%`} icon={TrendingUp} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Certification Trend</CardTitle>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trend}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="week" stroke="var(--color-muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: 8,
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="passports"
                  stroke="var(--color-primary)"
                  strokeWidth={2}
                  dot={false}
                />
                <Line type="monotone" dataKey="risk" stroke="#ef4444" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Grade Distribution</CardTitle>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={gradeData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={50}
                  outerRadius={90}
                  paddingAngle={2}
                >
                  {gradeData.map((d) => (
                    <Cell key={d.name} fill={d.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: 8,
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Battery Health Distribution</CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={healthBuckets}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="range" stroke="var(--color-muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: 8,
                  }}
                />
                <Bar dataKey="count" fill="var(--color-primary)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Passports</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recent.length === 0 && (
              <p className="text-sm text-muted-foreground">No passports issued yet.</p>
            )}
            {recent.map((p) => {
              const device = devices.find((d) => d.id === p.deviceId);
              return (
                <Link
                  key={p.id}
                  to="/app/passports/$passportId"
                  params={{ passportId: p.id }}
                  className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-muted/50"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">
                      {device ? `${device.brand} ${device.model}` : p.deviceId}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      {p.id}
                    </p>
                  </div>
                  <GradeBadge grade={p.grade} />
                </Link>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
