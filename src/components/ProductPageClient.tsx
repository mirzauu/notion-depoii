"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  CloudHail,
  FileCheck2,
  Layers,
  ShieldAlert,
  SlidersHorizontal,
} from "lucide-react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ClosingCTA } from "./ClosingCTA";
import { VisitorTracker } from "./VisitorTracker";
import { ProductInteractivePreview } from "./ProductInteractivePreview";
import {
  DEPOII_PRODUCTS,
  type DepoiiProduct,
} from "@/lib/products-data";

function openModal(eventName: "open-trial" | "open-demo", source: string) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(eventName, { detail: { source } }));
  }
}

function ProductIcon({
  name,
  className = "w-4 h-4",
}: {
  name: DepoiiProduct["iconName"];
  className?: string;
}) {
  switch (name) {
    case "layers":
      return <Layers className={className} aria-hidden="true" />;
    case "shield":
      return <ShieldAlert className={className} aria-hidden="true" />;
    case "cloud-hail":
      return <CloudHail className={className} aria-hidden="true" />;
    case "sliders":
      return <SlidersHorizontal className={className} aria-hidden="true" />;
    case "file-check":
      return <FileCheck2 className={className} aria-hidden="true" />;
  }
}

export function ProductPageClient({
  product,
  jsonLd,
}: {
  product: DepoiiProduct;
  jsonLd: Record<string, unknown>;
}) {
  return (
    <main id="main-content" className="min-h-[100svh] bg-white text-[#111110]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <VisitorTracker />
      <Navbar />

      {/* 1. Product Hero: Left Narrative + Right Live Interactive Product Console */}
      <section className="pt-10 pb-16 sm:pt-14 sm:pb-24 border-b border-black/[0.06]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-[13px] text-[#615d59] mb-8"
          >
            <Link href="/" prefetch={false} className="hover:text-[#111110] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-400" aria-hidden="true" />
            <span className="text-[#4a4845]">Product</span>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-400" aria-hidden="true" />
            <span className="font-semibold text-[#111110]">{product.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 text-left">
              <div
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[12.5px] font-semibold mb-5"
                style={{
                  backgroundColor: product.badgeBg,
                  color: product.badgeText,
                }}
              >
                <ProductIcon name={product.iconName} className="w-3.5 h-3.5" />
                <span>{product.name}</span>
              </div>

              <h1 className="text-[36px] sm:text-[46px] lg:text-[52px] font-bold tracking-[-0.03em] leading-[1.08] text-[#111110] text-balance">
                {product.heroTitle}
              </h1>

              <p className="mt-5 max-w-[60ch] text-[16px] sm:text-[17.5px] text-[#4a4845] leading-[1.55] text-pretty">
                {product.heroLead}
              </p>

              <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => openModal("open-trial", `product_${product.slug}_hero`)}
                  className="card-press min-h-12 px-6 py-3 rounded-full bg-[#111110] hover:bg-[#2b2a28] text-white font-semibold text-[15px] inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{product.primaryCtaLabel}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => openModal("open-demo", `product_${product.slug}_hero`)}
                  className="card-press min-h-12 px-5 py-3 rounded-full bg-[#f4f3ef] hover:bg-[#eae8e3] text-[#111110] font-semibold text-[14.5px] inline-flex items-center justify-center cursor-pointer"
                >
                  {product.secondaryCtaLabel}
                </button>
              </div>

              <div className="mt-9 pt-6 border-t border-black/[0.08] grid grid-cols-3 gap-4 divide-x divide-black/[0.08]">
                {product.heroHighlights.map((stat, idx) => (
                  <div key={stat.label} className={idx > 0 ? "pl-4" : ""}>
                    <div className="text-[18px] sm:text-[22px] font-bold text-[#111110] tabular-nums tracking-tight">
                      {stat.value}
                    </div>
                    <div className="mt-0.5 text-[12px] text-[#615d59] leading-snug">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div
                className="rounded-[28px] p-3 sm:p-5"
                style={{ backgroundColor: product.surfaceBg }}
              >
                <ProductInteractivePreview slug={product.slug} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Flat Snapshots vs. Multi-Decade History Contrast Table */}
      <section className="py-16 sm:py-24 bg-[#fafaf9] border-b border-black/[0.06]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="max-w-[700px] text-left mb-10 sm:mb-12">
            <h2 className="text-[30px] sm:text-[40px] font-bold tracking-[-0.025em] leading-[1.12] text-[#111110] text-balance">
              {product.contrastHeading}
            </h2>
            <p className="mt-3.5 max-w-[64ch] text-[16px] sm:text-[17px] text-[#4a4845] leading-[1.55] text-pretty">
              {product.contrastLead}
            </p>
          </div>

          <div className="border-t border-b border-black/[0.1]">
            <div className="hidden md:grid md:grid-cols-12 gap-6 py-3.5 border-b border-black/[0.1] text-[12.5px] font-semibold text-[#615d59]">
              <div className="md:col-span-3">Workflow dimension</div>
              <div className="md:col-span-4">Static snapshot lists</div>
              <div className="md:col-span-5 text-[#111110]">With {product.name}</div>
            </div>

            <div className="divide-y divide-black/[0.08]">
              {product.comparisonRows.map((row) => (
                <div
                  key={row.dimension}
                  className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start text-[15px]"
                >
                  <div className="md:col-span-3 font-bold text-[#111110]">
                    {row.dimension}
                  </div>
                  <div className="md:col-span-4 text-[#615d59]">
                    <span className="md:hidden font-semibold text-[#4a4845] block text-[12px] mb-0.5">
                      Static snapshot lists
                    </span>
                    {row.genericTools}
                  </div>
                  <div className="md:col-span-5 font-medium text-[#111110] flex items-start gap-2">
                    <Check
                      className="w-4 h-4 shrink-0 mt-1"
                      style={{ color: product.accentColor }}
                      aria-hidden="true"
                    />
                    <span>{row.withDepoii}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Architectural Deep-Dives (No Same-Size SaaS Cards — Unboxed Editorial Rows) */}
      <section className="py-16 sm:py-24 bg-white border-b border-black/[0.06]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="max-w-[700px] text-left mb-12">
            <h2 className="text-[30px] sm:text-[40px] font-bold tracking-[-0.025em] leading-[1.12] text-[#111110] text-balance">
              {product.architectureHeading}
            </h2>
            <p className="mt-3.5 max-w-[64ch] text-[16px] sm:text-[17px] text-[#4a4845] leading-[1.55] text-pretty">
              {product.architectureLead}
            </p>
          </div>

          <div className="divide-y divide-black/[0.08] border-t border-black/[0.08]">
            {product.deepDives.map((dive) => (
              <div
                key={dive.title}
                className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-8 text-left">
                  <h3 className="text-[22px] sm:text-[26px] font-bold tracking-[-0.02em] text-[#111110]">
                    {dive.title}
                  </h3>
                  <p className="mt-3 max-w-[62ch] text-[15.5px] sm:text-[16.5px] text-[#4a4845] leading-[1.55] text-pretty">
                    {dive.description}
                  </p>
                  <ul className="mt-5 space-y-2 text-[14.5px] text-[#262523]">
                    {dive.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <Check
                          className="w-4 h-4 shrink-0 mt-0.5"
                          style={{ color: product.accentColor }}
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-4">
                  <div
                    className="rounded-2xl p-6 sm:p-7 text-left"
                    style={{ backgroundColor: product.surfaceBg }}
                  >
                    <div
                      className="text-[32px] sm:text-[38px] font-bold tracking-[-0.03em] tabular-nums"
                      style={{ color: product.surfaceTintText }}
                    >
                      {dive.metricValue}
                    </div>
                    <div className="mt-2 text-[14px] font-medium text-[#262523] leading-snug">
                      {dive.metricLabel}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Connected 5-Product Stack Switcher */}
      <section className="py-16 sm:py-20 bg-[#f4f3ef]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="text-left">
              <h2 className="text-[26px] sm:text-[32px] font-bold tracking-[-0.025em] text-[#111110]">
                One territory workflow across five modules.
              </h2>
              <p className="mt-2 text-[15px] text-[#4a4845] max-w-[62ch]">
                Every Depoii product shares the same 70,400+ multi-decade building history archive.
              </p>
            </div>
            <Link
              href="/pricing"
              prefetch={false}
              className="text-[14px] font-semibold text-[#111110] hover:text-[#c2410c] inline-flex items-center gap-1 shrink-0 transition-colors"
            >
              <span>Compare workspace plans</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {DEPOII_PRODUCTS.map((item) => {
              const isCurrent = item.slug === product.slug;
              return (
                <Link
                  key={item.slug}
                  href={item.href}
                  prefetch={false}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`card-press rounded-2xl p-4 sm:p-5 text-left flex flex-col justify-between gap-4 transition-colors ${
                    isCurrent
                      ? "bg-[#111110] text-white"
                      : "bg-white text-[#111110] hover:bg-[#fafaf9]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`w-8 h-8 rounded-lg inline-flex items-center justify-center ${
                          isCurrent ? "bg-white/10 text-white" : "bg-[#f4f3ef] text-[#111110]"
                        }`}
                      >
                        <ProductIcon name={item.iconName} className="w-4 h-4" />
                      </span>
                      {isCurrent && (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white/15 text-white">
                          Viewing
                        </span>
                      )}
                    </div>
                    <div className="mt-3.5 text-[15.5px] font-bold tracking-tight">
                      {item.name}
                    </div>
                    <p
                      className={`mt-1.5 text-[13px] leading-snug ${
                        isCurrent ? "text-neutral-300" : "text-[#4a4845]"
                      }`}
                    >
                      {item.shortNavSummary}
                    </p>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 text-[12.5px] font-semibold ${
                      isCurrent ? "text-[#ff9c6d]" : "text-[#111110]"
                    }`}
                  >
                    <span>{isCurrent ? "Active product" : "Explore product"}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Native Accessible FAQs */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[900px] mx-auto px-5 sm:px-8">
          <h2 className="text-[28px] sm:text-[36px] font-bold tracking-[-0.025em] text-[#111110] text-left mb-8">
            Common questions about {product.name}
          </h2>

          <div className="divide-y divide-black/[0.08] border-t border-b border-black/[0.08]">
            {product.faqs.map((faq) => (
              <details key={faq.question} className="group py-5 text-left">
                <summary className="list-none flex items-center justify-between gap-4 cursor-pointer font-bold text-[16.5px] text-[#111110] select-none">
                  <span>{faq.question}</span>
                  <span className="text-[20px] font-normal text-[#615d59] shrink-0 transition-transform duration-150 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-[66ch] text-[15px] text-[#4a4845] leading-[1.6] text-pretty">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ClosingCTA />
      <Footer />
    </main>
  );
}
