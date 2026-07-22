import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/app/PageHeader";
import { useMockData } from "@/context/mock-data-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { BpnGrade } from "@/types";

export const Route = createFileRoute("/app/analytics")({
  component: AnalyticsPage,
});

const GRADE_ORDER: BpnGrade[] = ["BPN-A", "BPN-B", "BPN-C", "BPN-D", "BPN-E", "BPN-X"];
const COLORS = ["#10b981", "#84cc16", "#f59e0b", "#f97316", "#ef4444", "#71717a"];

function AnalyticsPage() {
  const { devices, passports } = useMockData();

  const byBrand = Object.entries(
    devices.reduce<Record<string, number>>((acc, d) => {
      acc[d.brand] = (acc[d.brand] ?? 0) + 1;
      return acc;
    }, {}),
  ).map(([brand, count]) => ({ brand, count }));

  const grade = GRADE_ORDER.map((g) => ({
    name: g,
    value: passports.filter((p) => p.grade === g).length,
  })).filter((d) => d.value > 0);

  const risk = ["Low", "Medium", "High", "Critical"].map((r) => ({
    risk: r,
    count: passports.filter((p) => p.risk === r).length,
  }));

  const cycles = devices
    .slice()
    .sort((a, b) => a.cycleCount - b.cycleCount)
    .map((d, i) => ({ idx: i + 1, health: d.batteryHealth, cycles: d.cycleCount }));

  return (
    <div>
      <PageHeader
        title="Analytics"
        description="Insights across your certified battery fleet."
      />
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Grade Distribution</CardTitle></CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={grade} dataKey="value" nameKey="name" outerRadius={100} label>
                  {grade.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Devices by Brand</CardTitle></CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byBrand}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="brand" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Bar dataKey="count" fill="var(--color-primary)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Risk Distribution</CardTitle></CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={risk}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="risk" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  <Cell fill="#10b981" />
                  <Cell fill="#f59e0b" />
                  <Cell fill="#f97316" />
                  <Cell fill="#ef4444" />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Health vs Cycles</CardTitle></CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={cycles}>
                <defs>
                  <linearGradient id="hv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="cycles" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Area type="monotone" dataKey="health" stroke="var(--color-primary)" fill="url(#hv)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
