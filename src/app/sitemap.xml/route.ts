import { NextResponse } from "next/server";
import {
  getPropertyShardCount,
  getPropertyShardEntries,
  getStaticAndCityEntries,
  renderSitemapIndexXml,
  renderUrlSetXml,
} from "@/lib/sitemap-builder";
import { SITE_URL } from "@/lib/seo";

export const revalidate = 3600;

export async function GET() {
  const propertyShards = await getPropertyShardCount();

  // For <= 10,000 properties, serve a single flat <urlset> directly at /sitemap.xml.
  // Once properties exceed 10,000, automatically switch to a <sitemapindex> pointing to /sitemaps/*.xml.
  if (propertyShards <= 1) {
    const [baseEntries, propEntries] = await Promise.all([
      getStaticAndCityEntries(),
      getPropertyShardEntries(0),
    ]);
    const xml = renderUrlSetXml([...baseEntries, ...propEntries]);
    return new NextResponse(xml, {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  }

  const nowIso = new Date().toISOString();
  const shards = [
    { loc: `${SITE_URL}/sitemaps/0.xml`, lastmod: nowIso },
    ...Array.from({ length: propertyShards }, (_, i) => ({
      loc: `${SITE_URL}/sitemaps/${i + 1}.xml`,
      lastmod: nowIso,
    })),
  ];

  const xml = renderSitemapIndexXml(shards);
  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
