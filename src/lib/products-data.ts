export type ProductSlug =
  | "archive"
  | "war-room"
  | "storm-radar"
  | "target-engine"
  | "field-briefs";

export interface ProductComparisonRow {
  dimension: string;
  genericTools: string;
  withDepoii: string;
}

export interface ProductDeepDive {
  title: string;
  description: string;
  bullets: string[];
  metricValue: string;
  metricLabel: string;
}

export interface ProductFAQ {
  question: string;
  answer: string;
}

export interface DepoiiProduct {
  slug: ProductSlug;
  href: `/product/${ProductSlug}`;
  name: string;
  shortNavSummary: string;
  iconName: "layers" | "shield" | "cloud-hail" | "sliders" | "file-check";
  surfaceBg: string;
  surfaceTintText: string;
  accentColor: string;
  badgeBg: string;
  badgeText: string;
  seoTitle: string;
  seoDescription: string;
  heroTitle: string;
  heroLead: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  heroHighlights: { value: string; label: string }[];
  contrastHeading: string;
  contrastLead: string;
  comparisonRows: ProductComparisonRow[];
  architectureHeading: string;
  architectureLead: string;
  deepDives: ProductDeepDive[];
  faqs: ProductFAQ[];
}

export const DEPOII_PRODUCTS: DepoiiProduct[] = [
  {
    slug: "archive",
    href: "/product/archive",
    name: "Depoii Archive",
    shortNavSummary: "70K+ complete multi-decade commercial building histories",
    iconName: "layers",
    surfaceBg: "#edf4fb",
    surfaceTintText: "#1e3a8a",
    accentColor: "#1d4ed8",
    badgeBg: "#dbeafe",
    badgeText: "#1e40af",
    seoTitle: "Depoii Archive | 70K+ Multi-Decade Commercial Property Histories",
    seoDescription:
      "Instant 1-click commercial roof histories across 70,400+ DFW buildings: original deck baseline, 20-year replacement timeline, storm path verification, and true decision-maker lineage.",
    heroTitle: "Multi-decade history on 70,400+ commercial roofs.",
    heroLead:
      "Most prospecting tools dump a cold street address and a shell LLC. Depoii Archive assembles every building’s original structural baseline, 20-year membrane lifecycle, weather hits, and corporate operator into one verifiable timeline.",
    primaryCtaLabel: "Book Archive Walkthrough",
    secondaryCtaLabel: "Book Archive Walkthrough",
    heroHighlights: [
      { value: "70,412", label: "DFW roof histories indexed" },
      { value: "20+ yrs", label: "Verified roof cycle timeline" },
      { value: "100%", label: "Entity-to-operator trace" },
    ],
    contrastHeading: "Flat snapshot lists vs. complete property history.",
    contrastLead:
      "Knowing a building sits at 8600 S Central Expy tells estimators nothing. Knowing its deck type, membrane age, last tear-off year, and unmasked VP Asset Management turns a cold guess into timing.",
    comparisonRows: [
      {
        dimension: "Building context",
        genericTools: "Address, square footage band, generic NAICS tag",
        withDepoii: "Build year, deck structure, square footage, and 20-yr assembly timeline",
      },
      {
        dimension: "Urgency proof",
        genericTools: "None—every 50k sq ft warehouse looks identical",
        withDepoii: "Exact years since prior roof install + weather overlap with zero later work",
      },
      {
        dimension: "Owner resolution",
        genericTools: "Blocked behind anonymous holding LLC registered agent",
        withDepoii: "Traces holding entity lineage directly to asset managers and facility directors",
      },
    ],
    architectureHeading: "Every layer required before your truck rolls.",
    architectureLead:
      "Depoii Archive replaces scattered record lookups with a clean, verified historical record built specifically for commercial estimators.",
    deepDives: [
      {
        title: "Structural & roof system chronology",
        description:
          "Inspect when the warehouse went up, what decking lies beneath the membrane, and every documented tear-off, retrofit, or coating milestone over the last two decades.",
        bullets: [
          "Separates original metal/concrete deck from later roof assemblies",
          "Flags TPO, EPDM, Modified Bitumen, and coating lifecycles approaching replacement",
          "Verifies zero active reroofing work filed after damaging weather",
        ],
        metricValue: "68 yrs",
        metricLabel: "Typical depth on legacy DFW industrial stock",
      },
      {
        title: "Holding entity to real decision-maker",
        description:
          "Commercial properties sit behind layered single-purpose LLCs. Depoii unwinds corporate ownership chains to the operating portfolio and direct capital approvers.",
        bullets: [
          "Links portfolio LLCs to sister buildings owned by the same parent firm",
          "Pairs property entities with VP Asset Management & Facility Ops contacts",
          "Separates corporate landlords from NNN operating tenants",
        ],
        metricValue: "3.4x",
        metricLabel: "Faster path past front-desk gatekeepers",
      },
      {
        title: "Pre-scoped site geometry & aerial proof",
        description:
          "Verify clear-span zones, HVAC curb density, parapet runs, and replacement value estimates before picking up the phone or booking a moisture scan.",
        bullets: [
          "Side-by-side historical aerial frames to spot patched ponding zones",
          "Commercial scope estimates scaled accurately by verified roof footprint",
          "Ready to export straight into estimator walk-sheets",
        ],
        metricValue: "$674k",
        metricLabel: "Average target commercial scope surfaced",
      },
    ],
    faqs: [
      {
        question: "How far back does Depoii Archive track commercial roofs?",
        answer:
          "Each dossier anchors to the building’s original construction year and traces 20+ years of roof assembly history, recent contractor activity, severe weather tracks, and corporate ownership transitions.",
      },
      {
        question: "How is Depoii Archive different from standard property databases?",
        answer:
          "Standard tools hand you static contact or address spreadsheets with zero historical depth. Depoii Archive connects full roof lifecycle timelines, NWS weather footprints, rival activity, and unmasked ownership in one screen.",
      },
      {
        question: "Does Depoii filter out small retail and residential jobs?",
        answer:
          "Yes. Every workspace is tuned to true commercial and industrial roofing sweet spots across DFW—starting at 25,000+ sq ft and peaking in 45k–150k+ sq ft warehouse, plant, and distribution corridors.",
      },
    ],
  },
  {
    slug: "war-room",
    href: "/product/war-room",
    name: "War Room",
    shortNavSummary: "Competitor work velocity & sister-campus account defense",
    iconName: "shield",
    surfaceBg: "#fbf0e9",
    surfaceTintText: "#9a3412",
    accentColor: "#c2410c",
    badgeBg: "#ffdec4",
    badgeText: "#9a3412",
    seoTitle: "War Room | Commercial Roofing Competitor & Account Defense Intelligence",
    seoDescription:
      "Track competitor roofing volume across DFW industrial corridors, spot market share shifts, and get instant alerts when rivals touch sister campuses near your past jobs.",
    heroTitle: "Spot rival roofers before they take your campus.",
    heroLead:
      "Winning the roof once isn’t enough if a competitor quietly captures Buildings B and C next door. War Room maps rival contractor footprints across every DFW corridor and triggers early-warning pings around your defended jobs.",
    primaryCtaLabel: "See Your Corridor Share",
    secondaryCtaLabel: "Book War Room Briefing",
    heroHighlights: [
      { value: "30-day", label: "Rival corridor share tracking" },
      { value: "0.5 mi", label: "Automated sister-campus buffer" },
      { value: "3x", label: "Higher retention on multi-bldg accounts" },
    ],
    contrastHeading: "Flying blind in territory vs. live War Room visibility.",
    contrastLead:
      "Most contractors only learn a competitor entered their industrial park when white trucks show up across the street. War Room flags encroaching rivals and surfaces adjacent untouched buildings owned by your client.",
    comparisonRows: [
      {
        dimension: "Competitor tracking",
        genericTools: "Zero visibility into who is winning nearby commercial roofs",
        withDepoii: "Ranked contractor leaderboard per corridor with trailing 30-day share shifts",
      },
      {
        dimension: "Past-job protection",
        genericTools: "Manual drive-bys or reactive warranty calls",
        withDepoii: "Instant campus alerts when any rival logs work within 0.5 mi of past installs",
      },
      {
        dimension: "Sister roof expansion",
        genericTools: "Miss neighboring buildings in the same owner portfolio",
        withDepoii: "Auto-links sibling buildings from your 2021 job with aging TPO cycles",
      },
    ],
    architectureHeading: "Protect your backlog while poaching rival strongholds.",
    architectureLead:
      "Track both defense (adjacent buildings owned by past customers) and offense (corridors where legacy incumbents are losing share).",
    deepDives: [
      {
        title: "Corridor work velocity & share shifts",
        description:
          "Compare active job counts, average square footage chased, and trailing 30-day share swings across North Dallas, Irving, Valwood, and Fort Worth Industrial.",
        bullets: [
          "See which membrane niches competitors specialize in (TPO vs. Mod-Bit vs. EPDM)",
          "Identify underserved corridors where rivals lack heavy crew capacity",
          "Benchmark average job sizes won in your target zip clusters",
        ],
        metricValue: "+22%",
        metricLabel: "Track real rival share spikes early",
      },
      {
        title: "Origin-anchored sister campus alerts",
        description:
          "When a competitor breaks ground near a facility you coated or replaced in prior years, War Room maps every adjacent sister roof owned by the same holding portfolio.",
        bullets: [
          "Monitors a 0.5-mile radius around your completed job list",
          "Highlights sibling buildings reaching Year 18–22 without recent work",
          "Builds an immediate preventive maintenance walk-sheet for your account lead",
        ],
        metricValue: "2–4 bldgs",
        metricLabel: "Typical adjacent campus opportunity per alert",
      },
      {
        title: "Strategic territory lock intelligence",
        description:
          "Know which high-yield industrial zones have open room to dominate—and lock exclusive corridor access before competitors claim the territory seat.",
        bullets: [
          "Workspace access capped at 2 commercial contractors per DFW territory",
          "Enterprise plans hold 27-day claim locks on pursued targets",
          "Enterprise seats reserve exclusive corridor priority",
        ],
        metricValue: "27 days",
        metricLabel: "Active property claim lock window",
      },
    ],
    faqs: [
      {
        question: "How does War Room know when a rival is near my past job?",
        answer:
          "You load your past completed commercial addresses or watched campuses into Depoii. Whenever new commercial roofing activity is logged within your corridor radius, War Room triggers an account defense alert and surfaces adjacent sibling buildings.",
      },
      {
        question: "Can War Room help expand one job into an entire portfolio?",
        answer:
          "Yes. Because Depoii links buildings via full corporate ownership lineage—not single isolated addresses—we show every neighboring sister building owned by that same investor or portfolio.",
      },
      {
        question: "How many competitors in my city can access the same corridor intelligence?",
        answer:
          "Depoii caps workspace access at 2 commercial roofing contractors per DFW territory, and Enterprise territories include an Exclusive Territory Lock.",
      },
    ],
  },
  {
    slug: "storm-radar",
    href: "/product/storm-radar",
    name: "Storm Radar",
    shortNavSummary: "Hail & wind swaths matched to untouched aging roofs",
    iconName: "cloud-hail",
    surfaceBg: "#f1f5e8",
    surfaceTintText: "#3f6212",
    accentColor: "#3f6212",
    badgeBg: "#dcfce7",
    badgeText: "#14532d",
    seoTitle: "Storm Radar | Commercial Hail Swath Alerts Without Noise",
    seoDescription:
      "Turn severe DFW NWS storm tracks into prioritized commercial roofing hit lists—filtering out recently replaced buildings and isolating untouched aging assemblies.",
    heroTitle: "Severe hail hits. Your untouched target list is ready.",
    heroLead:
      "Raw hail maps send estimators scrambling toward buildings that already put on a new membrane two years ago. Storm Radar intersects NWS weather polygons with 20-year building histories to surface only untouched, high-probability scopes.",
    primaryCtaLabel: "Pull Post-Storm Hit List",
    secondaryCtaLabel: "Book Storm Radar Demo",
    heroHighlights: [
      { value: "70,412 → 19", label: "Noiseless swath-to-target funnel" },
      { value: '1.75"+', label: "Core hail severity filtering" },
      { value: "0 work", label: "Strict zero-post-storm filter" },
    ],
    contrastHeading: "Generic hail maps vs. history-filtered storm targets.",
    contrastLead:
      "Hail alone does not guarantee a commercial scope. A 20-year modified bitumen roof inside a 2.0-inch swath with zero later roof work is where carrier claims close.",
    comparisonRows: [
      {
        dimension: "Post-storm waste",
        genericTools: "Calls buildings with brand-new 2023 TPO still under warranty",
        withDepoii: "Excludes recently reroofed properties automatically using full history",
      },
      {
        dimension: "Swath precision",
        genericTools: "Coarse county-wide severe weather blasts",
        withDepoii: "Facility-level NWS polygon overlap tied to exact roof sq ft & material",
      },
      {
        dimension: "Morning deployment",
        genericTools: "Manual GIS overlays taking estimators 4+ hours per storm",
        withDepoii: "Same-day prioritized hit list delivered before estimators turn the key",
      },
    ],
    architectureHeading: "Built for the morning after the storm.",
    architectureLead:
      "Move cleanly from 70,000+ Metroplex commercial roofs down to the exact handful of exposed owners ready for documentation.",
    deepDives: [
      {
        title: "Four-stage noise elimination sieve",
        description:
          "Within hours of an NWS hail event across Dallas, Tarrant, or Denton corridors, Storm Radar filters out sub-scale buildings, light fringes, and recently replaced roofs.",
        bullets: [
          "Gate 1: Intersect facility roof footprints with core 1.75\"–2.25\"+ hail tracks",
          "Gate 2: Filter strictly to your crew’s square footage band (e.g. 40k–150k+ sq ft)",
          "Gate 3: Verify 15+ year roof timeline age + zero post-storm replacement recorded",
        ],
        metricValue: "96%",
        metricLabel: "Noise stripped before dispatch",
      },
      {
        title: "Membrane-specific vulnerability matching",
        description:
          "Different assemblies fail differently under hail impact. Storm Radar highlights older granule-surfaced Mod-Bit cap sheets, embrittled EPDM, and aged single-ply TPO.",
        bullets: [
          "Pairs storm event timestamp directly against prior install year",
          "Flags multi-building logistics parks hit along the same track",
          "Exports moisture-scan and test-cut checklists per roof system",
        ],
        metricValue: "2.25\"",
        metricLabel: "Direct core hail polygon verification",
      },
      {
        title: "Carrier-grade documentation citations",
        description:
          "Equip building engineers and asset managers with objective NOAA/NWS event IDs paired against verified building baseline history.",
        bullets: [
          "Exact storm date, hail stone diameter range, and swath geometry",
          "Pre-built outreach angle explaining unseen cap-sheet fracture risk",
          "Zero exaggeration—pure verifiable building history",
        ],
        metricValue: "24 hrs",
        metricLabel: "Brief delivery turnaround per corridor",
      },
    ],
    faqs: [
      {
        question: "Why does filtering by roof history matter after a storm?",
        answer:
          "Two warehouses sitting side by side under 2.0-inch hail behave completely differently: a 2-year-old 60-mil TPO absorbs impact with minor cosmetic marks, while a 20-year Mod-Bit or unreplaced TPO fractures and leaks. History eliminates wasted estimator windshield time.",
      },
      {
        question: "How quickly do NWS storm updates show up inside Storm Radar?",
        answer:
          "Storm swaths are ingested and cross-checked immediately following severe NWS warnings so your estimating team can review prioritized untouched targets first thing the next morning.",
      },
      {
        question: "Can we filter for past storm events our competitors missed?",
        answer:
          "Yes—historical storm tracks up to 18+ months back remain actionable if complete building history proves zero post-storm replacement ever occurred.",
      },
    ],
  },
  {
    slug: "target-engine",
    href: "/product/target-engine",
    name: "Target Engine",
    shortNavSummary: "AI-ranked commercial roofs scored for your crew’s sweet spot",
    iconName: "sliders",
    surfaceBg: "#f4f3ef",
    surfaceTintText: "#111110",
    accentColor: "#c2410c",
    badgeBg: "#eae8e3",
    badgeText: "#111110",
    seoTitle: "Target Engine | Best-Fit Commercial Roof Lead Scoring",
    seoDescription:
      "Score and rank 70,400+ DFW commercial properties by your exact crew size, roof age window, system type, and storm history so reps chase high-margin scopes only.",
    heroTitle: "Rank every roof by your crew’s exact sweet spot.",
    heroLead:
      "Your 50,000 sq ft TPO crew shouldn’t waste prospecting time on 6,000 sq ft strip malls or freshly coated warehouses. Target Engine grades 70,400+ DFW histories dynamically against your ideal project profile.",
    primaryCtaLabel: "Set Crew Sweet Spot",
    secondaryCtaLabel: "See Scored Sample",
    heroHighlights: [
      { value: "0–100", label: "Transparent Fit Score per building" },
      { value: "4 bands", label: "Custom sq ft & crew calibration" },
      { value: "24-hr", label: "Top-10 custom walk-sheet built" },
    ],
    contrastHeading: "Static alphabetical lists vs. fit-scored estimator queues.",
    contrastLead:
      "Instead of working A-to-Z down an unranked export, Target Engine weights structural age, severe hail intersection, membrane durability, and zero recent work into one sortable Fit Score.",
    comparisonRows: [
      {
        dimension: "Lead prioritization",
        genericTools: "Sorted alphabetically or by raw property valuation",
        withDepoii: "Ranked 0–100 by replacement urgency & fit with your actual crew specs",
      },
      {
        dimension: "Sweet-spot filtering",
        genericTools: "Manual Excel pivot tables on incomplete columns",
        withDepoii: "Locks exact sq ft minimums, corridors, deck types, and roof age threshold",
      },
      {
        dimension: "Estimated deal size",
        genericTools: "Guesswork until an estimator visits the site",
        withDepoii: "Pre-modeled commercial replacement scope benchmark alongside every row",
      },
    ],
    architectureHeading: "Built around how commercial estimating teams prioritize.",
    architectureLead:
      "Tune your targeting thresholds once—Target Engine continuously elevates buildings tipping into peak replacement probability.",
    deepDives: [
      {
        title: "Crew footprint & assembly calibration",
        description:
          "Dial in whether your crews excel at 25k–50k sq ft flex facilities, 50k–150k sq ft distribution centers, or 150k+ industrial plants across TPO, EPDM, or built-up assemblies.",
        bullets: [
          "Instant threshold filtering removes non-commercial clutter",
          "Matches ideal roof system specialties to verified historical specs",
          "Re-ranks continuously as buildings cross Year 15, 18, and 20",
        ],
        metricValue: "96/100",
        metricLabel: "Example score for 22-yr Mod-Bit in core hail swath",
      },
      {
        title: "Four-signal transparent scoring breakdown",
        description:
          "Estimators never trust a black-box score. Every Target Engine property displays the exact underlying proof pillars driving its Fit Score.",
        bullets: [
          "Signal 1: Footprint alignment with crew capacity",
          "Signal 2: Roof timeline age (overdue for CapEx or tear-off)",
          "Signal 3: Verified storm intersection with zero later reroof",
        ],
        metricValue: "Zero black box",
        metricLabel: "Every score backs straight into cited records",
      },
      {
        title: "Morning priority queue delivery",
        description:
          "Turn calibrated rules into crisp daily action lists dispatched directly to territory reps with zero spreadsheet prep.",
        bullets: [
          "Eliminates morning prospecting setup for estimators",
          "Tracks pursued status with 27-day claim locks",
          "Hands every lead cleanly into Field Briefs",
        ],
        metricValue: "10/mo",
        metricLabel: "AI picker properties matched monthly",
      },
    ],
    faqs: [
      {
        question: "What factors determine a building’s Fit Score?",
        answer:
          "Depoii weights four verified inputs calibrated to your crew profile: building footprint match, years since last verified roof installation, historical severe hail exposure, and confirmation that no subsequent replacement work has been logged.",
      },
      {
        question: "Can different crews or offices run separate Target Engine filters?",
        answer:
          "Yes—Enterprise supports up to 10 seats and Custom plans support unlimited seats, allowing specialized repair, coating, and heavy industrial tear-off divisions to maintain separate corridor profiles.",
      },
      {
        question: "How accurate are the Est. Scope dollar figures?",
        answer:
          "Displayed replacement values use a transparent commercial planning benchmark tied directly to verified building roof square footage, helping teams rank pipeline value prior to on-site core cuts.",
      },
    ],
  },
  {
    slug: "field-briefs",
    href: "/product/field-briefs",
    name: "Field Briefs",
    shortNavSummary: "Proof-backed walk-sheets & C-suite outreach angles",
    iconName: "file-check",
    surfaceBg: "#f5f5f4",
    surfaceTintText: "#14532d",
    accentColor: "#14532d",
    badgeBg: "#dcfce7",
    badgeText: "#14532d",
    seoTitle: "Field Briefs | Pre-Call Estimator Walk-Sheets & Executive Outreach",
    seoDescription:
      "Turn multi-decade building timelines, storm citations, and corporate ownership paths into ready-to-use C-suite outreach messages and 1-page estimator inspection briefs.",
    heroTitle: "Walk onto the roof with proof, not a cold pitch.",
    heroLead:
      "Institutional asset managers delete 'free roof inspection' emails on sight. Field Briefs transforms Depoii Archive, Storm Radar, and ownership lineage into sharp executive outreach notes and 1-page inspection walk-sheets before you pull into the lot.",
    primaryCtaLabel: "Preview Estimator Walk-Sheet",
    secondaryCtaLabel: "Book Field Briefs Walkthrough",
    heroHighlights: [
      { value: "1-page", label: "Print & tablet estimator walk-sheet" },
      { value: "C-suite", label: "Property-specific opening angle" },
      { value: "100%", label: "Grounded in building timeline citations" },
    ],
    contrastHeading: "Cold inspection blasts vs. insider building briefs.",
    contrastLead:
      "Compare what hits a VP of Asset Management’s inbox from a list buyer versus a Depoii contractor holding 20 years of building proof.",
    comparisonRows: [
      {
        dimension: "Opening hook",
        genericTools: "“Wanted to see if your building needs a free inspection this quarter”",
        withDepoii: "Cites exact year of last TPO tear-off, deck type, and May 28 storm date",
      },
      {
        dimension: "Recipient precision",
        genericTools: "Generic info@ mailbox at an anonymous LLC",
        withDepoii: "Verified VP Asset Management or Facility Director at operating firm",
      },
      {
        dimension: "Estimator readiness",
        genericTools: "Show up blind to roof type, HVAC curb layout, and history",
        withDepoii: "3-point moisture/seam checklist + aerial zone notes on arrival",
      },
    ],
    architectureHeading: "Built for both outbound setters and senior estimators.",
    architectureLead:
      "One shared dossier powers crisp executive emails that earn the meeting and field sheets that win trust on the ladder.",
    deepDives: [
      {
        title: "Zero-fluff C-suite outreach angles",
        description:
          "Generates specific opening paragraphs anchored exclusively in verifiable facts from that property’s timeline—giving asset managers an immediate reason to reply.",
        bullets: [
          "References exact prior replacement year and system material",
          "Pairs severe hail swath dates with unreplaced warranty windows",
          "Offers concrete engineering deliverables (e.g., drainage & moisture brief)",
        ],
        metricValue: "Zero spam",
        metricLabel: "Every message reads like a dedicated asset review",
      },
      {
        title: "Pre-call 1-page estimator walk-sheet",
        description:
          "Before pulling up to an 84,000 sq ft industrial plant, your estimator gets aerial roof zones, structural deck notes, and tailored inspection priorities.",
        bullets: [
          "Flagged priority scan areas: parapet laps, scuppers, HVAC curbs",
          "Ownership path summary & CapEx scope benchmark on page one",
          "Works smoothly on phone, iPad, or printed truck clipboard",
        ],
        metricValue: "3 steps",
        metricLabel: "Property-specific field checklist per building",
      },
      {
        title: "Backed strictly by cited evidence",
        description:
          "Every sentence in a Field Brief traces back to verified building baselines, NWS weather timestamps, and corporate lineage records—nothing fabricated.",
        bullets: [
          "Includes four verifiable proof chips above every draft",
          "Ready to copy into email, CRM, or LinkedIn outreach",
          "Maintains credibility with institutional REITs and industrial operators",
        ],
        metricValue: "4 proofs",
        metricLabel: "Building, roof cycle, storm & owner citations attached",
      },
    ],
    faqs: [
      {
        question: "Do Field Briefs invent fake claims or generic sales fluff?",
        answer:
          "Never. Every Field Brief strictly uses verifiable facts present in that building’s multi-decade Depoii dossier—construction year, structural deck, roof assembly cycle, NWS storm records, and corporate ownership lineage.",
      },
      {
        question: "Can my reps edit and copy the outreach briefs straight into email?",
        answer:
          "Yes. Briefs are structured with crisp subject lines, citation blocks, and concise executive messaging that reps can copy with one click or customize per account.",
      },
      {
        question: "How does Depoii select properties for our crew each month?",
        answer:
          "The AI picker matches your DFW corridor, square-footage band, and preferred roof assemblies against 70,000+ building histories to surface 10 properties per month ready for outreach and walk-sheet prep.",
      },
    ],
  },
];

export const PRODUCT_NAV_ITEMS = DEPOII_PRODUCTS.map((p) => ({
  slug: p.slug,
  href: p.href,
  label: p.name,
  detail: p.shortNavSummary,
  iconName: p.iconName,
}));

export function getProductBySlug(slug: string): DepoiiProduct | undefined {
  return DEPOII_PRODUCTS.find((p) => p.slug === slug);
}
