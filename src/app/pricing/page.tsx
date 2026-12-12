import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { PricingSection } from "@/components/PricingSection";
import { ClosingCTA } from "@/components/ClosingCTA";
import { Footer } from "@/components/Footer";
import { VisitorTracker } from "@/components/VisitorTracker";
import { GoogleOneTap } from "@/components/GoogleOneTap";
import {
  buildPageMetadata,
  getLandingJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Pricing & Territory Plans",
  description:
    "Compare Depoii Enterprise and Custom plans for DFW commercial roofing teams—1,000 monthly credits, AI picker (10 properties/mo), 27-day property claim locks, and exclusive corridor locks.",
  path: "/pricing",
});

export default function PricingPage() {
  const jsonLd = getLandingJsonLd();

  return (
    <main className="min-h-[100svh] bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GoogleOneTap />
      <VisitorTracker />
      <Navbar />
      <PricingSection />
      <ClosingCTA />
      <Footer />
    </main>
  );
}
