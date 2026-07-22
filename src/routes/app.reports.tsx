import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/app/PageHeader";
import { useMockData } from "@/context/mock-data-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { downloadPassportPdf } from "@/lib/pdf";
import { GradeBadge } from "@/components/app/GradeBadge";
import { Download, FileText } from "lucide-react";
import { toast } from "sonner";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

export const Route = createFileRoute("/app/reports")({
  component: ReportsPage,
});

function ReportsPage() {
  const { passports, devices } = useMockData();

  const downloadFleetReport = () => {
    const doc = new jsPDF({ unit: "pt", format: "a4" });
    doc.setFontSize(18);
    doc.text("BPN Fleet Report", 40, 50);
    doc.setFontSize(10);
    doc.text(`Generated: ${new Date().toLocaleString()}`, 40, 68);
    autoTable(doc, {
      startY: 90,
      head: [["Passport", "Device", "Grade", "Risk", "Compliance", "Life (mo)"]],
      body: passports.map((p) => {
        const d = devices.find((x) => x.id === p.deviceId);
        return [
          p.id,
          d ? `${d.brand} ${d.model}` : p.deviceId,
          p.grade,
          p.risk,
          p.compliance,
          String(p.commercialLifeMonths),
        ];
      }),
      styles: { fontSize: 9 },
      headStyles: { fillColor: [30, 70, 55] },
    });
    doc.save("bpn-fleet-report.pdf");
    toast.success("Fleet report exported");
  };

  return (
    <div>
      <PageHeader
        title="Reports"
        description="Export certified passports as compliance-ready PDFs."
        actions={
          <Button onClick={downloadFleetReport}>
            <Download className="mr-2 h-4 w-4" /> Full Fleet Report
          </Button>
        }
      />
      <Card>
        <CardHeader>
          <CardTitle>Individual Passport Exports</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {passports.length === 0 && (
            <p className="text-sm text-muted-foreground">No passports available.</p>
          )}
          {passports.map((p) => {
            const d = devices.find((x) => x.id === p.deviceId);
            return (
              <div
                key={p.id}
                className="flex items-center justify-between rounded-lg border p-3"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-md bg-muted text-muted-foreground">
                    <FileText className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-medium">
                      {d ? `${d.brand} ${d.model}` : p.deviceId}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      {p.id}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <GradeBadge grade={p.grade} />
                  <Button size="sm" variant="outline" onClick={() => downloadPassportPdf(p, d)}>
                    <Download className="mr-2 h-3.5 w-3.5" /> PDF
                  </Button>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
