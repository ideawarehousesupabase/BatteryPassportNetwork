import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck, TrendingUp, AlertTriangle } from "lucide-react";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-background"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-28">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-1.5 text-[11px] font-mono uppercase tracking-widest text-foreground shadow-sm ring-1 ring-black/5">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            AI-Driven Battery Risk Intelligence
          </span>
          <h1 className="mt-8 font-display text-5xl leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            Certify Trust.
            <br />
            <span className="text-primary">Protect Every Margin.</span>
          </h1>
          <div className="mt-6 h-px w-24 bg-primary" />
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            Battery Passport Network is an AI-driven battery-risk intelligence and certification
            platform for the UK's secondary consumer electronics industry. We unify electrochemical
            diagnostics, replacement authenticity forensics and post-sale outcome data into one
            commercial trust identity so refurbishers know exactly which batteries are safe to
            resell, before the device ever leaves the warehouse.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full">
              <Link to="/signup">
                Book a Demo <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full">
              <a href="#platform">Explore the Platform</a>
            </Button>
          </div>
        </div>
        <div className="relative">
          <div className="rounded-3xl border border-primary/30 bg-[oklch(0.14_0.02_160)] p-6 shadow-2xl shadow-primary/20 sm:p-8">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[10px] uppercase tracking-widest text-white/50">
                BPN Dashboard
              </p>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-primary">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
                Live
              </span>
            </div>
            <h3 className="mt-2 font-display text-2xl italic text-white">Today's Battery Risk Snapshot</h3>

            <div className="mt-6 space-y-3">
              <SnapshotRow
                icon={<ShieldCheck className="h-4 w-4" />}
                label="BPN Classification"
                value="BPN-B · Verified"
              />
              <SnapshotRow
                icon={<TrendingUp className="h-4 w-4" />}
                label="Residual Commercial Life"
                value="14 months"
              />
              <SnapshotRow
                icon={<AlertTriangle className="h-4 w-4" />}
                label="Replacement Risk Flagged"
                value="2 devices"
              />
            </div>

            <div className="mt-4 rounded-2xl bg-primary/15 p-5 ring-1 ring-primary/30">
              <div className="flex items-end justify-between">
                <p className="font-display text-4xl italic text-white">£1,180</p>
                <div className="text-right">
                  <p className="text-xs text-white/80">Estimated Weekly Margin Protected</p>
                  <p className="mt-1 text-[10px] text-primary">↑ from reduced post-sale returns</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SnapshotRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
      <div className="flex items-center gap-3 text-white/70">
        <span className="flex h-7 w-7 items-center justify-center rounded-md bg-white/10 text-white">
          {icon}
        </span>
        <span className="text-sm">{label}</span>
      </div>
      <span className="text-sm font-medium text-white">{value}</span>
    </div>
  );
}
