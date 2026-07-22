import { cn } from "@/lib/utils";
import type { BpnGrade } from "@/types";

const STYLES: Record<BpnGrade, string> = {
  "BPN-A": "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 ring-emerald-500/30",
  "BPN-B": "bg-lime-500/15 text-lime-700 dark:text-lime-300 ring-lime-500/30",
  "BPN-C": "bg-amber-500/15 text-amber-700 dark:text-amber-300 ring-amber-500/30",
  "BPN-D": "bg-orange-500/15 text-orange-700 dark:text-orange-300 ring-orange-500/30",
  "BPN-E": "bg-red-500/15 text-red-700 dark:text-red-300 ring-red-500/30",
  "BPN-X": "bg-zinc-500/15 text-zinc-700 dark:text-zinc-300 ring-zinc-500/30",
};

export function GradeBadge({ grade, className }: { grade: BpnGrade; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset font-mono",
        STYLES[grade],
        className,
      )}
    >
      {grade}
    </span>
  );
}
