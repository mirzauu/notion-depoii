"use client";

import React, { useMemo, useState } from "react";
import {
  Check,
  CheckCircle2,
  CloudHail,
  Copy,
  FileText,
  Layers,
  MapPin,
  RotateCcw,
  ShieldAlert,
  SlidersHorizontal,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { ProductSlug } from "@/lib/products-data";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ */
/* 1. Depoii Archive Interactive Preview                               */
/* ------------------------------------------------------------------ */
const ARCHIVE_BUILDINGS = [
  {
    id: "central",
    address: "8600 S Central Expy",
    suburb: "South Dallas · 48,200 sq ft",
    owner: "Inwood Logistics Partners LP → VP Asset Mgmt",
    scope: "$674,800 Est.",
    nodes: [
      { year: "1956", tag: "Steel Deck", detail: "48,200 sq ft clear-span steel deck warehouse constructed.", tone: "bg-[#edf4fb] text-[#1e3a8a]" },
      { year: "2005", tag: "45-mil TPO", detail: "Full commercial tear-off to 45-mil mechanically attached TPO (Year 19).", tone: "bg-[#edf4fb] text-[#1e3a8a]" },
      { year: "May 28", tag: '1.75" Hail', detail: "NWS core hail track crossed south-facing parapet and RTU zones.", tone: "bg-[#fbf0e9] text-[#9a3412]" },
      { year: "Now", tag: "0 Work Since", detail: "Zero subsequent replacement logged. High carrier-claim alignment.", tone: "bg-[#dcfce7] text-[#14532d]" },
    ],
  },
  {
    id: "inwood",
    address: "14201 Inwood Rd",
    suburb: "North Dallas · 84,000 sq ft",
    owner: "Apex Industrial Holdings LP → Director Facilities",
    scope: "$1,180,000 Est.",
    nodes: [
      { year: "1988", tag: "Open-Web Deck", detail: "84,000 sq ft tilt-wall plant built along North Dallas corridor.", tone: "bg-[#edf4fb] text-[#1e3a8a]" },
      { year: "2002", tag: "2-Ply Mod-Bit", detail: "Granule-surfaced SBS modified bitumen membrane installed (Year 22).", tone: "bg-[#edf4fb] text-[#1e3a8a]" },
      { year: "May 28", tag: '2.25" Hail', detail: "Direct severe hail polygon intersected aged cap-sheet assembly.", tone: "bg-[#fbf0e9] text-[#9a3412]" },
      { year: "Now", tag: "0 Work Since", detail: "Owner entity mapped to operating HQ; zero active contractor bids.", tone: "bg-[#dcfce7] text-[#14532d]" },
    ],
  },
];

function ArchiveInteractiveConsole() {
  const prefersReducedMotion = useReducedMotion();
  const [bldgIdx, setBldgIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(3);
  const bldg = ARCHIVE_BUILDINGS[bldgIdx];
  const node = bldg.nodes[stepIdx] ?? bldg.nodes[3];

  return (
    <div data-ui className="rounded-2xl bg-white p-5 sm:p-7 shadow-[0_18px_48px_rgba(15,23,42,0.08)] text-left">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-black/[0.07]">
        <div className="flex flex-wrap items-center gap-1.5">
          {ARCHIVE_BUILDINGS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setBldgIdx(idx);
                setStepIdx(3);
              }}
              className={`card-press px-3 py-1 rounded-full text-[12px] font-semibold cursor-pointer ${
                bldgIdx === idx
                  ? "bg-[#111110] text-white"
                  : "bg-[#f4f3ef] text-[#4a4845] hover:text-[#111110]"
              }`}
            >
              {item.address}
            </button>
          ))}
        </div>
        <span className="text-[12px] font-bold text-[#1d4ed8] tabular-nums shrink-0">
          {bldg.scope}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#4a4845]">
        <span>{bldg.suburb}</span>
        <span className="font-medium text-[#111110]">{bldg.owner}</span>
      </div>

      {/* Interactive Progress Track */}
      <div className="relative mt-6 mb-5 px-1">
        <div className="hidden sm:block h-[2px] w-full bg-[#e2e8f0] rounded-full overflow-hidden">
          <div
            className="h-full w-full bg-[#1d4ed8] rounded-full origin-left"
            style={{
              transform: `scaleX(${stepIdx / (bldg.nodes.length - 1)})`,
              transition: prefersReducedMotion ? "none" : "transform 260ms var(--ease-out)",
            }}
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:-mt-3">
          {bldg.nodes.map((n, idx) => {
            const active = idx === stepIdx;
            return (
              <button
                key={n.year}
                type="button"
                onClick={() => setStepIdx(idx)}
                aria-pressed={active}
                className="card-press text-left flex flex-col items-start rounded-lg p-1 -m-1 cursor-pointer"
              >
                <span
                  className={`w-5 h-5 rounded-full bg-white border-2 flex items-center justify-center transition-colors ${
                    idx <= stepIdx ? "border-[#1d4ed8]" : "border-[#cbd5e1]"
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      active ? "bg-[#1d4ed8]" : idx < stepIdx ? "bg-[#1d4ed8]/60" : "bg-[#cbd5e1]"
                    }`}
                  />
                </span>
                <span className="mt-2 text-[14px] font-bold text-[#111110] tabular-nums">
                  {n.year}
                </span>
                <span className={`mt-1 px-2 py-0.5 rounded-full text-[11.5px] font-semibold ${n.tone}`}>
                  {n.tag}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-xl bg-[#f4f3ef] px-4 py-3 text-[13px] text-[#262523] min-h-[60px] flex items-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${bldg.id}-${node.year}`}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, transform: "translateY(3px)" }}
            animate={{ opacity: 1, transform: "translateY(0px)" }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, transform: "translateY(-3px)" }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
          >
            <strong className="text-[#111110]">{node.year} — {node.tag}:</strong>{" "}
            {node.detail}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 2. War Room Interactive Preview                                      */
/* ------------------------------------------------------------------ */
const WAR_CORRIDORS = [
  {
    name: "North Dallas / Inwood",
    rival: "Apex Commercial",
    rivalShare: "+22% share · 9 jobs",
    pastJob: "2021 Northgate Logistics",
    sisters: [
      { name: "Bldg B · 19-yr TPO", scope: "$410k Est.", distance: "0.2 mi away" },
      { name: "Bldg C · 21-yr EPDM", scope: "$580k Est.", distance: "0.4 mi away" },
    ],
  },
  {
    name: "Irving / Airport Fwy",
    rival: "Lonestar Envelope",
    rivalShare: "+16% share · 7 jobs",
    pastJob: "2022 Belt Line Dist.",
    sisters: [
      { name: "2200 Airport Fwy", scope: "$455k Est.", distance: "0.3 mi away" },
      { name: "2240 Gateway Dr", scope: "$620k Est.", distance: "0.5 mi away" },
    ],
  },
];

function WarRoomInteractiveConsole() {
  const [corridorIdx, setCorridorIdx] = useState(0);
  const [sisterIdx, setSisterIdx] = useState(0);
  const corridor = WAR_CORRIDORS[corridorIdx];
  const sister = corridor.sisters[sisterIdx] ?? corridor.sisters[0];

  return (
    <div data-ui className="rounded-2xl bg-white p-5 sm:p-7 shadow-[0_18px_48px_rgba(67,20,7,0.08)] text-left">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-black/[0.07]">
        <div className="flex flex-wrap items-center gap-1.5">
          {WAR_CORRIDORS.map((c, idx) => (
            <button
              key={c.name}
              type="button"
              onClick={() => {
                setCorridorIdx(idx);
                setSisterIdx(0);
              }}
              className={`card-press px-3 py-1 rounded-full text-[12px] font-semibold cursor-pointer ${
                corridorIdx === idx
                  ? "bg-[#111110] text-white"
                  : "bg-[#f4f3ef] text-[#4a4845] hover:text-[#111110]"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
        <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#c2410c]">
          <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
          Defense active
        </span>
      </div>

      <div className="mt-4 rounded-xl bg-[#fafaf9] p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-3 overflow-hidden">
        <div className="w-full sm:w-auto px-3.5 py-2.5 rounded-xl bg-[#111110] text-white text-center sm:text-left">
          <div className="text-[11px] text-neutral-300">Defended anchor</div>
          <div className="text-[12.5px] font-bold">{corridor.pastJob}</div>
        </div>

        <div className="w-full sm:w-auto flex flex-col gap-2">
          {corridor.sisters.map((s, idx) => (
            <button
              key={s.name}
              type="button"
              onClick={() => setSisterIdx(idx)}
              className={`card-press px-3 py-1.5 rounded-lg border text-[12px] font-semibold text-center cursor-pointer ${
                sisterIdx === idx
                  ? "bg-[#fff7f2] border-[#c2410c]/50 text-[#9a3412]"
                  : "bg-white border-black/[0.08] text-[#111110]"
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-auto">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="w-16 h-16 rounded-full border border-[#c2410c]/40 rival-radar-ring" />
          </div>
          <div className="relative z-10 px-3.5 py-2.5 rounded-xl bg-[#fbf0e9] border border-[#c2410c]/40 text-[#9a3412] text-center sm:text-left">
            <div className="text-[11px] font-semibold">{corridor.rivalShare}</div>
            <div className="text-[12.5px] font-bold">{corridor.rival}</div>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
        <span className="text-[#4a4845]">
          Selected sibling: <strong className="text-[#111110]">{sister.name}</strong> ({sister.distance})
        </span>
        <span className="font-bold text-[#9a3412] tabular-nums">{sister.scope}</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Storm Radar Interactive Preview                                   */
/* ------------------------------------------------------------------ */
const STORM_EVENTS = [
  {
    id: "may28",
    label: 'May 28 · 2.25" North Dallas',
    swathCount: "418",
    sweetSpot: "89",
    untouched: "19",
    sampleTarget: "14201 Inwood Rd · 84k sq ft Mod-Bit",
    fit: "Fit 96",
  },
  {
    id: "apr19",
    label: 'Apr 19 · 1.75" South Dallas–Irving',
    swathCount: "264",
    sweetSpot: "62",
    untouched: "14",
    sampleTarget: "8600 S Central Expy · 48.2k sq ft TPO",
    fit: "Fit 94",
  },
];

function StormRadarInteractiveConsole() {
  const prefersReducedMotion = useReducedMotion();
  const [stormIdx, setStormIdx] = useState(0);
  const [replay, setReplay] = useState(0);
  const storm = STORM_EVENTS[stormIdx];

  const bars = [
    { text: "70,412 DFW roofs indexed", width: "w-full", active: false, delay: 0 },
    { text: `${storm.swathCount} inside hail core`, width: "w-[88%] sm:w-[78%]", active: false, delay: 0.06 },
    { text: `${storm.sweetSpot} in crew sweet spot`, width: "w-[76%] sm:w-[60%]", active: false, delay: 0.12 },
    { text: `${storm.untouched} untouched after storm`, width: "w-[68%] sm:w-[46%]", active: true, delay: 0.17 },
  ];

  return (
    <div data-ui className="rounded-2xl bg-white p-5 sm:p-7 shadow-[0_18px_48px_rgba(26,46,5,0.08)] text-left">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-black/[0.07]">
        <div className="flex flex-wrap items-center gap-1.5">
          {STORM_EVENTS.map((ev, idx) => (
            <button
              key={ev.id}
              type="button"
              onClick={() => {
                setStormIdx(idx);
                setReplay((r) => r + 1);
              }}
              className={`card-press px-3 py-1 rounded-full text-[12px] font-semibold cursor-pointer ${
                stormIdx === idx
                  ? "bg-[#111110] text-white"
                  : "bg-[#f4f3ef] text-[#4a4845] hover:text-[#111110]"
              }`}
            >
              {ev.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setReplay((r) => r + 1)}
          aria-label="Replay storm sieve"
          className="card-press inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-black/[0.08] text-[11.5px] font-semibold text-[#4a4845] cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" aria-hidden="true" />
          <span>Replay</span>
        </button>
      </div>

      <div key={replay} className="mt-5 space-y-2.5 flex flex-col items-center">
        {bars.map((b) => (
          <motion.div
            key={b.text}
            initial={
              replay > 0 && !prefersReducedMotion
                ? { opacity: 0.25, transform: "translateY(-4px) scale(0.95)" }
                : false
            }
            animate={{ opacity: 1, transform: "translateY(0px) scale(1)" }}
            transition={{ duration: 0.24, delay: replay > 0 ? b.delay : 0, ease: EASE_OUT }}
            className={`${b.width} py-2 px-3 rounded-full text-center text-[12px] font-semibold tabular-nums ${
              b.active ? "bg-[#111110] text-white" : "bg-[#f4f3ef] text-[#4a4845]"
            }`}
          >
            {b.text}
          </motion.div>
        ))}
      </div>

      <div className="mt-5 rounded-xl bg-[#f1f5e8] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
        <span className="inline-flex items-center gap-2 font-bold text-[#111110]">
          <CloudHail className="w-4 h-4 text-[#3f6212] shrink-0" aria-hidden="true" />
          <span>{storm.sampleTarget}</span>
        </span>
        <span className="font-bold text-[#3f6212] tabular-nums">{storm.fit}</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Target Engine Interactive Preview                                 */
/* ------------------------------------------------------------------ */
const CANDIDATE_ROOFS = [
  { address: "14201 Inwood Rd", sqft: 84000, age: 22, storm: true, scope: "$1.18M", baseFit: 96, spec: "Mod-Bit" },
  { address: "8600 S Central Expy", sqft: 48200, age: 19, storm: true, scope: "$674k", baseFit: 94, spec: "45-mil TPO" },
  { address: "2200 E Airport Fwy", sqft: 32500, age: 17, storm: true, scope: "$455k", baseFit: 89, spec: "EPDM" },
  { address: "7105 Sovereign Row", sqft: 162000, age: 21, storm: false, scope: "$1.94M", baseFit: 91, spec: "Steel + TPO" },
];

function TargetEngineInteractiveConsole() {
  const [minSqft, setMinSqft] = useState<25000 | 45000 | 80000>(45000);
  const [stormOnly, setStormOnly] = useState<boolean>(false);

  const filtered = useMemo(
    () =>
      CANDIDATE_ROOFS.filter(
        (r) => r.sqft >= minSqft && (!stormOnly || r.storm)
      ),
    [minSqft, stormOnly]
  );

  return (
    <div data-ui className="rounded-2xl bg-white p-5 sm:p-7 shadow-[0_18px_48px_rgba(17,17,16,0.08)] text-left">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-black/[0.07]">
        <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#111110]">
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#c2410c]" aria-hidden="true" />
          Calibrate crew sweet spot
        </span>
        <span className="text-[12px] font-semibold text-[#615d59] tabular-nums">
          {filtered.length} ranked matches
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {[
          { val: 25000 as const, label: "25k+ sq ft" },
          { val: 45000 as const, label: "45k+ sq ft" },
          { val: 80000 as const, label: "80k+ Industrial" },
        ].map((band) => (
          <button
            key={band.val}
            type="button"
            onClick={() => setMinSqft(band.val)}
            className={`card-press px-3 py-1 rounded-full text-[12px] font-semibold cursor-pointer ${
              minSqft === band.val
                ? "bg-[#111110] text-white"
                : "bg-[#f4f3ef] text-[#4a4845] hover:text-[#111110]"
            }`}
          >
            {band.label}
          </button>
        ))}

        <button
          type="button"
          onClick={() => setStormOnly((v) => !v)}
          aria-pressed={stormOnly}
          className={`card-press px-3 py-1 rounded-full text-[12px] font-semibold cursor-pointer ${
            stormOnly
              ? "bg-[#fbf0e9] text-[#9a3412] ring-1 ring-[#c2410c]/40"
              : "bg-[#f4f3ef] text-[#4a4845]"
          }`}
        >
          Hail track only
        </button>
      </div>

      <div className="mt-4 divide-y divide-black/[0.07] rounded-xl bg-[#fafaf9] px-3.5">
        {filtered.map((row) => (
          <div key={row.address} className="py-2.5 flex items-center justify-between gap-2 text-[12.5px]">
            <div className="min-w-0">
              <div className="font-bold text-[#111110] truncate">{row.address}</div>
              <div className="text-[11.5px] text-[#615d59] tabular-nums">
                {row.sqft.toLocaleString()} sq ft · {row.age}-yr {row.spec}
              </div>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="font-bold text-[#111110] tabular-nums">{row.scope}</span>
              <span className="px-2 py-0.5 rounded-md bg-[#111110] text-white text-[11.5px] font-bold tabular-nums">
                Fit {row.baseFit}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Field Briefs Interactive Preview                                  */
/* ------------------------------------------------------------------ */
function FieldBriefsInteractiveConsole() {
  const [mode, setMode] = useState<"outreach" | "walksheet">("outreach");
  const [copied, setCopied] = useState(false);

  const briefSnippet =
    mode === "outreach"
      ? "8600 S Central Expy sits inside the May 28 1.75\" NWS hail swath, and building history shows the 48,200 sq ft TPO assembly hasn't been replaced since its 2005 install—ready to share our moisture brief with your site engineer."
      : "Walk-Sheet Checklist (8600 S Central Expy · Steel Deck + 2005 TPO): Inspect north scupper pooling, curb flashings around 14 RTUs, and take core reading for Inwood Logistics Partners.";

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(briefSnippet).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div data-ui className="rounded-2xl bg-white p-5 sm:p-7 shadow-[0_18px_48px_rgba(17,17,16,0.08)] text-left">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-black/[0.07]">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMode("outreach")}
            className={`card-press px-3 py-1 rounded-full text-[12px] font-semibold cursor-pointer ${
              mode === "outreach"
                ? "bg-[#111110] text-white"
                : "bg-[#f4f3ef] text-[#4a4845]"
            }`}
          >
            C-Suite Outreach
          </button>
          <button
            type="button"
            onClick={() => setMode("walksheet")}
            className={`card-press px-3 py-1 rounded-full text-[12px] font-semibold cursor-pointer ${
              mode === "walksheet"
                ? "bg-[#111110] text-white"
                : "bg-[#f4f3ef] text-[#4a4845]"
            }`}
          >
            Estimator Walk-Sheet
          </button>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="card-press inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#dcfce7] text-[#14532d] text-[11.5px] font-bold cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3" aria-hidden="true" />
              <span>Copied brief</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" aria-hidden="true" />
              <span>Copy brief</span>
            </>
          )}
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5 text-[11.5px] font-semibold">
        <span className="px-2.5 py-0.5 rounded-md bg-[#f4f3ef] text-[#111110]">Built 1956 · Steel Deck</span>
        <span className="px-2.5 py-0.5 rounded-md bg-[#f4f3ef] text-[#111110]">2005 TPO (Yr 19)</span>
        <span className="px-2.5 py-0.5 rounded-md bg-[#fbf0e9] text-[#9a3412]">May 28 · 1.75&quot; Hail</span>
      </div>

      {mode === "outreach" ? (
        <div className="mt-4 space-y-2.5 text-[13px] text-[#262523] leading-relaxed bg-[#fafaf9] rounded-xl p-4">
          <div className="text-[12px] text-[#615d59] pb-2 border-b border-black/[0.06]">
            To: <strong className="text-[#111110]">VP Asset Management · Inwood Logistics Partners</strong>
          </div>
          <p>{briefSnippet}</p>
        </div>
      ) : (
        <div className="mt-4 space-y-2 text-[12.5px] text-[#262523] bg-[#fafaf9] rounded-xl p-4">
          <div className="flex items-center justify-between font-bold text-[#111110] pb-2 border-b border-black/[0.06]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#14532d]" aria-hidden="true" />
              8600 S Central Expy · 48,200 sq ft
            </span>
            <span className="tabular-nums">$674,800 Est.</span>
          </div>
          <div className="flex items-start gap-2 pt-1">
            <CheckCircle2 className="w-4 h-4 text-[#14532d] shrink-0 mt-0.5" aria-hidden="true" />
            <span>Scan north drainage scuppers for ponding &amp; seam fatigue around Year-19 TPO laps.</span>
          </div>
          <div className="flex items-start gap-2">
            <FileText className="w-4 h-4 text-[#14532d] shrink-0 mt-0.5" aria-hidden="true" />
            <span>Attach NWS #DFW-0528 hail timestamp + 2005 roof baseline for CapEx review.</span>
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Shared Export Wrapper                                                */
/* ------------------------------------------------------------------ */
export function ProductInteractivePreview({ slug }: { slug: ProductSlug }) {
  switch (slug) {
    case "archive":
      return <ArchiveInteractiveConsole />;
    case "war-room":
      return <WarRoomInteractiveConsole />;
    case "storm-radar":
      return <StormRadarInteractiveConsole />;
    case "target-engine":
      return <TargetEngineInteractiveConsole />;
    case "field-briefs":
      return <FieldBriefsInteractiveConsole />;
    default:
      return <Layers className="w-6 h-6" />;
  }
}
