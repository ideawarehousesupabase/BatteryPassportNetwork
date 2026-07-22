import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import type { BatteryPassport, Device } from "@/types";

export function downloadPassportPdf(passport: BatteryPassport, device: Device | undefined) {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();

  // Header
  doc.setFillColor(18, 40, 30);
  doc.rect(0, 0, pageWidth, 90, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text("Battery Passport Network", 40, 45);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("Certified Battery Passport", 40, 65);
  doc.setFontSize(9);
  doc.text(`Passport ID: ${passport.id}`, pageWidth - 40, 45, { align: "right" });
  doc.text(`Generated: ${new Date(passport.generatedAt).toLocaleString()}`, pageWidth - 40, 60, {
    align: "right",
  });

  // Grade card
  doc.setTextColor(20, 40, 30);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(36);
  doc.text(passport.grade, 40, 160);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(90, 100, 95);
  doc.text("Classification", 40, 180);

  // Details table
  autoTable(doc, {
    startY: 210,
    head: [["Attribute", "Value"]],
    body: [
      ["Device", device ? `${device.brand} ${device.model}` : "—"],
      ["Serial Number", device?.serialNumber ?? "—"],
      ["Battery Health", device ? `${device.batteryHealth}%` : "—"],
      ["Cycle Count", device ? String(device.cycleCount) : "—"],
      ["Battery Type", device?.batteryType ?? "—"],
      ["Replacement Status", device?.replacementStatus ?? "—"],
      ["Residual Commercial Life", `${passport.commercialLifeMonths} months`],
      ["Authenticity", passport.authenticity],
      ["Risk Level", passport.risk],
      ["Compliance", passport.compliance],
    ],
    styles: { fontSize: 10, cellPadding: 8 },
    headStyles: { fillColor: [30, 70, 55], textColor: 255 },
    theme: "grid",
  });

  const afterY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 24;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(20, 40, 30);
  doc.text("AI Summary", 40, afterY);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(60, 70, 65);
  const wrapped = doc.splitTextToSize(passport.aiSummary, pageWidth - 80);
  doc.text(wrapped, 40, afterY + 18);

  // Footer
  doc.setFontSize(8);
  doc.setTextColor(120, 130, 125);
  doc.text(
    "This document is a prototype demonstration and not a certified regulatory record.",
    40,
    doc.internal.pageSize.getHeight() - 30,
  );

  doc.save(`${passport.id}.pdf`);
}
