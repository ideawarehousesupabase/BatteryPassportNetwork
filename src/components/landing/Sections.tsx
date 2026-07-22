import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  Activity,
  ShieldCheck,
  Layers,
  BarChart3,
  Fingerprint,
  Gauge,
} from "lucide-react";

export function StatsSection() {
  const stats = [
    { value: "20–35%", label: "Reduction in post-sale battery returns and warranty claims across pilot deployments" },
    { value: "15–25%", label: "Reduction in diagnostic bottlenecks and technician interpretation errors" },
    { value: "2–3", label: "Months to positive ROI for a typical UK SME refurbisher" },
    { value: "4–6", label: "Disconnected diagnostic tools replaced by one unified BPN dashboard" },
  ];
  return (
    <section id="about" className="bg-[oklch(0.12_0.02_160)] text-white">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <p className="font-mono text-[11px] uppercase tracking-widest text-primary">
          — Impact That Matters
        </p>
        <h2 className="mt-4 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">
          Validated ROI Across the UK Battery Value Chain
        </h2>
        <p className="mt-6 max-w-3xl text-white/70">
          Modelled across UK SME smartphone refurbishers, ITAD agencies and secondary distributors,
          Battery Passport Network's certification engine and BPN Taxonomy are built to deliver
          measurable margin protection not theoretical projections.
        </p>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="font-display text-4xl text-primary">{s.value}</p>
              <p className="mt-3 text-sm text-white/70">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CapabilitiesSection() {
  const items = [
    {
      icon: Activity,
      title: "Electrochemical Diagnostics",
      desc: "Deep-cycle analysis of state-of-health, impedance and degradation curves to detect risk that surface tools miss.",
    },
    {
      icon: Fingerprint,
      title: "Replacement Authenticity",
      desc: "Forensic verification of battery cells against OEM signatures to expose counterfeits before they reach customers.",
    },
    {
      icon: ShieldCheck,
      title: "Commercial Trust Passport",
      desc: "A single BPN classification per device, ready to surface to buyers, insurers and regulators.",
    },
    {
      icon: BarChart3,
      title: "Post-Sale Outcome Data",
      desc: "Continuous feedback from returns and warranty claims to refine every future grading decision.",
    },
    {
      icon: Layers,
      title: "Unified BPN Taxonomy",
      desc: "BPN-A through BPN-X standardises battery risk across brands, models and refurbisher workflows.",
    },
    {
      icon: Gauge,
      title: "Margin Intelligence",
      desc: "Understand which batteries protect margin — and which quietly erode it — at the SKU level.",
    },
  ];
  return (
    <section id="platform" className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <p className="font-mono text-[11px] uppercase tracking-widest text-primary">
          — Our Core Capabilities
        </p>
        <h2 className="mt-4 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">
          One Platform. Every Battery Decision.
        </h2>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((c) => (
            <div
              key={c.title}
              className="group rounded-2xl border bg-card p-6 transition-shadow hover:shadow-lg"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <c.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-lg font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  const steps = [
    {
      n: "01",
      title: "Ingest",
      desc: "Connect existing diagnostic tools and stream battery telemetry straight into the BPN engine.",
    },
    {
      n: "02",
      title: "Classify",
      desc: "AI models grade every battery on the BPN taxonomy, from BPN-A to BPN-X, in seconds.",
    },
    {
      n: "03",
      title: "Certify",
      desc: "A commercial trust passport is issued per device, ready for customers, buyers and auditors.",
    },
    {
      n: "04",
      title: "Learn",
      desc: "Post-sale outcomes flow back into the model, sharpening every future classification.",
    },
  ];
  return (
    <section id="how" className="bg-[oklch(0.96_0.02_155)]">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <p className="font-mono text-[11px] uppercase tracking-widest text-primary">— How It Works</p>
        <h2 className="mt-4 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">
          From Diagnostic Signal to Commercial Trust.
        </h2>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div key={s.n} className="rounded-2xl border bg-card p-6">
              <p className="font-mono text-xs text-primary">{s.n}</p>
              <h3 className="mt-3 font-display text-2xl">{s.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MarketSection() {
  const audiences = [
    { title: "SME Refurbishers", desc: "Independent smartphone refurbishers protecting margin from unexpected returns." },
    { title: "ITAD Agencies", desc: "IT asset disposition specialists needing defensible battery risk certification." },
    { title: "Secondary Distributors", desc: "Wholesale buyers pricing inventory with confidence in battery quality." },
    { title: "Retailers & Marketplaces", desc: "Consumer-facing sellers proving trust with an independent BPN passport." },
  ];
  return (
    <section id="market" className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <p className="font-mono text-[11px] uppercase tracking-widest text-primary">
          — The Market We Serve
        </p>
        <h2 className="mt-4 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">
          Built for the UK's Secondary Electronics Economy.
        </h2>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((a) => (
            <div key={a.title} className="rounded-2xl border bg-card p-6">
              <h3 className="text-lg font-semibold">{a.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PricingSection() {
  const tiers = [
    {
      name: "Core Batch Audits",
      productName: "BPN Auditor",
      price: "£100",
      period: "/mo",
      description:
        "Basic batch uploads, CSV integrations and simple BPN-A to BPN-X classification archiving.",
      features: [
        "Basic batch uploads & CSV integrations",
        "Simple BPN-A to BPN-X archiving",
        "Single-brand dashboard",
        "Email support",
      ],
      cta: "Get Started",
      highlighted: false,
    },
    {
      name: "Full Diagnostic Sync",
      productName: "Trust Identity Pro",
      price: "£380",
      period: "/mo",
      description:
        "Advanced Replacement Authenticity Assessment, Residual Commercial Life prediction and diagnostic software sync.",
      features: [
        "Everything in BPN Auditor",
        "Replacement Authenticity Assessment",
        "Residual Commercial Life prediction",
        "Diagnostic software sync",
        "Priority support",
      ],
      cta: "Get Started",
      highlighted: true,
    },
    {
      name: "Enterprise Governance",
      productName: "Risk Sovereign",
      price: "£450",
      period: "/mo",
      description:
        "Custom post-sale failure forensics, secure marketplace API integrations and Federated Risk Benchmarking Network access.",
      features: [
        "Everything in Trust Identity Pro",
        "Custom post-sale failure forensics",
        "Secure marketplace API integrations",
        "Federated Risk Benchmarking Network access",
        "Dedicated success management",
      ],
      cta: "Talk to Sales",
      highlighted: false,
    },
  ];
  return (
    <section id="pricing" className="bg-[oklch(0.96_0.02_155)]">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <p className="font-mono text-[11px] uppercase tracking-widest text-primary">— Pricing</p>
        <h2 className="mt-4 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">
          Straightforward Plans That Scale With You.
        </h2>
        <div className="mt-14 grid items-stretch gap-6 md:grid-cols-3">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={
                "relative flex flex-col rounded-3xl border p-8 " +
                (t.highlighted
                  ? "border-transparent bg-[oklch(0.12_0.02_160)] text-white shadow-2xl md:-my-4"
                  : "bg-card")
              }
            >
              {t.highlighted && (
                <div className="mb-6 inline-flex w-fit items-center rounded-full bg-primary px-4 py-1.5 font-mono text-[10px] uppercase tracking-widest text-primary-foreground">
                  Most Popular
                </div>
              )}
              <p
                className={
                  "font-mono text-xs uppercase tracking-widest " +
                  (t.highlighted ? "text-primary" : "text-muted-foreground")
                }
              >
                {t.name}
              </p>
              <h3 className="mt-3 font-display text-3xl">{t.productName}</h3>
              <p className="mt-4 font-display text-6xl leading-none">
                {t.price}
                <span
                  className={
                    "align-baseline font-sans text-base font-normal " +
                    (t.highlighted ? "text-white/60" : "text-muted-foreground")
                  }
                >
                  {t.period}
                </span>
              </p>
              <p
                className={
                  "mt-5 text-sm leading-relaxed " +
                  (t.highlighted ? "text-white/70" : "text-muted-foreground")
                }
              >
                {t.description}
              </p>
              <div
                className={
                  "mt-6 h-px w-full " + (t.highlighted ? "bg-white/10" : "bg-border")
                }
              />
              <ul className="mt-6 space-y-3 text-sm">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span className="mt-0.5 font-mono text-primary">+</span>
                    <span className={t.highlighted ? "text-white/85" : ""}>{f}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-10">
                <Button
                  asChild
                  size="lg"
                  className="w-full rounded-full font-mono text-[11px] uppercase tracking-widest"
                  variant={t.highlighted ? "default" : "outline"}
                >
                  <Link to="/signup">{t.cta}</Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-muted-foreground">
          Diagnostic Onboarding & API Sync from £400 one-time · Commercial Risk Health Assessment from £450 one-time
        </p>
      </div>
    </section>
  );
}

export function FaqSection() {
  const faqs = [
    {
      q: "What is a Battery Passport?",
      a: "A per-device commercial trust identity that combines electrochemical health, replacement authenticity and post-sale outcome data into a single BPN classification.",
    },
    {
      q: "Does BPN replace my existing diagnostic tools?",
      a: "BPN unifies signals from your existing tools — it doesn't require ripping them out. Most customers replace 4–6 disconnected tools with a single BPN dashboard over time.",
    },
    {
      q: "How is a battery graded?",
      a: "Every battery is classified on the BPN taxonomy from BPN-A (premium) through BPN-E (end-of-life) with BPN-X reserved for authenticity failures.",
    },
    {
      q: "Is this a regulated certification?",
      a: "This prototype demonstrates the commercial trust workflow. Full regulatory alignment is part of our enterprise rollout.",
    },
    {
      q: "How quickly can we go live?",
      a: "Most SME refurbishers reach positive ROI within 2–3 months of onboarding.",
    },
  ];
  return (
    <section id="faq" className="bg-background">
      <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <p className="font-mono text-[11px] uppercase tracking-widest text-primary">— FAQ</p>
        <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
          Answers, Before You Ask.
        </h2>
        <div className="mt-10">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`}>
                <AccordionTrigger className="text-left text-base">{f.q}</AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

export function LandingFooter() {
  return (
    <footer className="border-t border-white/10 bg-[oklch(0.1_0.02_160)] text-white/70">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-lg text-white">Battery Passport Network</p>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-white/40">
            Battery Risk Intelligence · United Kingdom
          </p>
        </div>
        <p className="text-xs text-white/40">
          © {new Date().getFullYear()} Battery Passport Network. Prototype demonstration only.
        </p>
      </div>
    </footer>
  );
}
