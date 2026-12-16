import { DEPOII_PRODUCTS } from "./products-data";
import {
  getAllCityHubs,
  getIndexablePropertyCount,
  getIndexablePropertyUrlsPage,
  SITEMAP_SHARD_SIZE,
} from "./properties-data";
import { SITE_URL } from "./seo";

export interface SitemapUrlEntry {
  loc: string;
  lastmod?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: number;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function renderUrlSetXml(entries: SitemapUrlEntry[]): string {
  const urls = entries
    .map((e) => {
      const lastmod = e.lastmod ? `<lastmod>${escapeXml(e.lastmod)}</lastmod>` : "";
      const changefreq = e.changefreq ? `<changefreq>${e.changefreq}</changefreq>` : "";
      const priority = e.priority !== undefined ? `<priority>${e.priority}</priority>` : "";
      return `<url><loc>${escapeXml(e.loc)}</loc>${lastmod}${changefreq}${priority}</url>`;
    })
    .join("");
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;
}

export function renderSitemapIndexXml(
  shards: { loc: string; lastmod?: string }[]
): string {
  const items = shards
    .map((s) => {
      const lastmod = s.lastmod ? `<lastmod>${escapeXml(s.lastmod)}</lastmod>` : "";
      return `<sitemap><loc>${escapeXml(s.loc)}</loc>${lastmod}</sitemap>`;
    })
    .join("");
  return `<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${items}</sitemapindex>`;
}

export async function getStaticAndCityEntries(): Promise<SitemapUrlEntry[]> {
  const nowIso = new Date().toISOString();
  const productUrls: SitemapUrlEntry[] = DEPOII_PRODUCTS.map((p) => ({
    loc: `${SITE_URL}${p.href}`,
    lastmod: nowIso,
    changefreq: "weekly",
    priority: 0.9,
  }));

  const cityHubs = await getAllCityHubs();
  const cityUrls: SitemapUrlEntry[] = cityHubs.map((hub) => ({
    loc: `${SITE_URL}/properties/${hub.citySlug}`,
    lastmod: nowIso,
    changefreq: "weekly",
    priority: 0.85,
  }));

  return [
    { loc: `${SITE_URL}/`, lastmod: nowIso, changefreq: "weekly", priority: 1 },
    ...productUrls,
    { loc: `${SITE_URL}/properties`, lastmod: nowIso, changefreq: "weekly", priority: 0.9 },
    ...cityUrls,
    { loc: `${SITE_URL}/pricing`, lastmod: nowIso, changefreq: "weekly", priority: 0.9 },
    { loc: `${SITE_URL}/dfw-commercial-roofing-leads`, lastmod: nowIso, changefreq: "weekly", priority: 0.9 },
    { loc: `${SITE_URL}/hail-swath-roof-intelligence`, lastmod: nowIso, changefreq: "weekly", priority: 0.9 },
    { loc: `${SITE_URL}/commercial-property-owner-lookup`, lastmod: nowIso, changefreq: "weekly", priority: 0.9 },
    { loc: `${SITE_URL}/permit-history-commercial-roofs`, lastmod: nowIso, changefreq: "weekly", priority: 0.9 },
    { loc: `${SITE_URL}/research/dfw-commercial-roof-storm-exposure-study`, lastmod: nowIso, changefreq: "monthly", priority: 0.8 },
    { loc: `${SITE_URL}/case-studies/dfw-commercial-roofing-territory-brief`, lastmod: nowIso, changefreq: "monthly", priority: 0.8 },
    { loc: `${SITE_URL}/privacy`, lastmod: nowIso, changefreq: "yearly", priority: 0.3 },
    { loc: `${SITE_URL}/terms`, lastmod: nowIso, changefreq: "yearly", priority: 0.3 },
  ];
}

export async function getPropertyShardEntries(
  shardIndex: number
): Promise<SitemapUrlEntry[]> {
  const nowIso = new Date().toISOString();
  const offset = shardIndex * SITEMAP_SHARD_SIZE;
  const rows = await getIndexablePropertyUrlsPage(offset, SITEMAP_SHARD_SIZE);
  return rows.map((row) => ({
    loc: `${SITE_URL}/properties/${row.citySlug}/${row.slug}`,
    lastmod: row.updatedAt || nowIso,
    changefreq: "weekly",
    priority: 0.8,
  }));
}

export async function getPropertyShardCount(): Promise<number> {
  const total = await getIndexablePropertyCount();
  return Math.max(1, Math.ceil(total / SITEMAP_SHARD_SIZE));
}
