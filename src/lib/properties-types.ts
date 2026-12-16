export interface PublicPropertyRecord {
  slug: string;
  citySlug: string;
  address: string;
  city: string;
  state: string;
  county: string;
  corridorLabel: string;
  sectorId: string;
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
  isIndexable?: boolean;
  updatedAt?: string;
}

export interface CityPropertyHub {
  citySlug: string;
  cityName: string;
  state: string;
  county: string;
  sectorId: string;
  corridorLabel: string;
  verifiedAssetCount: number;
  publishedPropertyCount: number;
  grossBuildingSqFt: number;
  roofFootprintSqFt: number;
  sumRowReplacementUsd: number;
  stormDates: { date: string; hailInches: number; assetCount: number }[];
  hailThresholdLabel: string;
  appraisalSource: string;
  properties: PublicPropertyRecord[];
  page: number;
  pageSize: number;
  totalPages: number;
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
