#!/usr/bin/env node

/**
 * Syncs sanitized public commercial property records into `warehouse.public_seo_properties`
 * in controlled waves (500 -> 2,500 -> 10,000 -> 40,000+) from `warehouse.scored_parcel_leads`
 * and `warehouse.parcels`.
 *
 * Usage:
 *   node scripts/sync-public-properties.mjs --limit 500 --wave 1 --dry-run
 *   node scripts/sync-public-properties.mjs --limit 500 --wave 1
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Pool } from "pg";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const envPath = path.resolve(__dirname, "..", ".env");

if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq > 0) {
      const k = trimmed.slice(0, eq).trim();
      const v = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
      if (k && !(k in process.env)) process.env[k] = v;
    }
  }
}

const args = process.argv.slice(2);
const getArg = (flag, fallback) => {
  const idx = args.indexOf(flag);
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : fallback;
};

const limit = Math.max(1, Number(getArg("--limit", "500")));
const wave = Math.max(1, Number(getArg("--wave", "1")));
const dryRun = args.includes("--dry-run");
const connectionString = process.env.DIRECT_URL || process.env.DATABASE_URL;

if (!connectionString) {
  console.error("Missing DIRECT_URL or DATABASE_URL in environment.");
  process.exit(1);
}

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function buildCadUrl(county, cadAccountId) {
  const acc = String(cadAccountId || "")
    .trim()
    .replace(/^(TAD|DCAD):/i, "");
  if (!acc) return "";
  if (/tarrant/i.test(county || "")) {
    return `https://www.tad.org/property?account=${encodeURIComponent(acc)}`;
  }
  return `https://www.dallascad.org/AcctDetailCom.aspx?ID=${encodeURIComponent(acc)}`;
}

async function main() {
  const pool = new Pool({
    connectionString,
    ssl: /localhost|127\.0\.0\.1/.test(connectionString)
      ? undefined
      : { rejectUnauthorized: false },
  });

  try {
    const { rows } = await pool.query(
      `
      with candidates as (
        select
          coalesce(s.parcel_id, p.id) as id,
          trim(coalesce(s.address, p.address)) as address,
          trim(coalesce(s.city, p.city)) as city,
          coalesce(nullif(trim(s.state), ''), nullif(trim(p.state), ''), 'TX') as state,
          coalesce(nullif(trim(p.county), ''), 'Dallas County') as county,
          coalesce(s.building_sqft, p.building_sqft, 0)::bigint as gross_sqft,
          coalesce(s.footprint_sqft, p.footprint_sqft, s.building_sqft, p.building_sqft, 0)::bigint as roof_footprint_sqft,
          coalesce(s.year_built, p.year_built, 0)::int as year_built,
          coalesce(s.exposure_score, 0)::int as exposure_score,
          coalesce(s.estimated_replacement_mid, (coalesce(s.footprint_sqft, p.footprint_sqft, p.building_sqft, 0) * 14.5))::bigint as est_replacement_usd,
          coalesce(nullif(trim(s.owner_name), ''), nullif(trim(p.owner_name), ''), 'Public Tax-Roll Entity') as public_owner_entity,
          coalesce(to_char(s.event_date, 'YYYY-MM-DD'), '') as storm_date,
          coalesce(s.max_hail_inches, s.nearest_hail_size_in, 0)::float8 as max_hail_inches,
          coalesce(nullif(trim(s.cad_account_id), ''), nullif(trim(p.account_number), ''), '') as cad_account_id,
          coalesce(p.data_source, s.data_provenance, 'County CAD Certified Roll') as appraisal_source,
          (
            select count(*)::int
            from warehouse.normalized_permits np
            where np.parcel_id = coalesce(s.parcel_id, p.id)
              and np.is_pure_reroof = true
              and s.event_date is not null
              and np.issue_date >= s.event_date
          ) as post_storm_roof_permits_count
        from warehouse.parcels p
        left join warehouse.scored_parcel_leads s on s.parcel_id = p.id
        where coalesce(p.is_mock, false) = false
          and coalesce(s.is_mock, false) = false
          and length(trim(coalesce(s.address, p.address, ''))) > 4
          and length(trim(coalesce(s.city, p.city, ''))) > 1
          and coalesce(s.building_sqft, p.building_sqft, 0) >= 5000
          and coalesce(s.year_built, p.year_built, 0) >= 1900
      ),
      ranked as (
        select
          *,
          (
            (case when gross_sqft > 0 then 25 else 0 end) +
            (case when roof_footprint_sqft > 0 then 20 else 0 end) +
            (case when max_hail_inches > 0 and storm_date <> '' then 30 else 0 end) +
            (case when cad_account_id <> '' then 15 else 0 end) +
            (case when exposure_score > 0 then 10 else 0 end)
          )::int as richness_score
        from candidates
      ),
      balanced as (
        select
          *,
          row_number() over (
            partition by lower(city)
            order by richness_score desc, exposure_score desc, gross_sqft desc, id asc
          ) as city_rn
        from ranked
      )
      select *
      from balanced
      order by city_rn asc, richness_score desc, exposure_score desc, gross_sqft desc, id asc
      limit $1
      `,
      [limit]
    );

    const prepared = [];
    const seenSlugs = new Set();

    for (const row of rows) {
      const citySlug = `${slugify(row.city)}-tx`;
      let slug = slugify(row.address);
      if (!slug || !citySlug) continue;

      const key = `${citySlug}/${slug}`;
      if (seenSlugs.has(key)) {
        const suffix = slugify(row.cad_account_id || row.id).slice(-6);
        slug = `${slug}-${suffix || prepared.length + 1}`;
      }
      seenSlugs.add(`${citySlug}/${slug}`);

      const cadRecordUrl = buildCadUrl(row.county, row.cad_account_id);
      const isIndexable =
        row.gross_sqft > 0 &&
        row.roof_footprint_sqft > 0 &&
        row.year_built >= 1900 &&
        (row.max_hail_inches > 0 || cadRecordUrl !== "");

      prepared.push({
        id: row.id,
        citySlug,
        slug,
        address: row.address,
        city: row.city,
        state: row.state,
        county: /county/i.test(row.county) ? row.county : `${row.county} County`,
        corridorLabel: `${row.city} Commercial Corridor`,
        sectorId: "dfw_warehouse",
        sectorRank: prepared.length + 1,
        grossSqFt: Number(row.gross_sqft),
        roofFootprintSqFt: Number(row.roof_footprint_sqft),
        yearBuilt: Number(row.year_built),
        exposureScore: Number(row.exposure_score),
        estReplacementUsd: Number(row.est_replacement_usd),
        publicOwnerEntity: row.public_owner_entity,
        stormDate: row.storm_date,
        maxHailInches: Number(row.max_hail_inches),
        postStormRoofPermitsCount: Number(row.post_storm_roof_permits_count),
        appraisalSource: row.appraisal_source,
        snapshotLabel: "DFW Certified Roll",
        cadRecordUrl,
        richnessScore: Number(row.richness_score),
        isIndexable,
        rolloutWave: wave,
      });
    }

    const indexableCount = prepared.filter((p) => p.isIndexable).length;
    console.log(
      JSON.stringify(
        {
          wave,
          limit,
          dryRun,
          fetched: rows.length,
          prepared: prepared.length,
          indexableCount,
          sample: prepared.slice(0, 3),
        },
        null,
        2
      )
    );

    if (dryRun || prepared.length === 0) return;

    const client = await pool.connect();
    try {
      await client.query("begin");
      for (const item of prepared) {
        await client.query(
          `
          insert into warehouse.public_seo_properties (
            id, city_slug, slug, address, city, state, county, corridor_label,
            sector_id, sector_rank, gross_sqft, roof_footprint_sqft, year_built,
            exposure_score, est_replacement_usd, public_owner_entity, storm_date,
            max_hail_inches, post_storm_roof_permits_count, appraisal_source,
            snapshot_label, cad_record_url, richness_score, is_indexable,
            rollout_wave, updated_at
          ) values (
            $1, $2, $3, $4, $5, $6, $7, $8,
            $9, $10, $11, $12, $13,
            $14, $15, $16, $17,
            $18, $19, $20,
            $21, $22, $23, $24,
            $25, now()
          )
          on conflict (city_slug, slug) do update set
            address = excluded.address,
            gross_sqft = excluded.gross_sqft,
            roof_footprint_sqft = excluded.roof_footprint_sqft,
            year_built = excluded.year_built,
            exposure_score = excluded.exposure_score,
            est_replacement_usd = excluded.est_replacement_usd,
            public_owner_entity = excluded.public_owner_entity,
            storm_date = excluded.storm_date,
            max_hail_inches = excluded.max_hail_inches,
            post_storm_roof_permits_count = excluded.post_storm_roof_permits_count,
            appraisal_source = excluded.appraisal_source,
            cad_record_url = excluded.cad_record_url,
            richness_score = excluded.richness_score,
            is_indexable = excluded.is_indexable,
            rollout_wave = least(warehouse.public_seo_properties.rollout_wave, excluded.rollout_wave),
            updated_at = now()
          `,
          [
            item.id,
            item.citySlug,
            item.slug,
            item.address,
            item.city,
            item.state,
            item.county,
            item.corridorLabel,
            item.sectorId,
            item.sectorRank,
            item.grossSqFt,
            item.roofFootprintSqFt,
            item.yearBuilt,
            item.exposureScore,
            item.estReplacementUsd,
            item.publicOwnerEntity,
            item.stormDate,
            item.maxHailInches,
            item.postStormRoofPermitsCount,
            item.appraisalSource,
            item.snapshotLabel,
            item.cadRecordUrl,
            item.richnessScore,
            item.isIndexable,
            item.rolloutWave,
          ]
        );
      }
      await client.query("commit");
      console.log(`Synced ${prepared.length} properties (${indexableCount} indexable) to warehouse.public_seo_properties.`);
    } catch (err) {
      await client.query("rollback");
      throw err;
    } finally {
      client.release();
    }
  } finally {
    await pool.end();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
