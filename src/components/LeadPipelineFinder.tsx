"use client";

import React from "react";
import {
  ArrowUpRight,
  CloudHail,
  FileText,
  ShieldAlert,
  X,
  Check,
} from "lucide-react";

const MORNING_BRIEFS = [
  {
    id: "storm-hit-list",
    label: "Same-Day Storm Alert",
    icon: CloudHail,
    title: "Post-Storm Hit List",
    headline: '18 untouched roofs (45k+ sq ft) inside last night’s 2.0" Irving hail swath.',
    rows: [
      { label: "14201 Inwood Rd · 84k sq ft", value: "0 Work Since" },
      { label: "8600 S Central Expy · 48.2k sq ft", value: "0 Work Since" },
      { label: "2200 E Airport Fwy · 32.5k sq ft", value: "0 Work Since" },
    ],
  },
  {
    id: "campus-defense",
    label: "Account Defense Ping",
    icon: ShieldAlert,
    title: "Rival & Campus Defense",
    headline: "Apex Commercial started roof work 0.3 mi from your 2021 Northgate job.",
    rows: [
      { label: "Adjacent Job Logged", value: "1400 Belt Line" },
      { label: "Same-Owner Sister Roofs", value: "3 Untouched" },
      { label: "Nearest Roof Age", value: "19-Yr TPO" },
    ],
  },
  {
    id: "walk-sheet",
    label: "Pre-Call Field Packet",
    icon: FileText,
    title: "1-Page Estimator Walk-Sheet",
    headline: "Aerial roof zones, 20-yr roof timeline, and verified owner path before you pull in.",
    rows: [
      { label: "Ownership Lineage", value: "Inwood Partners" },
      { label: "Decision-Maker", value: "VP Asset Mgmt" },
      { label: "Benchmark Scope", value: "$674,800 Est." },
    ],
  },
];

export function LeadPipelineFinder() {
  const openBriefModal = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-trial"));
    }
  };

  return (
    <section
      className="py-20 sm:py-28 bg-[#f4f3ef] border-t border-black/[0.06] text-[#111110] scroll-mt-16 sm:scroll-mt-20"
      id="pipeline-finder"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        {/* Part A: Cold Pitch vs. History-Backed Proof Contrast */}
        <div className="max-w-[740px] text-left mb-10 sm:mb-12">
          <h2 className="text-[32px] sm:text-[42px] lg:text-[48px] font-bold text-[#111110] tracking-[-0.03em] leading-[1.1] text-balance">
            Cold guessing vs. walking in with the building’s history.
          </h2>
          <p className="mt-4 max-w-[64ch] text-[16px] sm:text-[18px] text-[#4a4845] leading-[1.55] text-pretty">
            Asset managers ignore generic inspection blasts. Depoii turns decades of verified roof cycles, NWS radar history, and ownership lineage into an opening angle only an insider would know.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-16 sm:mb-20">
          {/* Left: The Cold Pitch (Quiet Flat Putty Surface) */}
          <div className="lg:col-span-5 rounded-2xl bg-[#eae8e3] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-black/[0.08]">
                <span className="text-[14px] font-bold text-[#4a4845]">
                  Without Depoii
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/80 text-[#4a4845] text-[12px] font-semibold">
                  <X className="w-3 h-3" />
                  Static Snapshot
                </span>
              </div>

              <div className="mt-5 text-[14px] text-[#4a4845] leading-relaxed bg-white/75 rounded-xl p-5">
                <div className="text-[12px] font-medium text-[#615d59] mb-2">
                  To: info@trinityinwoodllc.com
                </div>
                <p className="italic">
                  “Hi there, we’re a commercial roofing contractor in Dallas and wanted to see if your building needs a free roof inspection or quote this quarter. Let me know who handles facilities.”
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-black/[0.08] text-[13px] text-[#4a4845]">
              Built from a generic snapshot list with unknown roof history and a shell holding company. Sent to someone who cannot approve a $675k scope.
            </div>
          </div>

          {/* Right: The Depoii Proof Pitch (Crisp Elevated White Document) */}
          <div
            data-ui
            className="lg:col-span-7 rounded-2xl bg-white p-6 sm:p-8 flex flex-col justify-between shadow-[0_18px_48px_rgba(17,17,16,0.06)]"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-black/[0.07]">
                <div className="flex items-center gap-2.5">
                  <span className="text-[14px] font-bold text-[#111110]">
                    With Depoii
                  </span>
                  <span className="text-[13px] text-[#615d59]">
                    8600 S Central Expy
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#dcfce7] text-[#14532d] text-[12px] font-bold">
                  <Check className="w-3 h-3" />
                  History-Backed Brief
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 text-[12px]">
                <span className="px-2.5 py-1 rounded-md bg-[#f4f3ef] font-semibold text-[#111110]">
                  Built 1956 · 48,200 sq ft Steel Deck
                </span>
                <span className="px-2.5 py-1 rounded-md bg-[#f4f3ef] font-semibold text-[#111110]">
                  2005 45-mil TPO Re-Roof (Year 19)
                </span>
                <span className="px-2.5 py-1 rounded-md bg-[#fbf0e9] font-semibold text-[#9a3412]">
                  NWS 1.75&quot; Hail · Untouched Since
                </span>
              </div>

              <div className="mt-5 text-[14px] text-[#262523] leading-relaxed space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-black/[0.06] text-[12.5px]">
                  <span>
                    <span className="text-[#615d59]">To: </span>
                    <strong className="text-[#111110]">
                      VP of Asset Management · Inwood Logistics Partners
                    </strong>
                  </span>
                  <span className="text-[#615d59] font-medium">Direct cell &amp; email</span>
                </div>
                <p>
                  “8600 S Central Expy sits inside the May 28 1.75&quot; NWS hail swath, and building lifecycle history shows the 48,200 sq ft TPO assembly hasn’t been replaced since the 2005 tear-off (#05-88219).”
                </p>
                <p>
                  “At year 19 on the original 1956 steel deck, we already mapped the roof zones and drainage scuppers—happy to share the moisture-scan brief with your site engineer Thursday.”
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-black/[0.07] flex flex-wrap items-center justify-between gap-3">
              <span className="text-[13px] font-medium text-[#4a4845]">
                Grounded in the building’s verified structural, roof, and storm history.
              </span>
              <button
                type="button"
                onClick={openBriefModal}
                className="text-[13.5px] font-bold text-[#111110] hover:text-[#c2410c] inline-flex items-center gap-1 cursor-pointer transition-colors"
              >
                <span>See this for your corridor</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Part B: 3 Unboxed Editorial Deliverables */}
        <div className="pt-14 border-t border-black/[0.08]">
          <div className="max-w-[64ch] text-left mb-10">
            <h3 className="text-[26px] sm:text-[34px] font-bold text-[#111110] tracking-[-0.025em] leading-[1.15] text-balance">
              Delivered before your estimators turn the key.
            </h3>
            <p className="mt-3 text-[16px] text-[#4a4845] leading-[1.55] text-pretty">
              Your team shouldn’t spend mornings inside spreadsheets. Depoii pushes storm hit lists, rival campus pings, and full history walk-sheets straight to your estimating desk.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {MORNING_BRIEFS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.id} className="text-left flex flex-col">
                  <div className="flex items-center gap-2 text-[12.5px] font-semibold text-[#9a3412]">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </div>

                  <h4 className="mt-2.5 text-[19px] font-bold text-[#111110] tracking-tight">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-[14.5px] text-[#4a4845] leading-[1.5]">
                    {item.headline}
                  </p>

                  <div
                    data-ui
                    className="mt-5 rounded-xl bg-white p-1 divide-y divide-black/[0.06]"
                  >
                    {item.rows.map((row) => (
                      <div
                        key={row.label}
                        className="px-3.5 py-2.5 flex items-center justify-between gap-2 text-[12.5px]"
                      >
                        <span title={row.label} className="text-[#4a4845] truncate">
                          {row.label}
                        </span>
                        <span className="font-bold text-[#111110] shrink-0 tabular-nums">
                          {row.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
