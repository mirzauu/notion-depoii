import {
  DfwCityBreakdown,
  DfwSectorSummary,
  SECTOR_1_DOSSIER,
  SECTOR_4_DOSSIER,
  VerifiedDossierAsset,
} from "./dfw-data";

export interface PublicPropertyRecord {
  slug: string;
  citySlug: string;
  address: string;
  city: string;
  state: "TX";
  county: string;
  corridorLabel: string;
  sectorId: "sector_1" | "sector_4";
  sectorRank: number;
  grossSqFt: number;
  roofFootprintSqFt: number;
  yearBuilt: number;
  estimatedBuildingAgeYears: number;
  exposureScore: number;
  estReplacementUsd: number;
  /** Public legal entity name from county CAD tax roll (no private personal contact info). */
  publicOwnerEntity: string;
  stormDate: string;
  maxHailInches: number;
  postStormRoofPermitsCount: number;
  appraisalSource: string;
  snapshotLabel: string;
  cadRecordUrl: string;
}

export interface CityPropertyHub {
  citySlug: string;
  cityName: string;
  state: "TX";
  county: string;
  sectorId: "sector_1" | "sector_4";
  corridorLabel: string;
  verifiedAssetCount: number;
  grossBuildingSqFt: number;
  roofFootprintSqFt: number;
  sumRowReplacementUsd: number;
  stormDates: { date: string; hailInches: number; assetCount: number }[];
  hailThresholdLabel: string;
  appraisalSource: string;
  properties: PublicPropertyRecord[];
}

export function slugifySegment(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function toCitySlug(city: string): string {
  return `${slugifySegment(city)}-tx`;
}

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
  };
}

/**
 * Quality gate to prevent thin / duplicate programmatic SEO pages:
 * requires valid street & city, verified square footage & year built,
 * and at least one storm/permit/CAD verification signal.
 */
export function meetsIndexRichnessGate(record: PublicPropertyRecord): boolean {
  const hasAddress = record.address.trim().length > 3 && record.city.trim().length > 1;
  const hasEnvelope = record.grossSqFt > 0 && record.roofFootprintSqFt > 0 && record.yearBuilt >= 1900;
  const hasSignals = Boolean(record.stormDate && record.maxHailInches > 0 && record.cadRecordUrl);
  return hasAddress && hasEnvelope && hasSignals;
}

const VERIFIED_PUBLIC_PROPERTIES: PublicPropertyRecord[] = [
  ...SECTOR_1_DOSSIER.topVerifiedSampleAssets.map((a) =>
    mapAssetToPublicRecord(a, SECTOR_1_DOSSIER)
  ),
  ...SECTOR_4_DOSSIER.topVerifiedSampleAssets.map((a) =>
    mapAssetToPublicRecord(a, SECTOR_4_DOSSIER)
  ),
].filter(meetsIndexRichnessGate);

function buildCityHub(
  breakdown: DfwCityBreakdown,
  sector: DfwSectorSummary
): CityPropertyHub {
  const citySlug = toCitySlug(breakdown.city);
  const properties = VERIFIED_PUBLIC_PROPERTIES.filter(
    (p) => p.citySlug === citySlug
  );
  return {
    citySlug,
    cityName: breakdown.city,
    state: "TX",
    county: "Dallas County",
    sectorId: sector.id,
    corridorLabel: sector.corridorLabel,
    verifiedAssetCount: breakdown.assetCount,
    grossBuildingSqFt: breakdown.grossBuildingSqFt,
    roofFootprintSqFt: breakdown.roofFootprintSqFt,
    sumRowReplacementUsd: breakdown.sumRowReplacementUsd,
    stormDates: sector.stormDates,
    hailThresholdLabel: sector.hailThresholdLabel,
    appraisalSource: sector.appraisalSource,
    properties,
  };
}

const ALL_CITY_HUBS: CityPropertyHub[] = [
  ...SECTOR_1_DOSSIER.cityBreakdown
    .filter((c) => c.assetCount > 0)
    .map((c) => buildCityHub(c, SECTOR_1_DOSSIER)),
  ...SECTOR_4_DOSSIER.cityBreakdown
    .filter((c) => c.assetCount > 0)
    .map((c) => buildCityHub(c, SECTOR_4_DOSSIER)),
];

export function getAllCityHubs(): CityPropertyHub[] {
  return ALL_CITY_HUBS;
}

export function getCityHubBySlug(citySlug: string): CityPropertyHub | undefined {
  return ALL_CITY_HUBS.find((hub) => hub.citySlug === citySlug);
}

export function getAllIndexableProperties(): PublicPropertyRecord[] {
  return VERIFIED_PUBLIC_PROPERTIES;
}

export function getPropertyByCityAndSlug(
  citySlug: string,
  slug: string
): PublicPropertyRecord | undefined {
  return VERIFIED_PUBLIC_PROPERTIES.find(
    (p) => p.citySlug === citySlug && p.slug === slug
  );
}

export function getRelatedProperties(
  current: PublicPropertyRecord,
  limit = 4
): PublicPropertyRecord[] {
  const sameCity = VERIFIED_PUBLIC_PROPERTIES.filter(
    (p) => p.citySlug === current.citySlug && p.slug !== current.slug
  );
  const otherCities = VERIFIED_PUBLIC_PROPERTIES.filter(
    (p) => p.citySlug !== current.citySlug
  );
  return [...sameCity, ...otherCities].slice(0, limit);
}

export function formatInt(value: number): string {
  return value.toLocaleString("en-US");
}

export function formatUsd(value: number): string {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
}
