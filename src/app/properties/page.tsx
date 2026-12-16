import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { VisitorTracker } from "@/components/VisitorTracker";
import { ModalActionButtons } from "@/components/ModalActionButtons";
import { PropertyDirectorySearch } from "@/components/PropertyDirectorySearch";
import { COMBINED_SECTOR1_SECTOR4_TOTALS } from "@/lib/dfw-data";
import {
  formatInt,
  formatUsd,
  getAllCityHubs,
  getFeaturedDirectoryProperties,
  getIndexablePropertyCount,
} from "@/lib/properties-data";
import {
  buildBreadcrumbListJsonLd,
  buildDatasetJsonLd,
  buildPageMetadata,
  buildWebPageJsonLd,
  composeJsonLdGraph,
  SITE_URL,
} from "@/lib/seo";

const PAGE_PATH = "/properties";
const PAGE_TITLE = "DFW Commercial Property Roof & Permit Directory";
const PAGE_DESCRIPTION =
  "Browse verified Dallas–Fort Worth commercial buildings with square footage, roof footprint, storm hail exposure, and municipal roofing permit status.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PAGE_PATH,
  imagePath: "/landing/hero-roof.jpg",
  imageAlt: "Dallas-Fort Worth commercial roof intelligence directory",
});

export const revalidate = 3600;

export default async function PropertiesDirectoryPage() {
  const [cityHubs, properties, totalPublishedCount] = await Promise.all([
    getAllCityHubs(),
    getFeaturedDirectoryProperties(24),
    getIndexablePropertyCount(),
  ]);

  const breadcrumbId = `${SITE_URL}${PAGE_PATH}#breadcrumb`;
  const jsonLd = composeJsonLdGraph([
    buildWebPageJsonLd({
      path: PAGE_PATH,
      title: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      dateModified: "2026-12-11",
      breadcrumbId,
    }),
    buildDatasetJsonLd({
      path: PAGE_PATH,
      name: "DFW Verified Commercial Property Roof & Storm Exposure Directory",
      description: PAGE_DESCRIPTION,
      spatialCoverage: "Dallas County, Texas",
      temporalCoverage: "2024-05-28/2026-10",
      variableMeasured: [
        "Gross Building Area (sq ft)",
        "Roof Footprint (sq ft)",
        "Year Built",
        "NWS/MESH Hail Size (inches)",
        "Municipal Roofing Permit Status",
      ],
    }),
    buildBreadcrumbListJsonLd(
      [
        { name: "Home", path: "/" },
        { name: "DFW Properties", path: PAGE_PATH },
      ],
      PAGE_PATH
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
        {/* Hero */}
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
                <li className="text-[#111110] font-medium">DFW Properties</li>
              </ol>
            </nav>

            <h1 className="text-[36px] sm:text-[48px] lg:text-[54px] font-bold tracking-[-0.03em] leading-[1.1] text-[#111110] max-w-[900px]">
              DFW Commercial Property Roof &amp; Permit Directory
            </h1>
            <p className="mt-5 text-[17px] sm:text-[19px] text-[#3f3e3b] leading-[1.55] max-w-[780px]">
              Public commercial building intelligence across Dallas County corridors—combining certified DCAD appraisal rolls, estimated roof footprints, NWS hail tracks, and municipal permit timelines.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-[780px]">
              <div className="rounded-xl bg-white p-4 border border-black/[0.06]">
                <div className="text-[26px] font-bold text-[#111110]">
                  {totalPublishedCount > COMBINED_SECTOR1_SECTOR4_TOTALS.totalAssets
                    ? formatInt(totalPublishedCount)
                    : COMBINED_SECTOR1_SECTOR4_TOTALS.totalAssets}
                </div>
                <div className="text-[13.5px] text-[#4a4845]">
                  {totalPublishedCount > COMBINED_SECTOR1_SECTOR4_TOTALS.totalAssets
                    ? "Published Commercial Roof Records"
                    : "Verified Sector 1 & 4 Ranked Assets"}
                </div>
              </div>
              <div className="rounded-xl bg-white p-4 border border-black/[0.06]">
                <div className="text-[26px] font-bold text-[#111110]">
                  {formatInt(COMBINED_SECTOR1_SECTOR4_TOTALS.totalRoofEnvelopeSqFt)}
                </div>
                <div className="text-[13.5px] text-[#4a4845]">
                  Sq Ft Verified Roof Envelope
                </div>
              </div>
              <div className="rounded-xl bg-white p-4 border border-black/[0.06]">
                <div className="text-[26px] font-bold text-[#111110]">
                  {cityHubs.length} Cities
                </div>
                <div className="text-[13.5px] text-[#4a4845]">
                  Active Dallas County Submarkets
                </div>
              </div>
            </div>

            <div className="mt-8">
              <ModalActionButtons source="properties_directory_hero" />
            </div>
          </div>
        </section>

        {/* Verified Public Property Records */}
        <section className="py-14 sm:py-20 bg-white">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8 space-y-8">
            <div className="max-w-[740px]">
              <h2 className="text-[28px] sm:text-[36px] font-bold tracking-[-0.025em] text-[#111110]">
                Featured Verified Commercial Properties
              </h2>
              <p className="mt-2.5 text-[16px] text-[#4a4845]">
                Inspect public building specs, hail exposure dates, and legal ownership entities. Private decision-maker phone numbers and direct emails remain gated inside Depoii workspaces.
              </p>
            </div>

            <PropertyDirectorySearch properties={properties} />
          </div>
        </section>

        {/* City Hubs */}
        <section className="py-14 sm:py-20 bg-[#f5f5f4]">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8 space-y-8">
            <div className="max-w-[740px]">
              <h2 className="text-[28px] sm:text-[36px] font-bold tracking-[-0.025em] text-[#111110]">
                Browse by DFW Submarket
              </h2>
              <p className="mt-2.5 text-[16px] text-[#4a4845]">
                Explore verified commercial roof concentration, storm exposure, and modeled scope across Dallas County cities.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {cityHubs.map((hub) => (
                <Link
                  key={hub.citySlug}
                  href={`/properties/${hub.citySlug}`}
                  className="group rounded-2xl bg-white p-6 border border-black/[0.06] hover:border-black/20 transition-colors flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#9a3412] bg-[#ffdec4] px-2.5 py-0.5 rounded-full">
                        <Building2 className="w-3.5 h-3.5" />
                        <span>{hub.verifiedAssetCount} Ranked Assets</span>
                      </span>
                      <span className="text-[13px] text-[#4a4845]">{hub.county}</span>
                    </div>

                    <h3 className="text-[22px] font-bold text-[#111110] group-hover:underline underline-offset-4">
                      {hub.cityName}, {hub.state}
                    </h3>

                    <p className="text-[14px] text-[#4a4845] leading-relaxed">
                      {formatInt(hub.roofFootprintSqFt)} sq ft verified roof footprint ·{" "}
                      {formatUsd(hub.sumRowReplacementUsd)} modeled scope
                    </p>
                  </div>

                  <div className="pt-3 border-t border-black/[0.06] flex items-center justify-between text-[14px] font-semibold text-[#111110]">
                    <span>Explore {hub.cityName}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Privacy & Scope Notice */}
        <section className="py-12 bg-white border-t border-black/[0.06]">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-3 max-w-[740px]">
              <ShieldCheck className="w-5 h-5 text-[#16a34a] shrink-0 mt-0.5" />
              <p className="text-[14.5px] text-[#4a4845] leading-relaxed">
                <strong className="text-[#111110]">Public Record Policy:</strong> Public pages show county appraisal specs, weather radar exposure, permit status, and registered corporate entities. Direct personal contact details are accessible only to verified roofing teams inside Depoii.
              </p>
            </div>
            <ModalActionButtons source="properties_directory_footer" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
