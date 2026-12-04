import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ProvenanceStrip } from "@/components/ProvenanceStrip";
import { WorkspaceDemo } from "@/components/WorkspaceDemo";
import { AIEngineSection } from "@/components/AIEngineSection";
import { LeadPipelineFinder } from "@/components/LeadPipelineFinder";
import { ClosingCTA } from "@/components/ClosingCTA";
import { Footer } from "@/components/Footer";
import { VisitorTracker } from "@/components/VisitorTracker";
import { GoogleOneTap } from "@/components/GoogleOneTap";
import {
  buildPageMetadata,
  getLandingJsonLd,
  SITE_DESCRIPTION,
  SITE_TITLE,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  path: "/",
  absoluteTitle: true,
});

export default function Home() {
  const jsonLd = getLandingJsonLd();

  return (
    <main id="main-content" className="min-h-[100svh] bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GoogleOneTap />
      <VisitorTracker />
      <Navbar />
      <Hero />
      <ProvenanceStrip />
      <WorkspaceDemo />
      <AIEngineSection />
      <LeadPipelineFinder />
      <ClosingCTA />
      <Footer />
    </main>
  );
}
