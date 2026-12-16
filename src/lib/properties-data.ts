import {
  DfwCityBreakdown,
  DfwSectorSummary,
  SECTOR_1_DOSSIER,
  SECTOR_4_DOSSIER,
  VerifiedDossierAsset,
} from "./dfw-data";
import { pgConfigured, query, queryOne } from "./pg";
import {
  type CityPropertyHub,
  formatInt,
  formatUsd,
  type PublicPropertyRecord,
  slugifySegment,
  toCitySlug,
} from "./properties-types";

export {
  type CityPropertyHub,
  formatInt,
  formatUsd,
  type PublicPropertyRecord,
  slugifySegment,
  toCitySlug,
};

export const CITY_PAGE_SIZE = 50;
export const SITEMAP_SHARD_SIZE = 10_000;
export const STATIC_BUILD_PROPERTY_CAP = 200;

function mapAssetToPublicRecord(
  asset: VerifiedDossierAsset,
  sector: DfwSectorSummary
): PublicPropertyRecord {
  const referenceYear = 2026;
  return {
    slug: slugifySegment(asset.address),
    citySlug: toCitySlug(asset.city),
    address: asset.address,
    city: asset.city,
    state: "TX",
    county: "Dallas County",
    corridorLabel: sector.corridorLabel,
    sectorId: sector.id,
    sectorRank: asset.rank,
    grossSqFt: asset.grossSqFt,
    roofFootprintSqFt: asset.roofFootprintSqFt,
    yearBuilt: asset.yearBuilt,
    estimatedBuildingAgeYears: Math.max(0, referenceYear - asset.yearBuilt),
    exposureScore: asset.exposureScore,
    estReplacementUsd: asset.estReplacementUsd,
    publicOwnerEntity: asset.ownerName,
    stormDate: asset.stormDate,
    maxHailInches: asset.maxHailInches,
    postStormRoofPermitsCount: sector.postStormPermitCount,
    appraisalSource: sector.appraisalSource,
    snapshotLabel: sector.snapshotLabel,
    cadRecordUrl: asset.cadRecordUrl,
    isIndexable: true,
  };
}

/**
 * Quality gate to prevent thin / duplicate programmatic SEO pages:
 * requires valid street & city, verified square footage & year built,
 * and at least one storm/permit/CAD verification signal.
 */
export function meetsIndexRichnessGate(record: PublicPropertyRecord): boolean {
  if (record.isIndexable === false) return false;
  const hasAddress =
    record.address.trim().length > 3 && record.city.trim().length > 1;
  const hasEnvelope =
    record.grossSqFt > 0 &&
    record.roofFootprintSqFt > 0 &&
    record.yearBuilt >= 1900;
  const hasSignals = Boolean(
    (record.stormDate && record.maxHailInches > 0) || record.cadRecordUrl
  );
  return hasAddress && hasEnvelope && hasSignals;
}

const PILOT_PROPERTIES: PublicPropertyRecord[] = [
  ...SECTOR_1_DOSSIER.topVerifiedSampleAssets.map((a) =>
    mapAssetToPublicRecord(a, SECTOR_1_DOSSIER)
  ),
  ...SECTOR_4_DOSSIER.topVerifiedSampleAssets.map((a) =>
    mapAssetToPublicRecord(a, SECTOR_4_DOSSIER)
  ),
].filter(meetsIndexRichnessGate);

function buildStaticCityHub(
  breakdown: DfwCityBreakdown,
  sector: DfwSectorSummary
): CityPropertyHub {
  const citySlug = toCitySlug(breakdown.city);
  const properties = PILOT_PROPERTIES.filter((p) => p.citySlug === citySlug);
  return {
    citySlug,
    cityName: breakdown.city,
    state: "TX",
    county: "Dallas County",
    sectorId: sector.id,
    corridorLabel: sector.corridorLabel,
    verifiedAssetCount: breakdown.assetCount,
    publishedPropertyCount: properties.length,
    grossBuildingSqFt: breakdown.grossBuildingSqFt,
    roofFootprintSqFt: breakdown.roofFootprintSqFt,
    sumRowReplacementUsd: breakdown.sumRowReplacementUsd,
    stormDates: sector.stormDates,
    hailThresholdLabel: sector.hailThresholdLabel,
    appraisalSource: sector.appraisalSource,
    properties,
    page: 1,
    pageSize: CITY_PAGE_SIZE,
    totalPages: Math.max(1, Math.ceil(properties.length / CITY_PAGE_SIZE)),
  };
}

const PILOT_CITY_HUBS: CityPropertyHub[] = [
  ...SECTOR_1_DOSSIER.cityBreakdown
    .filter((c) => c.assetCount > 0)
    .map((c) => buildStaticCityHub(c, SECTOR_1_DOSSIER)),
  ...SECTOR_4_DOSSIER.cityBreakdown
    .filter((c) => c.assetCount > 0)
    .map((c) => buildStaticCityHub(c, SECTOR_4_DOSSIER)),
];

interface DbPropertyRow {
  slug: string;
  city_slug: string;
  address: string;
  city: string;
  state: string;
  county: string;
  corridor_label: string;
  sector_id: string;
  sector_rank: number;
  gross_sqft: string | number;
  roof_footprint_sqft: string | number;
  year_built: number;
  exposure_score: number;
  est_replacement_usd: string | number;
  public_owner_entity: string;
  storm_date: string;
  max_hail_inches: number;
  post_storm_roof_permits_count: number;
  appraisal_source: string;
  snapshot_label: string;
  cad_record_url: string;
  is_indexable: boolean;
  updated_at: string | Date;
}

function mapDbRowToRecord(row: DbPropertyRow): PublicPropertyRecord {
  const referenceYear = 2026;
  const yearBuilt = Number(row.year_built) || 0;
  return {
    slug: row.slug,
    citySlug: row.city_slug,
    address: row.address,
    city: row.city,
    state: row.state || "TX",
    county: row.county || "Dallas County",
    corridorLabel: row.corridor_label,
    sectorId: row.sector_id,
    sectorRank: Number(row.sector_rank) || 0,
    grossSqFt: Number(row.gross_sqft) || 0,
    roofFootprintSqFt: Number(row.roof_footprint_sqft) || 0,
    yearBuilt,
    estimatedBuildingAgeYears:
      yearBuilt >= 1900 ? Math.max(0, referenceYear - yearBuilt) : 0,
    exposureScore: Number(row.exposure_score) || 0,
    estReplacementUsd: Number(row.est_replacement_usd) || 0,
    publicOwnerEntity: row.public_owner_entity || "Public Tax-Roll Entity",
    stormDate: row.storm_date || "",
    maxHailInches: Number(row.max_hail_inches) || 0,
    postStormRoofPermitsCount: Number(row.post_storm_roof_permits_count) || 0,
    appraisalSource:
      row.appraisal_source || "County Central Appraisal District Roll",
    snapshotLabel: row.snapshot_label || "DFW Certified Roll",
    cadRecordUrl: row.cad_record_url || "",
    isIndexable: Boolean(row.is_indexable),
    updatedAt:
      row.updated_at instanceof Date
        ? row.updated_at.toISOString()
        : String(row.updated_at || ""),
  };
}

let dbTableAvailableCache: { checkedAt: number; available: boolean } | null =
  null;
const DB_CHECK_TTL_MS = 60_000;

async function isPublicSeoTableReady(): Promise<boolean> {
  if (!pgConfigured()) return false;
  const now = Date.now();
  if (
    dbTableAvailableCache &&
    now - dbTableAvailableCache.checkedAt < DB_CHECK_TTL_MS
  ) {
    return dbTableAvailableCache.available;
  }
  try {
    const row = await queryOne<{ cnt: string }>(
      `select count(*)::text as cnt from warehouse.public_seo_properties where is_indexable = true`
    );
    const available = Number(row?.cnt || 0) > 0;
    dbTableAvailableCache = { checkedAt: now, available };
    return available;
  } catch {
    dbTableAvailableCache = { checkedAt: now, available: false };
    return false;
  }
}

export async function getAllCityHubs(): Promise<CityPropertyHub[]> {
  if (await isPublicSeoTableReady()) {
    try {
      const rows = await query<{
        city_slug: string;
        city: string;
        state: string;
        county: string;
        asset_count: string;
        gross_sqft: string;
        roof_sqft: string;
        replacement_usd: string;
      }>(
        `
        select
          city_slug,
          min(city) as city,
          min(state) as state,
          min(county) as county,
          count(*)::text as asset_count,
          coalesce(sum(gross_sqft), 0)::text as gross_sqft,
          coalesce(sum(roof_footprint_sqft), 0)::text as roof_sqft,
          coalesce(sum(est_replacement_usd), 0)::text as replacement_usd
        from warehouse.public_seo_properties
        where is_indexable = true
        group by city_slug
        order by count(*) desc, min(city) asc
        `
      );

      if (rows.length > 0) {
        const dbHubs: CityPropertyHub[] = rows.map((r) => {
          const count = Number(r.asset_count);
          return {
            citySlug: r.city_slug,
            cityName: r.city,
            state: r.state || "TX",
            county: r.county || "Dallas County",
            sectorId: "dfw_warehouse",
            corridorLabel: `${r.city} Commercial Corridor`,
            verifiedAssetCount: count,
            publishedPropertyCount: count,
            grossBuildingSqFt: Number(r.gross_sqft),
            roofFootprintSqFt: Number(r.roof_sqft),
            sumRowReplacementUsd: Number(r.replacement_usd),
            stormDates: SECTOR_1_DOSSIER.stormDates,
            hailThresholdLabel: '1.5"+ NWS / MESH Severe Convective Hail',
            appraisalSource: "DCAD & TAD Certified Appraisal Rolls",
            properties: [],
            page: 1,
            pageSize: CITY_PAGE_SIZE,
            totalPages: Math.max(1, Math.ceil(count / CITY_PAGE_SIZE)),
          };
        });
        const dbSlugSet = new Set(dbHubs.map((h) => h.citySlug));
        const missingPilotHubs = PILOT_CITY_HUBS.filter(
          (h) => !dbSlugSet.has(h.citySlug)
        );
        return [...dbHubs, ...missingPilotHubs];
      }
    } catch {
      // Fallback to pilot records
    }
  }
  return PILOT_CITY_HUBS;
}

export async function getCityHubBySlug(
  citySlug: string,
  opts: { page?: number; pageSize?: number } = {}
): Promise<CityPropertyHub | undefined> {
  const pageSize = Math.max(1, Math.min(100, opts.pageSize ?? CITY_PAGE_SIZE));
  const requestedPage = Math.max(1, opts.page ?? 1);

  if (await isPublicSeoTableReady()) {
    try {
      const agg = await queryOne<{
        city_slug: string;
        city: string;
        state: string;
        county: string;
        asset_count: string;
        gross_sqft: string;
        roof_sqft: string;
        replacement_usd: string;
      }>(
        `
        select
          city_slug,
          min(city) as city,
          min(state) as state,
          min(county) as county,
          count(*)::text as asset_count,
          coalesce(sum(gross_sqft), 0)::text as gross_sqft,
          coalesce(sum(roof_footprint_sqft), 0)::text as roof_sqft,
          coalesce(sum(est_replacement_usd), 0)::text as replacement_usd
        from warehouse.public_seo_properties
        where city_slug = $1 and is_indexable = true
        group by city_slug
        `,
        [citySlug]
      );

      if (agg) {
        const totalCount = Number(agg.asset_count);
        const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
        const page = Math.min(requestedPage, totalPages);
        const offset = (page - 1) * pageSize;

        const propRows = await query<DbPropertyRow>(
          `
          select *
          from warehouse.public_seo_properties
          where city_slug = $1 and is_indexable = true
          order by richness_score desc, exposure_score desc, gross_sqft desc, id asc
          limit $2 offset $3
          `,
          [citySlug, pageSize, offset]
        );

        return {
          citySlug: agg.city_slug,
          cityName: agg.city,
          state: agg.state || "TX",
          county: agg.county || "Dallas County",
          sectorId: "dfw_warehouse",
          corridorLabel: `${agg.city} Commercial Corridor`,
          verifiedAssetCount: totalCount,
          publishedPropertyCount: totalCount,
          grossBuildingSqFt: Number(agg.gross_sqft),
          roofFootprintSqFt: Number(agg.roof_sqft),
          sumRowReplacementUsd: Number(agg.replacement_usd),
          stormDates: SECTOR_1_DOSSIER.stormDates,
          hailThresholdLabel: '1.5"+ NWS / MESH Severe Convective Hail',
          appraisalSource: "DCAD & TAD Certified Appraisal Rolls",
          properties: propRows.map(mapDbRowToRecord),
          page,
          pageSize,
          totalPages,
        };
      }
    } catch {
      // Fallback to pilot records
    }
  }

  return PILOT_CITY_HUBS.find((hub) => hub.citySlug === citySlug);
}

export async function getFeaturedDirectoryProperties(
  limit = 24,
  searchQuery?: string
): Promise<PublicPropertyRecord[]> {
  if (await isPublicSeoTableReady()) {
    try {
      const q = (searchQuery || "").trim();
      const rows = q
        ? await query<DbPropertyRow>(
            `
            select *
            from warehouse.public_seo_properties
            where is_indexable = true
              and (
                address ilike $1
                or city ilike $1
                or public_owner_entity ilike $1
              )
            order by richness_score desc, exposure_score desc, gross_sqft desc, id asc
            limit $2
            `,
            [`%${q}%`, limit]
          )
        : await query<DbPropertyRow>(
            `
            select *
            from warehouse.public_seo_properties
            where is_indexable = true
            order by richness_score desc, exposure_score desc, gross_sqft desc, id asc
            limit $1
            `,
            [limit]
          );

      if (rows.length > 0 || q.length > 0) {
        return rows.map(mapDbRowToRecord);
      }
    } catch {
      // Fallback to pilot records
    }
  }

  const q = (searchQuery || "").trim().toLowerCase();
  if (!q) return PILOT_PROPERTIES.slice(0, limit);
  return PILOT_PROPERTIES.filter(
    (p) =>
      p.address.toLowerCase().includes(q) ||
      p.city.toLowerCase().includes(q) ||
      p.publicOwnerEntity.toLowerCase().includes(q)
  ).slice(0, limit);
}

export async function getAllIndexableProperties(): Promise<
  PublicPropertyRecord[]
> {
  return getFeaturedDirectoryProperties(STATIC_BUILD_PROPERTY_CAP);
}

export async function getTopIndexablePropertiesForBuild(
  limit = STATIC_BUILD_PROPERTY_CAP
): Promise<{ city: string; slug: string }[]> {
  const dbProps = await getFeaturedDirectoryProperties(limit);
  const seen = new Set(dbProps.map((p) => `${p.citySlug}/${p.slug}`));
  const combined = [
    ...PILOT_PROPERTIES.filter((p) => !seen.has(`${p.citySlug}/${p.slug}`)),
    ...dbProps,
  ].slice(0, limit);
  return combined.map((p) => ({ city: p.citySlug, slug: p.slug }));
}

export async function getPropertyByCityAndSlug(
  citySlug: string,
  slug: string
): Promise<PublicPropertyRecord | undefined> {
  if (await isPublicSeoTableReady()) {
    try {
      const row = await queryOne<DbPropertyRow>(
        `
        select *
        from warehouse.public_seo_properties
        where city_slug = $1 and slug = $2
        limit 1
        `,
        [citySlug, slug]
      );
      if (row) return mapDbRowToRecord(row);
    } catch {
      // Fallback to pilot records
    }
  }

  return PILOT_PROPERTIES.find(
    (p) => p.citySlug === citySlug && p.slug === slug
  );
}

export async function getRelatedProperties(
  current: PublicPropertyRecord,
  limit = 4
): Promise<PublicPropertyRecord[]> {
  if (await isPublicSeoTableReady()) {
    try {
      const rows = await query<DbPropertyRow>(
        `
        select *
        from warehouse.public_seo_properties
        where is_indexable = true
          and not (city_slug = $1 and slug = $2)
        order by
          case when city_slug = $1 then 0 else 1 end asc,
          richness_score desc,
          exposure_score desc,
          id asc
        limit $3
        `,
        [current.citySlug, current.slug, limit]
      );
      if (rows.length > 0) return rows.map(mapDbRowToRecord);
    } catch {
      // Fallback to pilot records
    }
  }

  const sameCity = PILOT_PROPERTIES.filter(
    (p) => p.citySlug === current.citySlug && p.slug !== current.slug
  );
  const otherCities = PILOT_PROPERTIES.filter(
    (p) => p.citySlug !== current.citySlug
  );
  return [...sameCity, ...otherCities].slice(0, limit);
}

export async function getIndexablePropertyCount(): Promise<number> {
  if (await isPublicSeoTableReady()) {
    try {
      const row = await queryOne<{ cnt: string }>(
        `select count(*)::text as cnt from warehouse.public_seo_properties where is_indexable = true`
      );
      return Number(row?.cnt || 0) + PILOT_PROPERTIES.length;
    } catch {
      // Fallback
    }
  }
  return PILOT_PROPERTIES.length;
}

export async function getIndexablePropertyUrlsPage(
  offset: number,
  limit: number
): Promise<{ citySlug: string; slug: string; updatedAt?: string }[]> {
  if (await isPublicSeoTableReady()) {
    try {
      const rows = await query<{
        city_slug: string;
        slug: string;
        updated_at: string | Date;
      }>(
        `
        select city_slug, slug, updated_at
        from warehouse.public_seo_properties
        where is_indexable = true
        order by richness_score desc, id asc
        limit $1 offset $2
        `,
        [limit, offset]
      );
      const dbMapped = rows.map((r) => ({
        citySlug: r.city_slug,
        slug: r.slug,
        updatedAt:
          r.updated_at instanceof Date
            ? r.updated_at.toISOString()
            : String(r.updated_at || ""),
      }));
      if (offset === 0) {
        const seen = new Set(dbMapped.map((m) => `${m.citySlug}/${m.slug}`));
        const pilotExtras = PILOT_PROPERTIES.filter(
          (p) => !seen.has(`${p.citySlug}/${p.slug}`)
        ).map((p) => ({
          citySlug: p.citySlug,
          slug: p.slug,
          updatedAt: p.updatedAt,
        }));
        return [...pilotExtras, ...dbMapped].slice(0, limit);
      }
      return dbMapped;
    } catch {
      // Fallback
    }
  }
  return PILOT_PROPERTIES.slice(offset, offset + limit).map((p) => ({
    citySlug: p.citySlug,
    slug: p.slug,
    updatedAt: p.updatedAt,
  }));
}
