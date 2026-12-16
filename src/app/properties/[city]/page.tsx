import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CloudHail, MapPin } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { VisitorTracker } from "@/components/VisitorTracker";
import { ModalActionButtons } from "@/components/ModalActionButtons";
import {
  formatInt,
  formatUsd,
  getAllCityHubs,
  getCityHubBySlug,
} from "@/lib/properties-data";
import {
  buildBreadcrumbListJsonLd,
  buildDatasetJsonLd,
  buildPageMetadata,
  buildWebPageJsonLd,
  composeJsonLdGraph,
  SITE_URL,
} from "@/lib/seo";

export const dynamicParams = true;
export const revalidate = 86400;

interface CityPageProps {
  params: Promise<{ city: string }>;
  searchParams?: Promise<{ page?: string }>;
}

export async function generateStaticParams() {
  const hubs = await getAllCityHubs();
  return hubs.map((hub) => ({ city: hub.citySlug }));
}

export async function generateMetadata({
  params,
}: CityPageProps): Promise<Metadata> {
  const { city } = await params;
  const hub = await getCityHubBySlug(city);
  if (!hub) return {};

  const path = `/properties/${hub.citySlug}`;
  const title = `${hub.cityName}, TX Commercial Roofing & Storm Data`;
  const description = `${hub.verifiedAssetCount} verified commercial roofs in ${hub.cityName}, TX (${formatInt(hub.roofFootprintSqFt)} sq ft envelope) with hail history and permit status.`;

  return buildPageMetadata({
    title,
    description,
    path,
    imagePath: "/landing/hero-roof.jpg",
    imageAlt: `${hub.cityName}, TX commercial roof inventory`,
  });
}

export default async function CityPropertiesPage({
  params,
  searchParams,
}: CityPageProps) {
  const { city } = await params;
  const resolvedSearch = searchParams ? await searchParams : {};
  const parsedPage = Number(resolvedSearch?.page || "1");
  const page = Number.isFinite(parsedPage) && parsedPage > 0 ? Math.floor(parsedPage) : 1;

  const [hub, allHubs] = await Promise.all([
    getCityHubBySlug(city, { page }),
    getAllCityHubs(),
  ]);
  if (!hub) {
    notFound();
  }

  const pagePath = `/properties/${hub.citySlug}`;
  const pageTitle = `${hub.cityName}, TX Commercial Roofing & Storm Data`;
  const pageDescription = `${hub.verifiedAssetCount} verified commercial roofs in ${hub.cityName}, TX totaling ${formatInt(hub.roofFootprintSqFt)} sq ft roof footprint.`;
  const breadcrumbId = `${SITE_URL}${pagePath}#breadcrumb`;

  const jsonLd = composeJsonLdGraph([
    buildWebPageJsonLd({
      path: pagePath,
      title: pageTitle,
      description: pageDescription,
      dateModified: "2026-12-11",
      breadcrumbId,
    }),
    buildDatasetJsonLd({
      path: pagePath,
      name: `${hub.cityName}, TX Commercial Roof & Storm Dataset`,
      description: pageDescription,
      spatialCoverage: `${hub.cityName}, ${hub.county}, Texas`,
      variableMeasured: [
        "Gross Building Area (sq ft)",
        "Estimated Roof Footprint (sq ft)",
        "MESH Hail Size (inches)",
      ],
    }),
    buildBreadcrumbListJsonLd(
      [
        { name: "Home", path: "/" },
        { name: "DFW Properties", path: "/properties" },
        { name: `${hub.cityName}, TX`, path: pagePath },
      ],
      pagePath
    ),
  ]);

  const siblingHubs = allHubs
    .filter((h) => h.citySlug !== hub.citySlug)
    .slice(0, 4);

  return (
    <div className="min-h-[100svh] bg-white text-[#111110]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <VisitorTracker />
      <Navbar />

      <main>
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
                <li className="text-[#111110] font-medium">
                  {hub.cityName}, {hub.state}
                </li>
              </ol>
            </nav>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-[13px] font-semibold text-[#111110] mb-4 border border-black/[0.06]">
              <MapPin className="w-3.5 h-3.5 text-[#c2410c]" />
              <span>{hub.corridorLabel}</span>
            </div>

            <h1 className="text-[34px] sm:text-[46px] lg:text-[52px] font-bold tracking-[-0.03em] leading-[1.1] text-[#111110] max-w-[900px]">
              {hub.cityName}, TX Commercial Roof &amp; Storm Intelligence
            </h1>
            <p className="mt-4 text-[17px] text-[#3f3e3b] leading-[1.55] max-w-[760px]">
              Verified commercial roof summary for {hub.cityName} ({hub.county}) sourced from {hub.appraisalSource} and NWS severe hail tracks ({hub.hailThresholdLabel}).
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-xl bg-white p-4 border border-black/[0.06]">
                <div className="text-[26px] font-bold text-[#111110]">
                  {hub.verifiedAssetCount}
                </div>
                <div className="text-[13.5px] text-[#4a4845]">
                  Ranked Commercial Assets
                </div>
              </div>
              <div className="rounded-xl bg-white p-4 border border-black/[0.06]">
                <div className="text-[26px] font-bold text-[#111110]">
                  {formatInt(hub.grossBuildingSqFt)}
                </div>
                <div className="text-[13.5px] text-[#4a4845]">
                  Gross Building Sq Ft
                </div>
              </div>
              <div className="rounded-xl bg-white p-4 border border-black/[0.06]">
                <div className="text-[26px] font-bold text-[#111110]">
                  {formatInt(hub.roofFootprintSqFt)}
                </div>
                <div className="text-[13.5px] text-[#4a4845]">
                  Verified Roof Footprint Sq Ft
                </div>
              </div>
              <div className="rounded-xl bg-white p-4 border border-black/[0.06]">
                <div className="text-[26px] font-bold text-[#111110]">
                  {formatUsd(hub.sumRowReplacementUsd)}
                </div>
                <div className="text-[13.5px] text-[#4a4845]">
                  Modeled Scope ($14.50/sq ft)
                </div>
              </div>
            </div>

            <div className="mt-8">
              <ModalActionButtons
                primaryLabel={`Book ${hub.cityName} Walkthrough`}
                source={`city_hub_${hub.citySlug}`}
              />
            </div>
          </div>
        </section>

        {/* Property Records in this City */}
        <section className="py-14 sm:py-20 bg-white">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className="text-[28px] sm:text-[34px] font-bold tracking-[-0.025em] text-[#111110]">
                  Published Property Records in {hub.cityName}
                </h2>
                <p className="mt-2 text-[15.5px] text-[#4a4845] max-w-[680px]">
                  {hub.properties.length > 0
                    ? `Showing ${hub.properties.length} publicly published record${hub.properties.length === 1 ? "" : "s"} (Page ${hub.page} of ${hub.totalPages}) out of ${formatInt(hub.verifiedAssetCount)} ranked ${hub.cityName} commercial assets.`
                    : `All ${hub.verifiedAssetCount} ranked ${hub.cityName} assets (${formatInt(hub.roofFootprintSqFt)} sq ft roof envelope) are indexed in our private workspace and available during a live ${hub.cityName} walkthrough.`}
                </p>
              </div>
              <Link
                href="/research/dfw-commercial-roof-storm-exposure-study"
                className="text-[14px] font-semibold text-[#111110] hover:underline underline-offset-4 shrink-0"
              >
                Read Full DFW Storm Study →
              </Link>
            </div>

            {hub.properties.length > 0 ? (
              <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {hub.properties.map((prop) => (
                  <Link
                    key={prop.slug}
                    href={`/properties/${prop.citySlug}/${prop.slug}`}
                    className="group rounded-2xl bg-[#f5f5f4] hover:bg-[#ecece9] p-6 border border-black/[0.05] transition-colors flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[13px] font-medium text-[#4a4845]">
                          Sector Rank #{prop.sectorRank}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#ffdec4] text-[#9a3412] text-[12px] font-semibold">
                          Score {prop.exposureScore}/100
                        </span>
                      </div>
                      <h3 className="text-[21px] font-bold text-[#111110] group-hover:underline underline-offset-4">
                        {prop.address}, {prop.city}
                      </h3>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-[13.5px] pt-1">
                        <div>
                          <div className="text-[#4a4845]">Roof Footprint</div>
                          <div className="font-semibold">
                            {formatInt(prop.roofFootprintSqFt)} sq ft
                          </div>
                        </div>
                        <div>
                          <div className="text-[#4a4845]">Year Built</div>
                          <div className="font-semibold">{prop.yearBuilt}</div>
                        </div>
                        <div>
                          <div className="text-[#4a4845]">Peak Hail</div>
                          <div className="font-semibold">
                            {prop.maxHailInches}&quot; ({prop.stormDate})
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="pt-3 border-t border-black/[0.06] flex items-center justify-between text-[14px] font-semibold">
                      <span>Open Property Intelligence</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                ))}
              </div>
              {hub.totalPages > 1 ? (
                <nav
                  aria-label="City property pagination"
                  className="pt-4 flex items-center justify-between border-t border-black/[0.06]"
                >
                  {hub.page > 1 ? (
                    <Link
                      href={
                        hub.page === 2
                          ? `/properties/${hub.citySlug}`
                          : `/properties/${hub.citySlug}?page=${hub.page - 1}`
                      }
                      className="px-4 py-2 rounded-lg bg-[#f5f5f4] hover:bg-[#ecece9] text-[14px] font-semibold text-[#111110]"
                    >
                      ← Previous Page
                    </Link>
                  ) : (
                    <span className="text-[14px] text-[#8a8680]">
                      ← Previous Page
                    </span>
                  )}

                  <span className="text-[14px] text-[#4a4845] font-medium">
                    Page {hub.page} of {hub.totalPages}
                  </span>

                  {hub.page < hub.totalPages ? (
                    <Link
                      href={`/properties/${hub.citySlug}?page=${hub.page + 1}`}
                      className="px-4 py-2 rounded-lg bg-[#f5f5f4] hover:bg-[#ecece9] text-[14px] font-semibold text-[#111110]"
                    >
                      Next Page →
                    </Link>
                  ) : (
                    <span className="text-[14px] text-[#8a8680]">
                      Next Page →
                    </span>
                  )}
                </nav>
              ) : null}
              </>
            ) : (
              <div className="rounded-2xl bg-[#f5f5f4] p-7 border border-black/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="space-y-2 max-w-[640px]">
                  <div className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#9a3412]">
                    <CloudHail className="w-4 h-4" />
                    <span>{hub.verifiedAssetCount} Verified Assets Ready for Dispatch</span>
                  </div>
                  <p className="text-[15.5px] text-[#3f3e3b]">
                    Individual street pages for {hub.cityName} are rolling out in verified batches. Book a {hub.cityName} walkthrough to review the top active properties in your size range live with our team.
                  </p>
                </div>
                <ModalActionButtons
                  primaryLabel={`Book ${hub.cityName} Walkthrough`}
                  source={`city_empty_cta_${hub.citySlug}`}
                />
              </div>
            )}
          </div>
        </section>

        {/* Nearby DFW Cities */}
        <section className="py-12 bg-[#f5f5f4] border-t border-black/[0.06]">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8 space-y-6">
            <h2 className="text-[22px] font-bold text-[#111110]">
              Other DFW Commercial Corridors
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {siblingHubs.map((other) => (
                <Link
                  key={other.citySlug}
                  href={`/properties/${other.citySlug}`}
                  className="rounded-xl bg-white p-4 border border-black/[0.06] hover:border-black/20 transition-colors"
                >
                  <div className="font-bold text-[16px] text-[#111110]">
                    {other.cityName}, {other.state}
                  </div>
                  <div className="text-[13.5px] text-[#4a4845] mt-1">
                    {other.verifiedAssetCount} ranked assets ·{" "}
                    {formatInt(other.roofFootprintSqFt)} sq ft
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
