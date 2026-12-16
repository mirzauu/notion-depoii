import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Building2,
  CloudHail,
  ExternalLink,
  FileCheck2,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { VisitorTracker } from "@/components/VisitorTracker";
import { ModalActionButtons } from "@/components/ModalActionButtons";
import { COMBINED_SECTOR1_SECTOR4_TOTALS } from "@/lib/dfw-data";
import {
  formatInt,
  formatUsd,
  getPropertyByCityAndSlug,
  getRelatedProperties,
  getTopIndexablePropertiesForBuild,
  meetsIndexRichnessGate,
  STATIC_BUILD_PROPERTY_CAP,
} from "@/lib/properties-data";
import {
  buildBreadcrumbListJsonLd,
  buildDatasetJsonLd,
  buildPageMetadata,
  buildPropertyPlaceJsonLd,
  buildWebPageJsonLd,
  composeJsonLdGraph,
  SITE_URL,
} from "@/lib/seo";

export const dynamicParams = true;
export const revalidate = 86400;

interface PropertyDetailPageProps {
  params: Promise<{ city: string; slug: string }>;
}

export async function generateStaticParams() {
  return getTopIndexablePropertiesForBuild(STATIC_BUILD_PROPERTY_CAP);
}

export async function generateMetadata({
  params,
}: PropertyDetailPageProps): Promise<Metadata> {
  const { city, slug } = await params;
  const prop = await getPropertyByCityAndSlug(city, slug);
  if (!prop) return {};

  const path = `/properties/${prop.citySlug}/${prop.slug}`;
  const title = `${prop.address}, ${prop.city} TX — Roof & Permit Data`;
  const description = `Commercial roof data for ${prop.address}, ${prop.city} TX: ${formatInt(prop.roofFootprintSqFt)} sq ft roof footprint, built ${prop.yearBuilt}, ${prop.maxHailInches}" hail (${prop.stormDate}), and ${prop.postStormRoofPermitsCount} post-storm permits.`;
  const indexable = meetsIndexRichnessGate(prop);

  return {
    ...buildPageMetadata({
      title,
      description,
      path,
      imagePath: "/landing/hero-roof.jpg",
      imageAlt: `${prop.address} in ${prop.city}, Texas commercial property roof data`,
    }),
    robots: indexable
      ? { index: true, follow: true }
      : { index: false, follow: true },
  };
}

export default async function PropertyDetailPage({
  params,
}: PropertyDetailPageProps) {
  const { city, slug } = await params;
  const prop = await getPropertyByCityAndSlug(city, slug);
  if (!prop) {
    notFound();
  }

  const pagePath = `/properties/${prop.citySlug}/${prop.slug}`;
  const pageTitle = `${prop.address}, ${prop.city} TX — Roof & Permit Data`;
  const pageDescription = `Verified public commercial building and roof exposure dossier for ${prop.address} in ${prop.city}, Texas.`;
  const breadcrumbId = `${SITE_URL}${pagePath}#breadcrumb`;
  const related = await getRelatedProperties(prop, 4);

  const jsonLd = composeJsonLdGraph([
    buildWebPageJsonLd({
      path: pagePath,
      title: pageTitle,
      description: pageDescription,
      dateModified: "2026-12-11",
      breadcrumbId,
    }),
    buildPropertyPlaceJsonLd({
      path: pagePath,
      name: `${prop.address}, ${prop.city}, ${prop.state}`,
      streetAddress: prop.address,
      city: prop.city,
      state: prop.state,
      county: prop.county,
      grossSqFt: prop.grossSqFt,
      cadRecordUrl: prop.cadRecordUrl,
    }),
    buildDatasetJsonLd({
      path: pagePath,
      name: `${prop.address} Public Appraisal & Storm Exposure Record`,
      description: pageDescription,
      spatialCoverage: `${prop.city}, ${prop.county}, Texas`,
      temporalCoverage: prop.stormDate,
      variableMeasured: [
        "Gross Building Area (sq ft)",
        "Roof Footprint (sq ft)",
        "Year Built",
        "Peak MESH Hail Size (inches)",
        "Post-Storm Roofing Permit Count",
      ],
    }),
    buildBreadcrumbListJsonLd(
      [
        { name: "Home", path: "/" },
        { name: "DFW Properties", path: "/properties" },
        { name: `${prop.city}, TX`, path: `/properties/${prop.citySlug}` },
        { name: prop.address, path: pagePath },
      ],
      pagePath
    ),
  ]);

  return (
    <div className="min-h-[100svh] bg-white text-[#111110]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <VisitorTracker />
      <Navbar />

      <main>
        {/* Header / Summary */}
        <section className="bg-[#f5f5f4] py-14 sm:py-20">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
            <nav aria-label="Breadcrumb" className="mb-5 text-[14px] text-[#4a4845]">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="hover:text-[#111110] hover:underline">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link
                    href="/properties"
                    className="hover:text-[#111110] hover:underline"
                  >
                    DFW Properties
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link
                    href={`/properties/${prop.citySlug}`}
                    className="hover:text-[#111110] hover:underline"
                  >
                    {prop.city}, {prop.state}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-[#111110] font-medium">{prop.address}</li>
              </ol>
            </nav>

            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="px-3 py-1 rounded-full bg-[#ffdec4] text-[#9a3412] text-[13px] font-semibold">
                Exposure Score: {prop.exposureScore}/100
              </span>
              <span className="px-3 py-1 rounded-full bg-white text-[#111110] text-[13px] font-medium border border-black/[0.06]">
                {prop.corridorLabel} · Rank #{prop.sectorRank}
              </span>
            </div>

            <h1 className="text-[32px] sm:text-[44px] lg:text-[50px] font-bold tracking-[-0.03em] leading-[1.1] text-[#111110]">
              {prop.address}, {prop.city}, {prop.state}
            </h1>
            <p className="mt-4 text-[17px] text-[#3f3e3b] leading-[1.55] max-w-[780px]">
              Commercial property roof intelligence and public work history for {prop.address} in {prop.county}. Cross-referenced against {prop.appraisalSource} and NWS severe convective hail tracks.
            </p>

            {/* 4 Key KPI Cards */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-xl bg-white p-5 border border-black/[0.06]">
                <div className="text-[13px] font-medium text-[#4a4845]">
                  Roof Footprint Area
                </div>
                <div className="text-[26px] font-bold text-[#111110] mt-1">
                  {formatInt(prop.roofFootprintSqFt)} sq ft
                </div>
                <div className="text-[12.5px] text-[#4a4845] mt-1">
                  Gross building: {formatInt(prop.grossSqFt)} sq ft
                </div>
              </div>

              <div className="rounded-xl bg-white p-5 border border-black/[0.06]">
                <div className="text-[13px] font-medium text-[#4a4845]">
                  Year Built / Age
                </div>
                <div className="text-[26px] font-bold text-[#111110] mt-1">
                  {prop.yearBuilt}
                </div>
                <div className="text-[12.5px] text-[#4a4845] mt-1">
                  Approx. {prop.estimatedBuildingAgeYears} years old ({prop.snapshotLabel})
                </div>
              </div>

              <div className="rounded-xl bg-white p-5 border border-black/[0.06]">
                <div className="text-[13px] font-medium text-[#4a4845]">
                  Recorded Hail Exposure
                </div>
                <div className="text-[26px] font-bold text-[#111110] mt-1">
                  {prop.maxHailInches}&quot; MESH
                </div>
                <div className="text-[12.5px] text-[#4a4845] mt-1">
                  Storm date: {prop.stormDate}
                </div>
              </div>

              <div className="rounded-xl bg-white p-5 border border-black/[0.06]">
                <div className="text-[13px] font-medium text-[#4a4845]">
                  Modeled Replacement Scope
                </div>
                <div className="text-[26px] font-bold text-[#111110] mt-1">
                  {formatUsd(prop.estReplacementUsd)}
                </div>
                <div className="text-[12.5px] text-[#4a4845] mt-1">
                  $14.50/sq ft commercial benchmark
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Records + Gated Decision Maker */}
        <section className="py-14 sm:py-20 bg-white">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-2xl bg-[#f5f5f4] p-6 sm:p-7 space-y-4">
                <div className="flex items-center gap-2 text-[14px] font-semibold text-[#9a3412]">
                  <CloudHail className="w-4 h-4" />
                  <span>Storm &amp; Municipal Permit Reconciliation</span>
                </div>
                <h2 className="text-[24px] font-bold text-[#111110]">
                  Weather Exposure &amp; Post-Storm Permit Status
                </h2>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-[14.5px]">
                  <div className="bg-white rounded-xl p-4 border border-black/[0.05]">
                    <dt className="text-[#4a4845]">Peak Storm Event</dt>
                    <dd className="font-semibold text-[#111110] mt-1">
                      {prop.stormDate} · {prop.maxHailInches}&quot; Hail
                    </dd>
                  </div>
                  <div className="bg-white rounded-xl p-4 border border-black/[0.05]">
                    <dt className="text-[#4a4845]">Post-Storm Roofing Permits</dt>
                    <dd className="font-semibold text-[#111110] mt-1">
                      {prop.postStormRoofPermitsCount} permits on record
                    </dd>
                  </div>
                  <div className="bg-white rounded-xl p-4 border border-black/[0.05] sm:col-span-2">
                    <dt className="text-[#4a4845]">Statutory / Claim Timing Context</dt>
                    <dd className="font-semibold text-[#111110] mt-1">
                      {COMBINED_SECTOR1_SECTOR4_TOTALS.statutoryNoticeContext}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-2xl bg-[#f5f5f4] p-6 sm:p-7 space-y-4">
                <div className="flex items-center gap-2 text-[14px] font-semibold text-[#111110]">
                  <Building2 className="w-4 h-4 text-[#4a4845]" />
                  <span>County Appraisal &amp; Public Entity Record</span>
                </div>
                <h2 className="text-[24px] font-bold text-[#111110]">
                  Public Ownership &amp; Appraisal Source
                </h2>
                <dl className="space-y-3 text-[14.5px]">
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1 py-2.5 border-b border-black/[0.06]">
                    <dt className="text-[#4a4845]">Recorded Tax-Roll Entity</dt>
                    <dd className="font-semibold text-[#111110]">
                      {prop.publicOwnerEntity}
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1 py-2.5 border-b border-black/[0.06]">
                    <dt className="text-[#4a4845]">Appraisal Jurisdiction</dt>
                    <dd className="font-semibold text-[#111110]">
                      {prop.appraisalSource}
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1 py-2.5">
                    <dt className="text-[#4a4845]">Official County Record</dt>
                    <dd>
                      <a
                        href={prop.cadRecordUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-[#9a3412] hover:underline"
                      >
                        <span>View Official DCAD Account</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Right Column: Gated Contact & Walkthrough CTA */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl bg-[#111110] text-white p-7 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[12.5px] font-semibold text-[#ffdec4]">
                  <Lock className="w-3.5 h-3.5" />
                  <span>Decision-Maker Contacts Gated</span>
                </div>

                <h2 className="text-[24px] sm:text-[28px] font-bold tracking-tight leading-snug">
                  Unlock Full Dossier for {prop.address}
                </h2>

                <p className="text-[15px] text-neutral-300 leading-relaxed">
                  Depoii resolves holding entities like{" "}
                  <strong className="text-white">{prop.publicOwnerEntity}</strong> to operating asset managers and facilities directors—plus full permit history and roof walk-sheets.
                </p>

                <ul className="space-y-2.5 text-[14px] text-neutral-200">
                  <li className="flex items-center gap-2">
                    <FileCheck2 className="w-4 h-4 text-[#ffdec4] shrink-0" />
                    <span>Pierced Texas SOS corporate operating lineage</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#ffdec4] shrink-0" />
                    <span>Verified executive direct dials &amp; work emails</span>
                  </li>
                </ul>

                <div className="pt-2">
                  <ModalActionButtons
                    tone="dark"
                    primaryLabel="Unlock Property Dossier"
                    secondaryLabel="Book walkthrough"
                    source={`property_detail_${prop.slug}`}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Nearby / Related Properties */}
        <section className="py-12 bg-[#f5f5f4] border-t border-black/[0.06]">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8 space-y-6">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-[22px] font-bold text-[#111110]">
                More Verified DFW Commercial Properties
              </h2>
              <Link
                href="/properties"
                className="text-[14px] font-semibold text-[#111110] hover:underline"
              >
                All Properties →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {related.map((item) => (
                <Link
                  key={`${item.citySlug}/${item.slug}`}
                  href={`/properties/${item.citySlug}/${item.slug}`}
                  className="group rounded-xl bg-white p-4 border border-black/[0.06] hover:border-black/20 transition-colors flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="text-[12px] font-semibold text-[#9a3412]">
                      {item.city}, {item.state} · Score {item.exposureScore}/100
                    </div>
                    <div className="font-bold text-[15.5px] text-[#111110] mt-1 group-hover:underline">
                      {item.address}
                    </div>
                  </div>
                  <div className="text-[13px] text-[#4a4845] flex items-center justify-between">
                    <span>{formatInt(item.roofFootprintSqFt)} sq ft</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
