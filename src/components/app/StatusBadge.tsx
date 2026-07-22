import { cn } from "@/lib/utils";
import type { ComplianceStatus, RiskLevel } from "@/types";

const RISK_STYLES: Record<RiskLevel, string> = {
  Low: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  Medium: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
  High: "bg-orange-500/15 text-orange-700 dark:text-orange-300",
  Critical: "bg-red-500/15 text-red-700 dark:text-red-300",
};

const COMP_STYLES: Record<ComplianceStatus, string> = {
  Compliant: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  Review: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
  "Non-Compliant": "bg-red-500/15 text-red-700 dark:text-red-300",
};

export function RiskBadge({ risk }: { risk: RiskLevel }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", RISK_STYLES[risk])}>
      {risk}
    </span>
  );
}

export function ComplianceBadge({ status }: { status: ComplianceStatus }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", COMP_STYLES[status])}>
      {status}
    </span>
  );
}
