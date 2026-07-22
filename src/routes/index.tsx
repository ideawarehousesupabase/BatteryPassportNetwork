import { createFileRoute } from "@tanstack/react-router";
import { LandingNav } from "@/components/landing/LandingNav";
import { Hero } from "@/components/landing/Hero";
import {
  StatsSection,
  CapabilitiesSection,
  HowItWorksSection,
  MarketSection,
  PricingSection,
  FaqSection,
  LandingFooter,
} from "@/components/landing/Sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Battery Passport Network — Certify Trust. Protect Every Margin." },
      {
        name: "description",
        content:
          "AI-driven battery-risk intelligence and certification for the UK's secondary consumer electronics industry.",
      },
      { property: "og:title", content: "Battery Passport Network" },
      {
        property: "og:description",
        content: "Certify Trust. Protect Every Margin.",
      },
    ],
  }),
  component: LandingPage,
});

function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <LandingNav />
      <main>
        <Hero />
        <StatsSection />
        <CapabilitiesSection />
        <HowItWorksSection />
        <MarketSection />
        <PricingSection />
        <FaqSection />
      </main>
      <LandingFooter />
    </div>
  );
}
