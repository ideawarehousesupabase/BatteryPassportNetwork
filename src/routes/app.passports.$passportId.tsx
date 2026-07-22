import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHeader } from "@/components/app/PageHeader";
import { useMockData } from "@/context/mock-data-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GradeBadge } from "@/components/app/GradeBadge";
import { RiskBadge, ComplianceBadge } from "@/components/app/StatusBadge";
import { ArrowLeft, Download, Sparkles } from "lucide-react";
import { downloadPassportPdf } from "@/lib/pdf";
import { toast } from "sonner";

export const Route = createFileRoute("/app/passports/$passportId")({
  component: PassportDetail,
});

function PassportDetail() {
  const { passportId } = Route.useParams();
  const { passports, devices } = useMockData();
  const passport = passports.find((p) => p.id === passportId);

  if (!passport) {
    return (
      <div>
        <PageHeader title="Passport not found" />
        <Button asChild variant="outline">
          <Link to="/app/passports">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to passports
          </Link>
        </Button>
      </div>
    );
  }

  const device = devices.find((d) => d.id === passport.deviceId);

  const handleDownload = () => {
    downloadPassportPdf(passport, device);
    toast.success("PDF exported");
  };

  return (
    <div>
      <div className="mb-4">
        <Button asChild variant="ghost" size="sm">
          <Link to="/app/passports">
            <ArrowLeft className="mr-2 h-4 w-4" /> All passports
          </Link>
        </Button>
      </div>
      <PageHeader
        title={device ? `${device.brand} ${device.model}` : passport.deviceId}
        description={`Passport ${passport.id}`}
        actions={
          <Button onClick={handleDownload}>
            <Download className="mr-2 h-4 w-4" /> Download PDF
          </Button>
        }
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Certification</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap items-center gap-3">
              <GradeBadge grade={passport.grade} className="text-sm" />
              <RiskBadge risk={passport.risk} />
              <ComplianceBadge status={passport.compliance} />
              <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs">
                Authenticity: {passport.authenticity}
              </span>
            </div>

            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              <Detail label="Battery Health" value={device ? `${device.batteryHealth}%` : "—"} />
              <Detail label="Cycle Count" value={device ? String(device.cycleCount) : "—"} />
              <Detail label="Battery Type" value={device?.batteryType ?? "—"} />
              <Detail label="Replacement" value={device?.replacementStatus ?? "—"} />
              <Detail label="Residual Commercial Life" value={`${passport.commercialLifeMonths} months`} />
              <Detail
                label="Generated"
                value={new Date(passport.generatedAt).toLocaleString()}
              />
              <Detail label="Serial Number" value={device?.serialNumber ?? "—"} />
              <Detail label="Device ID" value={passport.deviceId} />
            </dl>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" /> AI Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed text-muted-foreground">{passport.aiSummary}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        {label}
      </dt>
      <dd className="mt-1 text-sm font-medium">{value}</dd>
    </div>
  );
}
