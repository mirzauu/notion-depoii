"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, RotateCcw } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useInView,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";

/** Matches --ease-out in globals.css */
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

interface StackedSlabProps {
  index: number;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
  topOffsetPx: number;
  bgClass: string;
  children: React.ReactNode;
}

function StackedSlab({
  index,
  progress,
  range,
  targetScale,
  topOffsetPx,
  bgClass,
  children,
}: StackedSlabProps) {
  const prefersReducedMotion = useReducedMotion();
  const isRecessing = targetScale < 1;
  const scale = useTransform(progress, range, [1, targetScale]);
  const dimOpacity = useTransform(progress, range, [0, 0.05]);

  return (
    <div
      className="lg:sticky lg:mb-14 last:lg:mb-0"
      style={{
        top: `${topOffsetPx}px`,
        zIndex: index + 1,
      }}
    >
      <motion.div
        style={{
          scale: prefersReducedMotion || !isRecessing ? 1 : scale,
          transformOrigin: "top center",
        }}
        className={`relative rounded-[28px] ${bgClass} p-6 sm:p-10 lg:p-12 shadow-[0_-10px_32px_rgba(17,17,16,0.06),0_18px_42px_rgba(17,17,16,0.05)] ring-1 ring-black/[0.06] overflow-hidden ${
          isRecessing ? "will-change-transform" : ""
        }`}
      >
        {!prefersReducedMotion && isRecessing && (
          <motion.div
            aria-hidden="true"
            style={{ opacity: dimOpacity }}
            className="pointer-events-none absolute inset-0 bg-[#111110] z-20"
          />
        )}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {children}
        </div>
      </motion.div>
    </div>
  );
}

/* Visual 1: Interactive Chronological Roof Timeline */
const TIMELINE_NODES = [
  {
    year: "1956",
    label: "Steel Deck",
    summary: "Baseline: 48,200 sq ft clear-span steel deck built",
    tone: "bg-[#edf4fb] text-[#1e3a8a]",
  },
  {
    year: "2005",
    label: "45-mil TPO",
    summary: "Prior cycle: Single-ply TPO tear-off logged (Year 19)",
    tone: "bg-[#edf4fb] text-[#1e3a8a]",
  },
  {
    year: "May 28",
    label: '1.75" Hail',
    summary: 'Weather hit: NWS 1.75" hail polygon over building',
    tone: "bg-[#fbf0e9] text-[#9a3412]",
  },
  {
    year: "Now",
    label: "0 Work Since",
    summary: "Inwood Logistics Partners · Ready to scope",
    tone: "bg-[#dcfce7] text-[#14532d]",
  },
];

function LifecyclePulseVisual() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(containerRef, { amount: 0.45 });
  const [activeIndex, setActiveIndex] = useState(3);
  const [paused, setPaused] = useState(false);

  const progressRatio = activeIndex / (TIMELINE_NODES.length - 1);
  const activeNode = TIMELINE_NODES[activeIndex];

  return (
    <div
      ref={containerRef}
      data-ui
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="rounded-2xl bg-white p-6 sm:p-8 shadow-[0_14px_38px_rgba(15,23,42,0.06)] text-left"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-black/[0.06]">
        <span className="text-[13.5px] font-bold text-[#111110] tabular-nums">
          8600 S Central Expy · 48,200 sq ft
        </span>
        <span className="text-[12px] font-semibold text-[#1d4ed8] shrink-0 whitespace-nowrap">
          68-yr history
        </span>
      </div>

      {/* Horizontal Node Track */}
      <div className="relative mt-6 sm:mt-8 mb-5 sm:mb-6 px-1 sm:px-2">
        <div className="hidden sm:block h-[2px] w-full bg-[#e2e8f0] rounded-full overflow-hidden">
          <div
            className="h-full w-full bg-[#1d4ed8] rounded-full origin-left"
            style={{
              transform: `scaleX(${progressRatio})`,
              transition: prefersReducedMotion
                ? "none"
                : "transform 280ms var(--ease-out)",
            }}
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 sm:-mt-3.5">
          {TIMELINE_NODES.map((node, idx) => {
            const isActive = idx === activeIndex;
            const isVisited = idx <= activeIndex;
            return (
              <button
                key={node.year}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-pressed={isActive}
                className="card-press flex flex-col items-start text-left rounded-lg p-1 -m-1 cursor-pointer focus-visible:ring-2 focus-visible:ring-[#1d4ed8]"
              >
                <span
                  className={`w-6 h-6 rounded-full bg-white border-2 flex items-center justify-center shadow-sm transition-[border-color,transform] duration-200 ${
                    isVisited ? "border-[#1d4ed8]" : "border-[#cbd5e1]"
                  } ${isActive ? "scale-105" : "scale-100"}`}
                >
                  <span
                    className={`w-2 h-2 rounded-full transition-[background-color,transform] duration-200 ${
                      isActive
                        ? "bg-[#1d4ed8] scale-110"
                        : isVisited
                        ? "bg-[#1d4ed8]/60 scale-100"
                        : "bg-[#cbd5e1] scale-90"
                    }`}
                  />
                </span>
                <span
                  className={`mt-2.5 text-[15px] font-bold tabular-nums transition-colors duration-200 ${
                    isActive ? "text-[#111110]" : "text-[#4a4845]"
                  }`}
                >
                  {node.year}
                </span>
                <span
                  className={`mt-1 px-2.5 py-0.5 rounded-full text-[11.5px] font-semibold transition-opacity duration-200 ${
                    node.tone
                  } ${isActive ? "opacity-100 ring-1 ring-black/10" : "opacity-80"}`}
                >
                  {node.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="pt-4 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 text-[12.5px] text-[#615d59] min-h-[38px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={activeNode.year}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, transform: "translateY(3px)" }
            }
            animate={{ opacity: 1, transform: "translateY(0px)" }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, transform: "translateY(-3px)" }
            }
            transition={{ duration: 0.2, ease: EASE_OUT }}
          >
            {activeNode.summary}
          </motion.span>
        </AnimatePresence>
        <span className="font-bold text-[#111110] shrink-0 whitespace-nowrap">
          Step {activeIndex + 1} / {TIMELINE_NODES.length}
        </span>
      </div>
    </div>
  );
}

/* Visual 2: Campus Defense Radar (Origin-Anchored) */
const SISTER_BUILDINGS = ["Bldg B · 19-yr TPO", "Bldg C · 19-yr TPO"] as const;

function CampusRadarVisual() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(containerRef, { amount: 0.35 });
  const [protectedIdx, setProtectedIdx] = useState<number>(0);

  return (
    <div
      ref={containerRef}
      data-ui
      className="rounded-2xl bg-white p-6 sm:p-8 shadow-[0_14px_38px_rgba(67,20,7,0.06)] text-left"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-black/[0.06]">
        <span className="text-[13.5px] font-bold text-[#111110]">
          Northgate Industrial Campus · 0.5 mi radius
        </span>
        <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#c2410c] shrink-0 whitespace-nowrap">
          <span className="w-2 h-2 rounded-full bg-[#c2410c] shrink-0" />
          Rival detected
        </span>
      </div>

      {/* Geometric Campus Map */}
      <div className="relative min-h-[220px] mt-4 rounded-xl bg-[#fafaf9] overflow-hidden flex items-center justify-center p-4 sm:p-5">
        {/* Building Footprints (Origin-based staggered lock-on; never dimmed) */}
        <div className="relative z-10 w-full max-w-[460px] flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          {/* Your Past Job */}
          <motion.div
            initial={false}
            animate={
              inView && !prefersReducedMotion
                ? { transform: "scale(1) translateY(0px)" }
                : { transform: "scale(0.985) translateY(0px)" }
            }
            transition={{ duration: 0.24, ease: EASE_OUT }}
            className="w-full sm:w-auto px-3.5 py-2.5 rounded-xl bg-[#111110] text-white shadow-sm text-center sm:text-left"
          >
            <div className="text-[11px] text-neutral-300">2021</div>
            <div className="text-[12.5px] font-bold whitespace-nowrap">Your Past Job</div>
          </motion.div>

          {/* Adjacent Unworked Sister Roofs */}
          <div className="w-full sm:w-auto grid grid-cols-1 min-[390px]:grid-cols-2 sm:flex sm:flex-col gap-2">
            {SISTER_BUILDINGS.map((label, idx) => {
              const isSelected = protectedIdx === idx;
              return (
                <motion.button
                  key={label}
                  type="button"
                  onClick={() => setProtectedIdx(idx)}
                  initial={false}
                  animate={
                    inView && !prefersReducedMotion
                      ? { transform: "scale(1) translateY(0px)" }
                      : { transform: "scale(0.985) translateY(0px)" }
                  }
                  transition={{
                    duration: 0.24,
                    delay: prefersReducedMotion ? 0 : 0.04 + idx * 0.04,
                    ease: EASE_OUT,
                  }}
                  className={`card-press px-3 py-1.5 rounded-lg border text-[12px] font-semibold text-center cursor-pointer ${
                    isSelected
                      ? "bg-[#fff7f2] border-[#c2410c]/45 text-[#9a3412]"
                      : "bg-white border-black/[0.09] text-[#111110]"
                  }`}
                >
                  {label}
                </motion.button>
              );
            })}
          </div>

          {/* Rival Active — radar rings anchored directly at rival origin */}
          <motion.div
            initial={false}
            animate={
              inView && !prefersReducedMotion
                ? { transform: "scale(1) translateY(0px)" }
                : { transform: "scale(0.985) translateY(0px)" }
            }
            transition={{
              duration: 0.26,
              delay: prefersReducedMotion ? 0 : 0.11,
              ease: EASE_OUT,
            }}
            className="relative w-full sm:w-auto"
          >
            {!prefersReducedMotion && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <span className="w-20 h-20 rounded-full border border-[#c2410c]/40 rival-radar-ring" />
                <span className="absolute w-20 h-20 rounded-full border border-[#c2410c]/30 rival-radar-ring-delayed" />
              </div>
            )}

            <div className="relative z-10 w-full sm:w-auto px-3.5 py-2.5 rounded-xl bg-[#fbf0e9] border border-[#c2410c]/40 text-[#9a3412] shadow-sm text-center sm:text-left">
              <div className="text-[11px] font-semibold">0.3 mi away</div>
              <div className="text-[12.5px] font-bold whitespace-nowrap">Rival Active</div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 text-[12.5px] text-[#615d59]">
        <span>
          Defending {SISTER_BUILDINGS[protectedIdx].split(" · ")[0]} near rival job
        </span>
        <span className="font-bold text-[#9a3412] shrink-0 whitespace-nowrap">
          Protect 2 sister roofs
        </span>
      </div>
    </div>
  );
}

/* Visual 3: Story-Driven Storm Sieve Funnel */
const FUNNEL_GATES = [
  { label: "70,412 DFW roofs", widthClass: "w-full", active: false, delay: 0 },
  {
    label: '418 inside 1.75"+ hail swath',
    widthClass: "w-[90%] sm:w-[76%]",
    active: false,
    delay: 0.065,
  },
  {
    label: "89 in crew sweet spot",
    widthClass: "w-[80%] sm:w-[58%]",
    active: false,
    delay: 0.125,
  },
  {
    label: "19 with 0 post-storm work",
    widthClass: "w-[72%] sm:w-[44%]",
    active: true,
    delay: 0.175,
  },
];

function StormSieveVisual() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.4 });
  const [cascadeKey, setCascadeKey] = useState(0);

  useEffect(() => {
    if (inView && !prefersReducedMotion) {
      setCascadeKey((k) => (k === 0 ? 1 : k));
    }
  }, [inView, prefersReducedMotion]);

  const shouldAnimateEntrance = cascadeKey > 0 && !prefersReducedMotion;

  return (
    <div
      ref={containerRef}
      data-ui
      className="rounded-2xl bg-white p-6 sm:p-8 shadow-[0_14px_38px_rgba(26,46,5,0.06)] text-left"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-black/[0.06]">
        <span className="text-[13.5px] font-bold text-[#111110]">
          May 28 Storm Filter
        </span>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setCascadeKey((c) => c + 1)}
            aria-label="Replay storm filter cascade"
            className="card-press inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11.5px] font-medium text-[#615d59] hover:text-[#111110] border border-black/[0.08] cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" aria-hidden="true" />
            <span>Replay</span>
          </button>
          <span className="px-2.5 py-0.5 rounded-full bg-[#f1f5e8] text-[#3f6212] text-[12px] font-bold tabular-nums shrink-0 whitespace-nowrap">
            19 targets
          </span>
        </div>
      </div>

      <div key={cascadeKey} className="mt-5 space-y-3 flex flex-col items-center">
        {FUNNEL_GATES.map((gate) => (
          <motion.div
            key={gate.label}
            initial={
              shouldAnimateEntrance
                ? { opacity: 0.25, transform: "translateY(-4px) scale(0.95)" }
                : false
            }
            animate={{ opacity: 1, transform: "translateY(0px) scale(1)" }}
            transition={{
              duration: 0.26,
              delay: shouldAnimateEntrance ? gate.delay : 0,
              ease: EASE_OUT,
            }}
            className={`${gate.widthClass} py-2 px-3 rounded-full text-center text-[11.5px] sm:text-[12px] font-semibold tabular-nums ${
              gate.active
                ? "bg-[#111110] text-white"
                : "bg-[#f4f3ef] text-[#4a4845]"
            }`}
          >
            {gate.label}
          </motion.div>
        ))}
      </div>

      <motion.div
        key={`result-${cascadeKey}`}
        initial={
          shouldAnimateEntrance
            ? { opacity: 0.25, transform: "translateY(4px) scale(0.96)" }
            : false
        }
        animate={{ opacity: 1, transform: "translateY(0px) scale(1)" }}
        transition={{
          duration: 0.26,
          delay: shouldAnimateEntrance ? 0.23 : 0,
          ease: EASE_OUT,
        }}
        className="mt-6 rounded-xl bg-[#f1f5e8] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-[12.5px]"
      >
        <span className="inline-flex items-center gap-2 font-bold text-[#111110] min-w-0">
          <span className="w-4 h-4 rounded-full bg-[#dcfce7] text-[#14532d] inline-flex items-center justify-center shrink-0">
            <Check className="w-2.5 h-2.5" />
          </span>
          <span>14201 Inwood Rd · 84k sq ft</span>
        </span>
        <span className="font-bold text-[#3f6212] tabular-nums shrink-0 whitespace-nowrap">
          Fit 96
        </span>
      </motion.div>
    </div>
  );
}

export function AIEngineSection() {
  const stackContainerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: stackContainerRef,
    offset: ["start start", "end end"],
  });

  const openModal = (eventName: "open-trial" | "open-demo") => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent(eventName));
    }
  };

  return (
    <section
      className="py-20 sm:py-28 bg-white text-[#111110] scroll-mt-16 sm:scroll-mt-20"
      id="ai-engine"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="max-w-[740px] text-left mb-12 sm:mb-16">
          <h2 className="text-[32px] sm:text-[42px] lg:text-[48px] font-bold text-[#111110] tracking-[-0.03em] leading-[1.1]">
            Built for how roofing crews{" "}
            <span className="relative inline-block">
              actually hunt.
              <svg
                className="absolute -bottom-1.5 sm:-bottom-2 left-0 w-full h-3 text-[#FF9C6D] pointer-events-none overflow-visible"
                viewBox="0 0 160 16"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M 4 12 C 40 4, 115 5, 156 8 C 130 14, 45 13, 12 14"
                  stroke="currentColor"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </h2>
          <p className="mt-5 text-[16px] sm:text-[18px] text-[#4a4845] leading-[1.55]">
            Use verified building timelines to reach decision-makers at the exact moment a roof needs attention.
          </p>
        </div>

        {/* Minimal Sticky Stacking Card Track */}
        <div
          ref={stackContainerRef}
          className="relative space-y-6 lg:space-y-0 lg:pb-8"
        >
          {/* SLAB 1 */}
          <StackedSlab
            index={0}
            progress={scrollYProgress}
            range={[0, 0.7]}
            targetScale={0.94}
            topOffsetPx={92}
            bgClass="bg-[#edf4fb]"
          >
            <div className="lg:col-span-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-10 text-left">
              <div className="max-w-2xl">
                <span className="inline-block px-3 py-1 rounded-full bg-[#1d4ed8] text-white text-[12px] font-semibold tracking-tight">
                  Pre-Bid Pipeline
                </span>

                <h3 className="mt-5 text-[28px] sm:text-[36px] font-bold text-[#111110] tracking-[-0.025em] leading-[1.1]">
                  Catch roofs before they go to bid.
                </h3>
                <p className="mt-4 text-[16px] text-[#334155] leading-[1.55]">
                  Spot buildings entering their replacement window months before an RFP hits the street, so your team sets the spec first.
                </p>
              </div>

              <div className="shrink-0">
                <button
                  type="button"
                  onClick={() => openModal("open-trial")}
                  className="h-11 px-6 rounded-full bg-[#111110] hover:bg-[#2b2a28] text-white text-[14.5px] font-semibold transition-colors cursor-pointer inline-flex items-center gap-2"
                >
                  <span>Find pre-bid roofs</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </StackedSlab>

          {/* SLAB 2 */}
          <StackedSlab
            index={1}
            progress={scrollYProgress}
            range={[0.35, 0.9]}
            targetScale={0.97}
            topOffsetPx={114}
            bgClass="bg-[#fbf0e9]"
          >
            <div className="lg:col-span-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-10 text-left">
              <div className="max-w-2xl">
                <span className="inline-block px-3 py-1 rounded-full bg-[#c2410c] text-white text-[12px] font-semibold tracking-tight">
                  Storm Response
                </span>

                <h3 className="mt-5 text-[28px] sm:text-[36px] font-bold text-[#111110] tracking-[-0.025em] leading-[1.1]">
                  Target hail-hit roofs with zero post-storm work.
                </h3>
                <p className="mt-4 text-[16px] text-[#4a3529] leading-[1.55]">
                  Match NWS hail swaths against recent permit history to isolate damaged properties where no contractor has pulled a permit yet.
                </p>
              </div>

              <div className="shrink-0">
                <button
                  type="button"
                  onClick={() => openModal("open-demo")}
                  className="h-11 px-6 rounded-full bg-[#111110] hover:bg-[#2b2a28] text-white text-[14.5px] font-semibold transition-colors cursor-pointer inline-flex items-center gap-2"
                >
                  <span>See storm targets</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </StackedSlab>

          {/* SLAB 3 */}
          <StackedSlab
            index={2}
            progress={scrollYProgress}
            range={[0.7, 1]}
            targetScale={1}
            topOffsetPx={136}
            bgClass="bg-[#f1f5e8]"
          >
            <div className="lg:col-span-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-10 text-left">
              <div className="max-w-2xl">
                <span className="inline-block px-3 py-1 rounded-full bg-[#3f6212] text-white text-[12px] font-semibold tracking-tight">
                  Replacement Timing
                </span>

                <h3 className="mt-5 text-[28px] sm:text-[36px] font-bold text-[#111110] tracking-[-0.025em] leading-[1.1]">
                  Filter for aging membranes and expired warranties.
                </h3>
                <p className="mt-4 text-[16px] text-[#364129] leading-[1.55]">
                  Zero in on 15–25+ year TPO, EPDM, or BUR roofs matching your crew’s ideal square footage—skipping recent re-roofs completely.
                </p>
              </div>

              <div className="shrink-0">
                <button
                  type="button"
                  onClick={() => openModal("open-trial")}
                  className="h-11 px-6 rounded-full bg-[#111110] hover:bg-[#2b2a28] text-white text-[14.5px] font-semibold transition-colors cursor-pointer inline-flex items-center gap-2"
                >
                  <span>Filter aged roofs</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </StackedSlab>
        </div>
      </div>
    </section>
  );
}
