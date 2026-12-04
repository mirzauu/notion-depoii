"use client";

import React from "react";

const HISTORY_LAYERS = [
  { name: "Build & Decking", detail: "Structural baselines" },
  { name: "Roof Lifecycle", detail: "20-yr system timelines" },
  { name: "NWS Weather", detail: "Storm & hail history" },
  { name: "Contractor Activity", detail: "Rival work footprint" },
  { name: "Ownership Lineage", detail: "Entity to decision-maker" },
];

export function ProvenanceStrip() {
  return (
    <section
      aria-label="Property history coverage"
      className="bg-white border-b border-black/[0.07] py-6 sm:py-7"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8">
          <p className="text-[13.5px] font-medium text-[#615d59] shrink-0">
            Complete multi-decade history on 70,400+ DFW commercial roofs
          </p>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap lg:flex-nowrap lg:items-center gap-y-3 gap-x-6 lg:gap-0 lg:divide-x lg:divide-black/[0.08]">
            {HISTORY_LAYERS.map((layer, idx) => (
              <div
                key={layer.name}
                className={`flex flex-col ${
                  idx === 0 ? "lg:pr-6" : idx === HISTORY_LAYERS.length - 1 ? "lg:pl-6" : "lg:px-6"
                }`}
              >
                <span className="text-[13.5px] font-semibold tracking-tight text-[#111110] whitespace-nowrap">
                  {layer.name}
                </span>
                <span className="text-[12px] text-[#615d59] tabular-nums whitespace-nowrap">
                  {layer.detail}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
