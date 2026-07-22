import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/app/PageHeader";
import { EmptyState } from "@/components/app/EmptyState";
import { useMockData } from "@/context/mock-data-context";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { GradeBadge } from "@/components/app/GradeBadge";
import { RiskBadge, ComplianceBadge } from "@/components/app/StatusBadge";
import { ShieldCheck, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/app/passports/")({
  component: PassportsPage,
});

function PassportsPage() {
  const { passports, devices } = useMockData();
  const [query, setQuery] = useState("");

  const filtered = passports.filter((p) => {
    const q = query.toLowerCase();
    const d = devices.find((x) => x.id === p.deviceId);
    return (
      !q ||
      p.id.toLowerCase().includes(q) ||
      p.grade.toLowerCase().includes(q) ||
      (d && (d.brand.toLowerCase().includes(q) || d.model.toLowerCase().includes(q)))
    );
  });

  return (
    <div>
      <PageHeader
        title="Battery Passports"
        description="Every certified passport across your fleet."
      />
      <Card>
        <CardContent className="p-4">
          <Input
            placeholder="Search passport, grade, device…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="mb-4 max-w-sm"
          />
          {filtered.length === 0 ? (
            <EmptyState
              icon={ShieldCheck}
              title="No passports yet"
              description="Generate a passport from a device to see it here."
            />
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {filtered.map((p) => {
                const d = devices.find((x) => x.id === p.deviceId);
                return (
                  <Link
                    key={p.id}
                    to="/app/passports/$passportId"
                    params={{ passportId: p.id }}
                    className="group flex items-start justify-between gap-3 rounded-xl border bg-card p-4 transition-shadow hover:shadow-md"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <GradeBadge grade={p.grade} />
                        <RiskBadge risk={p.risk} />
                        <ComplianceBadge status={p.compliance} />
                      </div>
                      <p className="mt-3 truncate text-base font-semibold">
                        {d ? `${d.brand} ${d.model}` : p.deviceId}
                      </p>
                      <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                        {p.id} · {p.commercialLifeMonths}mo residual commercial life
                      </p>
                    </div>
                    <ArrowRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
                  </Link>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
