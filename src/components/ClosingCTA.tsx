"use client";

import React from "react";
import { ArrowRight } from "lucide-react";

export function ClosingCTA() {
  const openModal = (eventName: "open-trial" | "open-demo") => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent(eventName));
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="rounded-[28px] bg-[#111110] text-white px-6 py-12 sm:px-12 sm:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl text-left">
            <h2 className="text-[30px] sm:text-[42px] lg:text-[46px] font-bold text-white tracking-[-0.03em] leading-[1.1]">
              Claim your corridor before rivals touch the roof.
            </h2>
            <p className="mt-4 text-[16px] sm:text-[18px] text-neutral-300 leading-[1.55] max-w-xl">
              Tell us your target square footage and DFW corridors. Within 24 hours, get a 10-roof territory brief built from complete building, storm, and lifecycle history.
            </p>
            <p className="mt-4 text-[13.5px] font-medium text-[#FF9C6D]">
              Workspace access is capped at 2 commercial roofing contractors per DFW territory.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => openModal("open-trial")}
              className="min-h-12 px-5 sm:px-7 py-3 rounded-full bg-white hover:bg-neutral-100 text-[#111110] font-semibold text-[14.5px] sm:text-[15.5px] transition-colors duration-150 active:scale-[0.98] flex items-center justify-center gap-2 group cursor-pointer text-center leading-tight sm:whitespace-nowrap"
            >
              <span>Get My 10-Roof Territory Brief</span>
              <ArrowRight
                className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => openModal("open-demo")}
              className="min-h-12 px-5 sm:px-6 py-3 rounded-full border border-white/25 hover:border-white/50 hover:bg-white/5 text-white font-semibold text-[14.5px] sm:text-[15px] transition-colors cursor-pointer text-center leading-tight sm:whitespace-nowrap"
            >
              Book a Territory Walkthrough
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
