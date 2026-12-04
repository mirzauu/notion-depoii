"use client";

import React, { useState } from "react";
import { ArrowDown, ArrowRight, Check, ChevronDown, Minus } from "lucide-react";
import { FAQS } from "@/lib/seo";

type CompareCategory =
  | "all"
  | "property"
  | "war-room"
  | "briefs"
  | "governance";

interface PlanDefinition {
  id: string;
  name: string;
  badge: string;
  description: string;
  monthlyPrice: number | null;
  annualPrice: number | null;
  annualBilled: number | null;
  creditsLine: string;
  seatsLine: string;
  popular: boolean;
  features: string[];
  ctaText: string;
  ctaType: "trial" | "demo";
}

const PLANS: PlanDefinition[] = [
  {
    id: "growth",
    name: "Growth",
    badge: "Small Roofing Team",
    description:
      "For commercial crews pursuing aging roofs and post-storm scopes across DFW.",
    monthlyPrice: 869,
    annualPrice: 599,
    annualBilled: 7188,
    creditsLine: "1,000 shared credits / mo",
    seatsLine: "3 estimator & sales seats",
    popular: false,
    features: [
      "70,400+ complete DFW property histories",
      "20-year roof installation & system timelines",
      "Real-time NWS hail swath & untouched roof filter",
      "Sweet-spot sq ft & roof age scoring",
      "27-day property claim lock",
    ],
    ctaText: "Start Growth Plan",
    ctaType: "trial",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    badge: "Most Popular",
    description:
      "Full Competitor War Room, campus defense alerts, and exclusive corridor protection.",
    monthlyPrice: 1885,
    annualPrice: 1299,
    annualBilled: 15588,
    creditsLine: "2,500 shared credits / mo",
    seatsLine: "10 seats · 1 Exclusive Territory Lock",
    popular: true,
    features: [
      "Everything in Growth, plus:",
      "Competitor War Room & 30-day rival work share",
      "Campus defense alerts near past jobs",
      "1-click inspection briefs & C-suite outreach angles",
      "1 Exclusive DFW Territory Lock",
    ],
    ctaText: "Reserve Enterprise Territory",
    ctaType: "demo",
  },
  {
    id: "enterprise-plus",
    name: "Enterprise Plus",
    badge: "Multi-Territory",
    description:
      "Custom multi-corridor coverage and dedicated intelligence for regional & national teams.",
    monthlyPrice: null,
    annualPrice: null,
    annualBilled: null,
    creditsLine: "Custom shared credit pool",
    seatsLine: "Unlimited seats · Multi-Territory Locks",
    popular: false,
    features: [
      "Everything in Enterprise, plus:",
      "Custom monthly credit volume across metros",
      "Multiple Exclusive Territory Locks",
      "Unlimited estimator & sales seats",
      "Dedicated territory research & onboarding",
    ],
    ctaText: "Contact Sales",
    ctaType: "demo",
  },
];

type CellValue = boolean | string;

interface CompareGroup {
  id: Exclude<CompareCategory, "all">;
  title: string;
  rows: {
    feature: string;
    detail?: string;
    growth: CellValue;
    enterprise: CellValue;
    enterprisePlus: CellValue;
  }[];
}

const COMPARE_GROUPS: CompareGroup[] = [
  {
    id: "property",
    title: "Complete Property Histories & Storm Radar",
    rows: [
      {
        feature: "70,400+ complete DFW property histories",
        detail: "Original build specs, roof age, aerial zones & structural baselines",
        growth: true,
        enterprise: true,
        enterprisePlus: true,
      },
      {
        feature: "20-year roof replacement & system timeline",
        growth: true,
        enterprise: true,
        enterprisePlus: true,
      },
      {
        feature: "Real-time NWS hail swath alerts",
        detail: "Cross-filtered to roofs with 0 post-storm work recorded",
        growth: true,
        enterprise: true,
        enterprisePlus: true,
      },
      {
        feature: "Sweet-spot fit ranking",
        detail: "Custom sq ft, membrane type & age window",
        growth: true,
        enterprise: true,
        enterprisePlus: true,
      },
      {
        feature: "Multi-metro expansion corridors",
        growth: false,
        enterprise: "1 Metro",
        enterprisePlus: "Custom",
      },
    ],
  },
  {
    id: "war-room",
    title: "Competitor War Room & Account Defense",
    rows: [
      {
        feature: "30-day rival contractor work velocity",
        growth: false,
        enterprise: true,
        enterprisePlus: true,
      },
      {
        feature: "Submarket share gain & loss tracking",
        growth: false,
        enterprise: true,
        enterprisePlus: true,
      },
      {
        feature: "Campus defense proximity alerts",
        detail: "Alerts when rivals start work near your past jobs",
        growth: false,
        enterprise: true,
        enterprisePlus: true,
      },
      {
        feature: "Same-owner sister asset detection",
        growth: false,
        enterprise: true,
        enterprisePlus: true,
      },
    ],
  },
  {
    id: "briefs",
    title: "Estimator Briefs & Owner Lineage",
    rows: [
      {
        feature: "Holding LLC to operating owner lineage",
        growth: true,
        enterprise: true,
        enterprisePlus: true,
      },
      {
        feature: "Enriched decision-maker direct contacts",
        growth: "Pooled credits",
        enterprise: "Pooled credits",
        enterprisePlus: "Custom pool",
      },
      {
        feature: "1-click field inspection walk-sheets",
        growth: true,
        enterprise: true,
        enterprisePlus: true,
      },
      {
        feature: "History-backed C-suite outreach angles",
        detail: "Grounded in NWS radar, deck specs & roof timelines",
        growth: "Standard",
        enterprise: "Full suite",
        enterprisePlus: "Full suite",
      },
    ],
  },
  {
    id: "governance",
    title: "Credits, Seats & Territory Protection",
    rows: [
      {
        feature: "Monthly shared team credits",
        growth: "1,000 / mo",
        enterprise: "2,500 / mo",
        enterprisePlus: "Custom",
      },
      {
        feature: "Estimator & sales seats included",
        growth: "3 seats",
        enterprise: "10 seats",
        enterprisePlus: "Unlimited",
      },
      {
        feature: "Active pursuit property claim lock",
        growth: "27 days",
        enterprise: "27 days",
        enterprisePlus: "Custom",
      },
      {
        feature: "Exclusive Territory Lock",
        detail: "Capped at 2 contractors per territory overall",
        growth: false,
        enterprise: "1 Corridor",
        enterprisePlus: "Multiple",
      },
      {
        feature: "24-hour custom territory brief onboarding",
        growth: true,
        enterprise: true,
        enterprisePlus: true,
      },
    ],
  },
];

const CATEGORY_FILTERS: { id: CompareCategory; label: string }[] = [
  { id: "all", label: "All Capabilities" },
  { id: "property", label: "Property & Storm" },
  { id: "war-room", label: "War Room & Defense" },
  { id: "briefs", label: "Briefs & Contacts" },
  { id: "governance", label: "Credits & Territory" },
];

function renderMatrixCell(value: CellValue, highlighted = false) {
  if (value === true) {
    return (
      <span
        className={`inline-flex items-center justify-center w-6 h-6 rounded-full ${
          highlighted ? "bg-[#fff5ed] text-[#9a3412]" : "bg-[#dcfce7] text-[#14532d]"
        }`}
        aria-label="Included"
      >
        <Check className="w-3.5 h-3.5" />
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="inline-flex items-center justify-center text-[#9e9a92]" aria-label="Not included">
        <Minus className="w-4 h-4" />
      </span>
    );
  }
  return (
    <span
      className={`text-[13px] font-semibold tabular-nums ${
        highlighted ? "text-[#9a3412]" : "text-[#111110]"
      }`}
    >
      {value}
    </span>
  );
}

export function PricingSection() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("annual");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState<CompareCategory>("all");

  const handleCta = (type: "trial" | "demo") => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent(type === "demo" ? "open-demo" : "open-trial"));
    }
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  const visibleGroups =
    activeCategory === "all"
      ? COMPARE_GROUPS
      : COMPARE_GROUPS.filter((group) => group.id === activeCategory);

  return (
    <div className="bg-white text-[#111110]">
      {/* Band 1: Apollo-Style Pricing Hero, Toggle & 3 Tier Cards on Warm Sand */}
      <section className="pt-14 pb-20 sm:pt-20 sm:pb-24 bg-[#f4f3ef] border-b border-black/[0.07]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="max-w-[820px] mx-auto text-center">
            <h1 className="text-[36px] sm:text-[50px] lg:text-[56px] font-bold text-[#111110] tracking-[-0.035em] leading-[1.08]">
              Everything your estimating team needs to{" "}
              <span className="relative inline-block">
                win roofs early.
                <svg
                  className="absolute -bottom-1.5 sm:-bottom-2 left-0 w-full h-3 text-[#FF9C6D] pointer-events-none overflow-visible"
                  viewBox="0 0 240 16"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M 4 12 C 60 4, 180 5, 236 8 C 190 14, 75 13, 20 14"
                    stroke="currentColor"
                    strokeWidth="3.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-5 text-[16px] sm:text-[18px] text-[#4a4845] leading-[1.55] max-w-[620px] mx-auto">
              Pick the plan sized for your crew. One 50,000 sq ft commercial replacement pays for Depoii for years.
            </p>

            {/* Billing Cycle Switcher */}
            <div className="mt-8 inline-flex items-center p-1.5 rounded-full bg-[#eae8e3]">
              <button
                type="button"
                onClick={() => setBillingCycle("monthly")}
                className={`px-5 py-2 rounded-full text-[14px] font-semibold transition-colors cursor-pointer ${
                  billingCycle === "monthly"
                    ? "bg-[#111110] text-white"
                    : "text-[#4a4845] hover:text-[#111110]"
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle("annual")}
                className={`flex items-center gap-2 px-5 py-2 rounded-full text-[14px] font-semibold transition-colors cursor-pointer ${
                  billingCycle === "annual"
                    ? "bg-[#111110] text-white"
                    : "text-[#4a4845] hover:text-[#111110]"
                }`}
              >
                <span>Annual</span>
                <span className="px-2.5 py-0.5 rounded-full text-[12px] font-bold bg-[#dcfce7] text-[#14532d]">
                  Save 31%
                </span>
              </button>
            </div>
          </div>

          {/* 3-Column Tier Grid */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {PLANS.map((plan) => {
              const price = billingCycle === "annual" ? plan.annualPrice : plan.monthlyPrice;
              const isHighlighted = plan.popular;

              return (
                <div
                  key={plan.id}
                  className={`w-full rounded-2xl p-7 sm:p-8 flex flex-col justify-between ${
                    isHighlighted
                      ? "bg-[#111110] text-white shadow-[0_22px_56px_rgba(17,17,16,0.16)]"
                      : "bg-white border border-black/[0.08] text-[#111110]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h2 className="text-[22px] sm:text-[24px] font-bold tracking-tight">
                        {plan.name}
                      </h2>
                      <span
                        className={`px-3 py-1 rounded-full text-[12.5px] font-semibold whitespace-nowrap ${
                          isHighlighted
                            ? "bg-[#FF9C6D] text-[#111110]"
                            : "bg-[#f4f3ef] text-[#3a3835]"
                        }`}
                      >
                        {plan.badge}
                      </span>
                    </div>

                    <p
                      className={`mt-3 text-[15px] leading-relaxed min-h-[48px] ${
                        isHighlighted ? "text-neutral-300" : "text-[#4a4845]"
                      }`}
                    >
                      {plan.description}
                    </p>

                    <div className="mt-6 min-h-[84px]">
                      {price !== null ? (
                        <>
                          <div className="flex items-baseline gap-2">
                            <span className="text-[44px] sm:text-[48px] font-bold tracking-tight leading-none tabular-nums">
                              ${price.toLocaleString()}
                            </span>
                            <span
                              className={`text-[15px] font-medium ${
                                isHighlighted ? "text-neutral-300" : "text-[#4a4845]"
                              }`}
                            >
                              / month
                            </span>
                          </div>
                          <p
                            className={`text-[13.5px] mt-2 ${
                              isHighlighted ? "text-neutral-300" : "text-[#615d59]"
                            }`}
                          >
                            {billingCycle === "annual" && plan.annualBilled !== null
                              ? `Billed annually ($${plan.annualBilled.toLocaleString()}/yr)`
                              : "Billed monthly, cancel anytime"}
                          </p>
                        </>
                      ) : (
                        <>
                          <div className="text-[40px] sm:text-[44px] font-bold tracking-tight leading-none">
                            Custom
                          </div>
                          <p className="text-[13.5px] text-[#615d59] mt-2">
                            Tailored annual territory &amp; credit agreements
                          </p>
                        </>
                      )}
                    </div>

                    <div
                      className={`mt-5 rounded-xl px-4 py-3 text-[13px] ${
                        isHighlighted
                          ? "bg-white/10 text-white"
                          : "bg-[#fafaf9] border border-black/[0.07] text-[#111110]"
                      }`}
                    >
                      <div className="font-bold tabular-nums">{plan.creditsLine}</div>
                      <div
                        className={`text-[12px] mt-0.5 ${
                          isHighlighted ? "text-neutral-300" : "text-[#615d59]"
                        }`}
                      >
                        {plan.seatsLine}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCta(plan.ctaType)}
                      className={`mt-6 w-full min-h-[48px] py-3 px-6 rounded-full font-semibold text-[15.5px] flex items-center justify-center gap-2 transition-colors duration-150 active:scale-[0.98] cursor-pointer ${
                        isHighlighted
                          ? "bg-[#c2410c] hover:bg-[#9a3412] text-white"
                          : "bg-[#111110] hover:bg-[#2b2a28] text-white"
                      }`}
                    >
                      <span>{plan.ctaText}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <ul className="mt-7 pt-6 border-t border-black/[0.08] space-y-3">
                      {plan.features.map((feature, idx) => (
                        <li
                          key={idx}
                          className={`flex items-start gap-2.5 text-[14.5px] leading-snug ${
                            isHighlighted ? "text-neutral-100" : "text-[#262523]"
                          }`}
                        >
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isHighlighted ? "text-[#FF9C6D]" : "text-[#16a34a]"
                            }`}
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <a
              href="#compare"
              className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#111110] hover:text-[#c2410c] transition-colors"
            >
              <span>Compare all plan capabilities</span>
              <ArrowDown className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Band 2: How Credits & Territory Locks Work */}
      <section className="py-14 sm:py-16 bg-white border-b border-black/[0.07]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-black/[0.08]">
            <div className="py-5 md:py-0 md:pr-8 text-left">
              <h2 className="text-[17px] font-bold text-[#111110]">
                Shared team credit pool
              </h2>
              <p className="mt-2 text-[14.5px] text-[#4a4845] leading-[1.55]">
                Every seat draws from one pooled monthly credit balance—never trapped per rep. Unlock full property histories, contact paths, and briefs only on buildings your team wants to chase.
              </p>
            </div>

            <div className="py-5 md:py-0 md:px-8 text-left">
              <h2 className="text-[17px] font-bold text-[#111110]">
                27-day active pursuit claim lock
              </h2>
              <p className="mt-2 text-[14.5px] text-[#4a4845] leading-[1.55]">
                When your estimator unlocks a commercial building on Growth or Enterprise, Depoii puts a 27-day claim lock on that asset so your active inspection isn’t duplicated.
              </p>
            </div>

            <div className="py-5 md:py-0 md:pl-8 text-left">
              <h2 className="text-[17px] font-bold text-[#111110]">
                Territory exclusivity (max 2 per market)
              </h2>
              <p className="mt-2 text-[14.5px] text-[#4a4845] leading-[1.55]">
                Workspace access is capped at 2 commercial roofing contractors per DFW territory. Enterprise locks 1 dedicated corridor solely to your team.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Band 3: Full Feature Comparison Matrix */}
      <section id="compare" className="py-20 sm:py-24 bg-white scroll-mt-16">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-[620px] text-left">
              <h2 className="text-[30px] sm:text-[40px] font-bold text-[#111110] tracking-[-0.03em] leading-[1.12]">
                Compare plans side by side
              </h2>
              <p className="mt-3 text-[16px] text-[#4a4845] leading-[1.55]">
                Every tier includes complete DFW building histories, 20-year roof timelines, and NWS hail overlays.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter comparison categories"
              className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-2xl bg-[#f4f3ef] self-start lg:self-end"
            >
              {CATEGORY_FILTERS.map((cat) => {
                const isSelected = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    role="tab"
                    aria-selected={isSelected}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-3.5 py-1.5 rounded-xl text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? "bg-[#111110] text-white"
                        : "text-[#4a4845] hover:text-[#111110] hover:bg-white/70"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="overflow-x-auto border-t border-black/[0.09]">
            <table className="w-full min-w-[720px] text-left border-collapse">
              <thead>
                <tr className="border-b border-black/[0.09]">
                  <th className="py-5 pr-6 w-[40%] text-[14px] font-bold text-[#111110] align-bottom">
                    Capabilities
                  </th>
                  <th className="py-5 px-4 w-[20%] text-center align-bottom">
                    <div className="text-[16px] font-bold text-[#111110]">Growth</div>
                    <div className="text-[12.5px] font-medium text-[#615d59] mt-0.5 tabular-nums">
                      ${billingCycle === "annual" ? "599" : "869"}/mo
                    </div>
                  </th>
                  <th className="py-5 px-4 w-[20%] text-center align-bottom bg-[#fff5ed]/60 rounded-t-xl">
                    <div className="text-[16px] font-bold text-[#9a3412]">Enterprise</div>
                    <div className="text-[12.5px] font-medium text-[#9a3412] mt-0.5 tabular-nums">
                      ${billingCycle === "annual" ? "1,299" : "1,885"}/mo
                    </div>
                  </th>
                  <th className="py-5 pl-4 w-[20%] text-center align-bottom">
                    <div className="text-[16px] font-bold text-[#111110]">Enterprise Plus</div>
                    <div className="text-[12.5px] font-medium text-[#615d59] mt-0.5">
                      Custom
                    </div>
                  </th>
                </tr>
              </thead>

              <tbody>
                {visibleGroups.map((group) => (
                  <React.Fragment key={group.id}>
                    <tr className="bg-[#f4f3ef]">
                      <td
                        colSpan={4}
                        className="py-3 px-4 text-[13px] font-bold text-[#111110] tracking-tight"
                      >
                        {group.title}
                      </td>
                    </tr>
                    {group.rows.map((row) => (
                      <tr
                        key={row.feature}
                        className="border-b border-black/[0.06] hover:bg-[#fafaf9] transition-colors"
                      >
                        <td className="py-3.5 pr-6 pl-4">
                          <div className="text-[14px] font-medium text-[#111110]">
                            {row.feature}
                          </div>
                          {row.detail && (
                            <div className="text-[12.5px] text-[#615d59] mt-0.5">
                              {row.detail}
                            </div>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-center">
                          {renderMatrixCell(row.growth)}
                        </td>
                        <td className="py-3.5 px-4 text-center bg-[#fff5ed]/40">
                          {renderMatrixCell(row.enterprise, true)}
                        </td>
                        <td className="py-3.5 pl-4 text-center">
                          {renderMatrixCell(row.enterprisePlus)}
                        </td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Band 4: Pricing FAQ on Warm Sand */}
      <section className="py-20 sm:py-24 bg-[#f4f3ef] border-t border-black/[0.06]">
        <div className="max-w-[900px] mx-auto px-5 sm:px-8">
          <div className="mb-10 text-left">
            <h2 className="text-[28px] sm:text-[36px] font-bold text-[#111110] tracking-[-0.025em]">
              Frequently asked questions
            </h2>
            <p className="text-[16px] text-[#4a4845] mt-2">
              Straight answers about credits, territory locks, and how your crew gets onboarded.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-white border border-black/[0.07] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#fafaf9] transition-colors"
                  >
                    <span className="font-semibold text-[16px] text-[#111110] leading-snug">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#4a4845] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#111110]" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-6 sm:px-6 text-[15.5px] text-[#4a4845] leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-[15.5px] text-[#4a4845]">
            <span>Expanding across Texas or need custom corridor mapping? </span>
            <button
              type="button"
              onClick={() => handleCta("demo")}
              className="font-semibold text-[#111110] hover:text-[#c2410c] underline underline-offset-4 cursor-pointer transition-colors"
            >
              Talk to our territory team
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
