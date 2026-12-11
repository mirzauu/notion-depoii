"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, Search } from "lucide-react";
import type { PublicPropertyRecord } from "@/lib/properties-data";
import { formatInt, formatUsd } from "@/lib/properties-data";

interface PropertyDirectorySearchProps {
  properties: PublicPropertyRecord[];
}

export function PropertyDirectorySearch({
  properties,
}: PropertyDirectorySearchProps) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return properties;
    return properties.filter(
      (p) =>
        p.address.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.publicOwnerEntity.toLowerCase().includes(q) ||
        p.corridorLabel.toLowerCase().includes(q)
    );
  }, [properties, query]);

  return (
    <div className="space-y-6">
      <div className="relative max-w-[540px]">
        <Search className="w-4 h-4 text-[#4a4845] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search street address, city, or owner entity (e.g. Spring Valley, Garland)..."
          aria-label="Search verified DFW commercial properties"
          className="w-full h-12 pl-11 pr-4 rounded-xl bg-white border border-black/15 text-[15px] text-[#111110] placeholder:text-[#6e6b66] focus:outline-none focus:ring-2 focus:ring-[#111110]/20"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-[#f5f5f4] p-6 text-[15px] text-[#4a4845]">
          No public pilot records matched &ldquo;{query}&rdquo;. Request a custom 10-Roof Territory Brief to inspect any of the 70,000+ DFW commercial properties in our full workspace.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((prop) => (
            <Link
              key={`${prop.citySlug}/${prop.slug}`}
              href={`/properties/${prop.citySlug}/${prop.slug}`}
              className="group rounded-2xl bg-[#f5f5f4] hover:bg-[#ecece9] transition-colors p-6 flex flex-col justify-between gap-4 border border-black/[0.05]"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#4a4845]">
                    <MapPin className="w-3.5 h-3.5 text-[#c2410c]" />
                    <span>
                      {prop.city}, {prop.state}
                    </span>
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#ffdec4] text-[#9a3412] text-[12px] font-semibold">
                    Score {prop.exposureScore}/100
                  </span>
                </div>

                <h3 className="text-[19px] font-bold text-[#111110] tracking-tight group-hover:underline underline-offset-4">
                  {prop.address}
                </h3>

                <div className="grid grid-cols-2 gap-3 pt-2 text-[13.5px]">
                  <div>
                    <div className="text-[#4a4845]">Roof Footprint</div>
                    <div className="font-semibold text-[#111110]">
                      {formatInt(prop.roofFootprintSqFt)} sq ft
                    </div>
                  </div>
                  <div>
                    <div className="text-[#4a4845]">Year Built</div>
                    <div className="font-semibold text-[#111110]">
                      {prop.yearBuilt} ({prop.estimatedBuildingAgeYears} yrs)
                    </div>
                  </div>
                  <div>
                    <div className="text-[#4a4845]">Storm Signal</div>
                    <div className="font-semibold text-[#111110]">
                      {prop.maxHailInches}&quot; Hail ({prop.stormDate})
                    </div>
                  </div>
                  <div>
                    <div className="text-[#4a4845]">Modeled Scope</div>
                    <div className="font-semibold text-[#111110]">
                      {formatUsd(prop.estReplacementUsd)}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-black/[0.06] flex items-center justify-between text-[14px] font-semibold text-[#111110]">
                <span>View Roof &amp; Permit Record</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
