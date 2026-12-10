"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import {
  CloudHail,
  Building2,
  FileText,
  TrendingUp,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Layers,
  Users,
  Lock,
  Activity,
  Calendar,
  Phone,
  Mail,
  Target,
  Check,
  Radar,
  ShieldAlert,
  SlidersHorizontal,
  MapPin,
  FileCheck2,
} from "lucide-react";
import { DepoiiMark } from "./DepoiiLogo";

type PlayId = "storm" | "war-room" | "dossier" | "brief";

interface TimelineMilestone {
  year: string;
  badge: string;
  title: string;
  subtitle: string;
  evidence: { label: string; value: string; highlight?: boolean }[];
  takeaway: string;
}

interface PropertyDeal {
  id: string;
  targetPresetLabel: string;
  name: string;
  address: string;
  cityStateZip: string;
  categoryTag: string;
  statusTag: string;
  statusTone: string;
  sqft: string;
  structure: string;
  buildingUse: string;
  builtYear: string;
  age: string;
  roofType: string;
  warrantyStatus: string;
  hailImpact: string;
  hailDetails: string;
  workStatus: string;
  workDetail: string;
  replacementValue: string;
  replacementShort: string;
  fitScore: number;
  ownerType: string;
  headerPhoto: string;
  thumbnailPhoto: string;
  satelliteImage: string;
  conditionNote: string;
  reasons: string[];
  estimatorSummary: string;
  decisionMaker: {
    title: string;
    company: string;
    entityTrail: string;
    phonePreview: string;
    emailPreview: string;
  };
  timeline: TimelineMilestone[];
}

const properties: PropertyDeal[] = [
  {
    id: "central-expy",
    targetPresetLabel: "Industrial Warehouses · 45k+ sq ft",
    name: "8600 S Central Expy",
    address: "8600 S Central Expy",
    cityStateZip: "Dallas, TX 75241",
    categoryTag: "Logistics Hub",
    statusTag: "19-Yr Roof + Hail Track",
    statusTone: "bg-[#ffdec4] text-[#9a3412]",
    sqft: "48,200 sq ft",
    structure: "308,343 sq ft complex",
    buildingUse: "Industrial Distribution",
    builtYear: "1956",
    age: "19 yrs (2005 Re-Roof)",
    roofType: "Single-Ply TPO",
    warrantyStatus: "20-Yr Window Reached",
    hailImpact: '1.75" Hail Nearby',
    hailDetails: "NWS Severe Storm Track",
    workStatus: "None Recorded",
    workDetail: "No post-storm re-roof",
    replacementValue: "$674,800",
    replacementShort: "$674k",
    fitScore: 96,
    ownerType: "Regional Logistics Group",
    headerPhoto: "/assets/aerials/thumb-central-expy.jpg",
    thumbnailPhoto: "/assets/aerials/carousel-prop-1.jpg",
    satelliteImage: "/assets/aerials/exact-roof-split-hd.jpg",
    conditionNote: "Perimeter seam wear & drainage ponding near east scupper",
    reasons: [
      "Matches your target: 48,200 sq ft industrial distribution in South Dallas",
      "Roof installed ~2005, crossing the 20-year replacement horizon",
      '1.75" hail track verified across the facility via NWS storm history',
      "Zero replacement or restoration recorded since storm, ahead of public bid lists",
    ],
    estimatorSummary:
      "Strong re-roof fit: matches 45k+ sq ft industrial scope, 20-year lifecycle window, recent hail track, and zero replacement work underway.",
    decisionMaker: {
      title: "VP of Asset Management",
      company: "Inwood Logistics Partners",
      entityTrail: "Trinity Inwood Holdings LLC -> Inwood Partners Corp",
      phonePreview: "(214) •••-••12 · Included in Brief",
      emailPreview: "asset-mgmt@inwoodlogistics.com (Brief)",
    },
    timeline: [
      {
        year: "1956",
        badge: "Original Construction",
        title: "Original Industrial Construction & Decking",
        subtitle:
          "Structural history logs a 48,200 sq ft light industrial distribution warehouse built with fluted steel decking.",
        evidence: [
          { label: "Footprint Area", value: "48,200 sq ft warehouse" },
          { label: "Deck Composition", value: "22-gauge fluted steel deck" },
          { label: "Original System", value: "Ballasted built-up roof" },
          { label: "Era Baseline", value: "1956 Industrial Build" },
        ],
        takeaway:
          "Deck and square footage baselines let estimators scope tear-off vs. recover before arriving on site.",
      },
      {
        year: "2005",
        badge: "Roof Replacement",
        title: "Single-Ply TPO Re-Roof Installed",
        subtitle:
          "Lifecycle archive records a full commercial tear-off to 45-mil white TPO over polyisocyanurate insulation.",
        evidence: [
          { label: "System Record", value: "Dallas Ref #05-88219" },
          { label: "Membrane Spec", value: "45-mil TPO assembly" },
          { label: "Insulation", value: '2.5" Polyiso thermal layer' },
          { label: "Lifecycle Window", value: "Year 19 of ~20-yr service life", highlight: true },
        ],
        takeaway:
          "Knowing the exact year of the last replacement eliminates guesswork and filters out roofs replaced in the last 5 years.",
      },
      {
        year: "Current",
        badge: "Storm + Timing Window",
        title: "Hail Track Overlap With Zero Active Work",
        subtitle:
          "Recent NWS severe hail corridor crosses this aged roof with no subsequent replacement or restoration logged.",
        evidence: [
          { label: "Weather History", value: '1.75" hail track (NWS)', highlight: true },
          { label: "Work History", value: "No post-storm work logged", highlight: true },
          { label: "Est. Scope", value: "$674,800 benchmark ($14/sq ft)" },
          { label: "Owner Entity", value: "Inwood Logistics Partners" },
        ],
        takeaway:
          "Walk in with verified weather exposure and complete roof history before competitors ever spot the opportunity.",
      },
    ],
  },
  {
    id: "inwood-rd",
    targetPresetLabel: "Storm-Exposed Plants · 80k+ sq ft",
    name: "14201 Inwood Rd",
    address: "14201 Inwood Rd",
    cityStateZip: "Dallas, TX 75244",
    categoryTag: "Manufacturing Plant",
    statusTag: '2.25" Hail Swath',
    statusTone: "bg-[#fee2e2] text-[#991b1b]",
    sqft: "84,000 sq ft",
    structure: "112,500 sq ft plant",
    buildingUse: "Manufacturing",
    builtYear: "1988",
    age: "22 yrs (2002 Cap Sheet)",
    roofType: "Modified Bitumen",
    warrantyStatus: "Past 20-Yr Mark",
    hailImpact: '2.25" Hail Track',
    hailDetails: "North Dallas Corridor",
    workStatus: "None Recorded",
    workDetail: "Open replacement window",
    replacementValue: "$1,180,000",
    replacementShort: "$1.18M",
    fitScore: 94,
    ownerType: "Industrial Holdings LP",
    headerPhoto: "/assets/aerials/carousel-prop-2.jpg",
    thumbnailPhoto: "/assets/aerials/carousel-prop-2.jpg",
    satelliteImage: "/assets/aerials/exact-roof-split-hd.jpg",
    conditionNote: "Aged SBS cap sheet inside 2.25-inch storm corridor",
    reasons: [
      "Matches your target: 84,000 sq ft heavy industrial in North Dallas",
      "Modified bitumen cap sheet installed ~2002 (22 years in service)",
      '2.25" hail warning polygon verified directly over the facility',
      "Zero subsequent replacement work logged post-storm",
    ],
    estimatorSummary:
      "High-value North Dallas manufacturing target: aged bitumen roof inside a 2.25-inch hail corridor with no replacement underway.",
    decisionMaker: {
      title: "Director of Facilities & CapEx",
      company: "Apex Precision Manufacturing",
      entityTrail: "Apex Industrial Holdings LP -> On-site Plant Ops",
      phonePreview: "(972) •••-••19 · Included in Brief",
      emailPreview: "facilities@apexprecision.com (Brief)",
    },
    timeline: [
      {
        year: "1988",
        badge: "Original Construction",
        title: "Manufacturing Plant Footprint Recorded",
        subtitle:
          "Structural history logs an 84,000 sq ft tilt-wall manufacturing facility with open-web steel joists.",
        evidence: [
          { label: "Footprint Area", value: "84,000 sq ft plant" },
          { label: "Structural Framing", value: "Open-web steel joists" },
          { label: "Building Use", value: "Precision Manufacturing" },
          { label: "Corridor", value: "North Dallas / Inwood" },
        ],
        takeaway:
          "Large tilt-wall industrial footprints support seven-figure replacement and coating scopes.",
      },
      {
        year: "2002",
        badge: "Roof Replacement",
        title: "2-Ply SBS Modified Bitumen Installed",
        subtitle:
          "Lifecycle archive records full tear-off and installation of granule-surfaced SBS modified bitumen system.",
        evidence: [
          { label: "System Record", value: "Dallas Ref #02-19402" },
          { label: "System Spec", value: "2-Ply SBS Modified Bitumen" },
          { label: "Roof Age", value: "22 years in service", highlight: true },
          { label: "Lifecycle Window", value: "Exceeded standard 20-yr window" },
        ],
        takeaway:
          "Bitumen cap sheets past 20 years lose granule protection and fracture easily under severe hail.",
      },
      {
        year: "Current",
        badge: "Storm + Timing Window",
        title: '2.25" Hail Corridor With No Replacement Logged',
        subtitle:
          "NWS severe thunderstorm warning covers the plant with zero subsequent roof replacements recorded.",
        evidence: [
          { label: "Weather History", value: '2.25" hail warning polygon', highlight: true },
          { label: "Work History", value: "No post-storm re-roof logged", highlight: true },
          { label: "Est. Scope", value: "$1,180,000 benchmark" },
          { label: "Owner Entity", value: "Apex Precision Manufacturing" },
        ],
        takeaway:
          "Prime commercial storm inspection target before insurance claim windows narrow.",
      },
    ],
  },
  {
    id: "sovereign-row",
    targetPresetLabel: "Warranty-Safe Maintenance · 50k+ sq ft",
    name: "7505 Sovereign Row",
    address: "7505 Sovereign Row",
    cityStateZip: "Dallas, TX 75247",
    categoryTag: "Corporate Flex Park",
    statusTag: "Active Warranty · Service Fit",
    statusTone: "bg-[#e0f2fe] text-[#075985]",
    sqft: "52,400 sq ft",
    structure: "74,000 sq ft park",
    buildingUse: "Flex Office & Warehouse",
    builtYear: "2000",
    age: "6 yrs (2018 Re-Roof)",
    roofType: "60-mil TPO",
    warrantyStatus: "Active Until 2038",
    hailImpact: '0.75" Edge Hail',
    hailDetails: "Preventive Inspection Fit",
    workStatus: "Warranty Active",
    workDetail: "Service & maintenance target",
    replacementValue: "$84,000",
    replacementShort: "$84k/yr",
    fitScore: 89,
    ownerType: "Institutional Portfolio",
    headerPhoto: "/assets/aerials/dcad-2501.jpg",
    thumbnailPhoto: "/assets/aerials/dcad-2501.jpg",
    satelliteImage: "/assets/aerials/exact-roof-split-alt.jpg",
    conditionNote: "6-year roof under active warranty, ideal for recurring service",
    reasons: [
      "Prevents wasted replacement pitches: roof was replaced in 2018",
      "60-mil TPO likely under active 20-year manufacturer warranty",
      "Edge-of-storm proximity warrants a warranty-preservation inspection",
      "Institutional owner manages multiple DFW industrial assets",
    ],
    estimatorSummary:
      "Smart filter win: Depoii flags the 2018 re-roof so your crew pitches preventive maintenance and drain service instead of wasting time on a tear-off bid.",
    decisionMaker: {
      title: "Regional Director of Operations",
      company: "Lone Star Commercial Properties",
      entityTrail: "Sovereign Industrial Trust -> Lone Star Portfolio",
      phonePreview: "(214) •••-••19 · Included in Brief",
      emailPreview: "ops@lonestarproperties.com (Brief)",
    },
    timeline: [
      {
        year: "2000",
        badge: "Original Construction",
        title: "Flex Warehouse Park Construction",
        subtitle:
          "Building history logs a 52,400 sq ft flex office and logistics property in the Trinity corridor.",
        evidence: [
          { label: "Footprint Area", value: "52,400 sq ft flex" },
          { label: "Deck Framing", value: "Steel truss decking" },
          { label: "Submarket", value: "Trinity Industrial" },
          { label: "Portfolio Type", value: "Multi-building REIT" },
        ],
        takeaway:
          "Portfolio owners prefer one reliable roofing partner across multiple DFW assets.",
      },
      {
        year: "2018",
        badge: "Roof Replacement",
        title: "60-mil White TPO Re-Roof Logged",
        subtitle:
          "Full replacement recorded in 2018, leaving roughly 14 years of remaining lifecycle.",
        evidence: [
          { label: "System Record", value: "Dallas Ref #18-44910" },
          { label: "Membrane Spec", value: "60-mil White TPO" },
          { label: "Remaining Life", value: "~14 years active warranty", highlight: true },
          { label: "Service Need", value: "Drain & storm certification" },
        ],
        takeaway:
          "Knowing a roof is only 6 years old stops estimators from pitching the wrong scope.",
      },
      {
        year: "Current",
        badge: "Service Opportunity",
        title: "Post-Storm Warranty Inspection & Service Plan",
        subtitle:
          "Edge hail report creates an easy opening for preventive maintenance and warranty documentation.",
        evidence: [
          { label: "Est. Service", value: "$84,000 portfolio maintenance", highlight: true },
          { label: "Roof Status", value: "Active warranty (No tear-off)" },
          { label: "Portfolio Reach", value: "12 DFW commercial assets" },
          { label: "Owner Entity", value: "Lone Star Commercial Properties" },
        ],
        takeaway:
          "Win the annual maintenance relationship now so you own the future re-roof.",
      },
    ],
  },
  {
    id: "airport-fwy",
    targetPresetLabel: "Aging Flat & Ballasted · 30k+ sq ft",
    name: "2200 E Airport Fwy",
    address: "2200 E Airport Fwy",
    cityStateZip: "Irving, TX 75062",
    categoryTag: "Commercial Flex Park",
    statusTag: "17-Yr Ballasted EPDM",
    statusTone: "bg-[#dcfce7] text-[#166534]",
    sqft: "32,500 sq ft",
    structure: "45,000 sq ft complex",
    buildingUse: "Commercial Flex Assembly",
    builtYear: "1994",
    age: "17 yrs (2007 Ballasted)",
    roofType: "Ballasted EPDM",
    warrantyStatus: "Coating / Re-Roof Fit",
    hailImpact: '1.50" Hail Nearby',
    hailDetails: "Irving / DFW Corridor",
    workStatus: "None Recorded",
    workDetail: "No active roof work",
    replacementValue: "$455,000",
    replacementShort: "$455k",
    fitScore: 84,
    ownerType: "Local Asset Manager",
    headerPhoto: "/assets/aerials/carousel-prop-3.jpg",
    thumbnailPhoto: "/assets/aerials/carousel-prop-3.jpg",
    satelliteImage: "/assets/aerials/exact-roof-split-alt.jpg",
    conditionNote: "17-year ballasted EPDM in Irving storm corridor",
    reasons: [
      "Matches your target: 32,500 sq ft commercial flex in Irving corridor",
      "Ballasted EPDM installed ~2007 nearing seam adhesive fatigue",
      '1.50" hail reported along the DFW Airport corridor',
      "No active replacement logged, open for inspection",
    ],
    estimatorSummary:
      "Strong Irving corridor match for single-ply or restoration crews: 17-year ballasted EPDM with recent hail proximity and zero active work.",
    decisionMaker: {
      title: "Senior Property Manager",
      company: "Airport Freeway Holdings",
      entityTrail: "Airport Freeway Commercial LLC -> Local Management",
      phonePreview: "(972) •••-••10 · Included in Brief",
      emailPreview: "management@airportfreeway.com (Brief)",
    },
    timeline: [
      {
        year: "1994",
        badge: "Original Construction",
        title: "Irving Flex Center Constructed",
        subtitle:
          "Structural history logs a 32,500 sq ft steel-frame flex building along Highway 183.",
        evidence: [
          { label: "Footprint Area", value: "32,500 sq ft flex" },
          { label: "Framing", value: "Pre-engineered rigid steel" },
          { label: "Submarket", value: "Irving / DFW Airport" },
          { label: "Building Age", value: "Built 1994" },
        ],
        takeaway:
          "Clear structural specs give estimators fast square-foot scope estimates.",
      },
      {
        year: "2007",
        badge: "Roof Replacement",
        title: "Ballasted EPDM Membrane Installed",
        subtitle:
          "Lifecycle archive records loose-laid EPDM membrane with river rock ballast installed in Irving.",
        evidence: [
          { label: "System Record", value: "Irving Ref #07-33120" },
          { label: "Membrane Spec", value: "45-mil ballasted EPDM" },
          { label: "Membrane Age", value: "17 years in service", highlight: true },
          { label: "Risk Profile", value: "Seam fatigue & ballast scour" },
        ],
        takeaway:
          "17-year EPDM roofs sit right in the replacement vs. restoration decision window.",
      },
      {
        year: "Current",
        badge: "Storm + Timing Window",
        title: "Open Irving Corridor Opportunity",
        subtitle: "No replacement work logged following recent DFW storm activity.",
        evidence: [
          { label: "Weather History", value: '1.50" hail proximity (NWS)', highlight: true },
          { label: "Work History", value: "No active roof work", highlight: true },
          { label: "Est. Scope", value: "$455,000 benchmark" },
          { label: "Owner Entity", value: "Airport Freeway Holdings" },
        ],
        takeaway:
          "Ideal target for Irving commercial crews looking for mid-sized flat scopes.",
      },
    ],
  },
];

interface StormSwathEvent {
  id: string;
  label: string;
  dateLabel: string;
  hailMax: string;
  corridor: string;
  insideSwath: number;
  sweetSpotCount: number;
  untouchedCount: number;
  rows: {
    propertyIndex: number;
    address: string;
    city: string;
    sqft: string;
    roofMeta: string;
    hail: string;
    postStormStatus: string;
    fitScore: number;
    scope: string;
  }[];
}

const STORM_EVENTS: StormSwathEvent[] = [
  {
    id: "n-dallas-may",
    label: 'May 28 · 2.25" North Dallas / Irving Swath',
    dateLabel: "NWS Polygon #DFW-0528",
    hailMax: '2.25" Hail Core',
    corridor: "North Dallas · Irving · Valwood",
    insideSwath: 418,
    sweetSpotCount: 89,
    untouchedCount: 19,
    rows: [
      {
        propertyIndex: 1,
        address: "14201 Inwood Rd",
        city: "North Dallas",
        sqft: "84,000 sq ft",
        roofMeta: "22-yr Mod-Bit",
        hail: '2.25" Direct Hit',
        postStormStatus: "0 Work Recorded",
        fitScore: 96,
        scope: "$1.18M",
      },
      {
        propertyIndex: 0,
        address: "8600 S Central Expy",
        city: "South Dallas",
        sqft: "48,200 sq ft",
        roofMeta: "19-yr TPO",
        hail: '1.75" Track',
        postStormStatus: "0 Work Recorded",
        fitScore: 94,
        scope: "$674k",
      },
      {
        propertyIndex: 3,
        address: "2200 E Airport Fwy",
        city: "Irving",
        sqft: "32,500 sq ft",
        roofMeta: "17-yr EPDM",
        hail: '1.50" Corridor',
        postStormStatus: "0 Work Recorded",
        fitScore: 84,
        scope: "$455k",
      },
    ],
  },
  {
    id: "trinity-apr",
    label: 'Apr 19 · 1.75" Trinity & Stemmons Swath',
    dateLabel: "NWS Polygon #DFW-0419",
    hailMax: '1.75" Hail Track',
    corridor: "Trinity Industrial · Stemmons",
    insideSwath: 294,
    sweetSpotCount: 61,
    untouchedCount: 14,
    rows: [
      {
        propertyIndex: 0,
        address: "8600 S Central Expy",
        city: "South Dallas",
        sqft: "48,200 sq ft",
        roofMeta: "19-yr TPO",
        hail: '1.75" Track',
        postStormStatus: "0 Work Recorded",
        fitScore: 96,
        scope: "$674k",
      },
      {
        propertyIndex: 2,
        address: "7505 Sovereign Row",
        city: "Trinity Industrial",
        sqft: "52,400 sq ft",
        roofMeta: "6-yr TPO (Service)",
        hail: '0.75" Edge',
        postStormStatus: "Warranty Active",
        fitScore: 89,
        scope: "$84k/yr",
      },
      {
        propertyIndex: 1,
        address: "14201 Inwood Rd",
        city: "North Dallas",
        sqft: "84,000 sq ft",
        roofMeta: "22-yr Mod-Bit",
        hail: '2.25" Track',
        postStormStatus: "0 Work Recorded",
        fitScore: 94,
        scope: "$1.18M",
      },
    ],
  },
];

interface CorridorWarRoom {
  id: string;
  name: string;
  totalJobs30d: number;
  rivals: {
    contractor: string;
    jobs: number;
    avgSqft: string;
    shareShift: string;
    positiveShift: boolean;
    focus: string;
  }[];
  defenseAlerts: {
    priority: string;
    title: string;
    detail: string;
    actionLabel: string;
  }[];
}

const WAR_ROOM_CORRIDORS: CorridorWarRoom[] = [
  {
    id: "irving-183",
    name: "Irving / Hwy 183",
    totalJobs30d: 42,
    rivals: [
      {
        contractor: "Lone Star Commercial Roofing",
        jobs: 14,
        avgSqft: "62,400 sq ft",
        shareShift: "+28% MoM",
        positiveShift: true,
        focus: "TPO Re-Roofs · Belt Line",
      },
      {
        contractor: "Metroplex Industrial Systems",
        jobs: 9,
        avgSqft: "48,100 sq ft",
        shareShift: "+11% MoM",
        positiveShift: true,
        focus: "Flex Parks · Airport Fwy",
      },
      {
        contractor: "Red River Roof Group",
        jobs: 6,
        avgSqft: "39,500 sq ft",
        shareShift: "-14% MoM",
        positiveShift: false,
        focus: "Coatings · Las Colinas",
      },
    ],
    defenseAlerts: [
      {
        priority: "Campus Defense · 0.3 mi away",
        title: "Rival started work next to your 2021 Northgate job",
        detail:
          "Lone Star Commercial logged new work at 1400 Belt Line. 3 adjacent buildings owned by the same asset group have 19-yr TPO roofs and zero post-storm work.",
        actionLabel: "Lock adjacent roofs",
      },
      {
        priority: "Territory Shift · +28% MoM",
        title: "Unclaimed 45k+ sq ft cluster opening on Airport Fwy",
        detail:
          "Red River dropped 14% job volume in Irving this quarter, leaving 11 aging EPDM properties untouched along Hwy 183.",
        actionLabel: "View unclaimed cluster",
      },
    ],
  },
  {
    id: "north-dallas-valwood",
    name: "North Dallas / Valwood",
    totalJobs30d: 57,
    rivals: [
      {
        contractor: "Trinity Commercial Envelope",
        jobs: 17,
        avgSqft: "79,200 sq ft",
        shareShift: "+19% MoM",
        positiveShift: true,
        focus: "Tilt-Wall · Valwood Pkwy",
      },
      {
        contractor: "Lone Star Commercial Roofing",
        jobs: 11,
        avgSqft: "54,000 sq ft",
        shareShift: "-6% MoM",
        positiveShift: false,
        focus: "Distribution · Inwood Rd",
      },
      {
        contractor: "CrossTimbers Roofing Co.",
        jobs: 8,
        avgSqft: "41,800 sq ft",
        shareShift: "+9% MoM",
        positiveShift: true,
        focus: "Mod-Bit · Farmers Branch",
      },
    ],
    defenseAlerts: [
      {
        priority: "Campus Defense · Same Owner LLC",
        title: "Rival touched sister asset to your Valwood client",
        detail:
          "Trinity Commercial started a repair at 1610 Valwood Pkwy. The parent LLC holds 2 nearby 68k+ sq ft warehouses with 2004 roofs and no replacement logged.",
        actionLabel: "Protect sister assets",
      },
      {
        priority: "Post-Storm Gap · 14 Days",
        title: "High-value Mod-Bit plants still untouched on Inwood",
        detail:
          "Only 3 of 18 industrial buildings inside the May 28 hail swath along Inwood Rd show replacement activity so far.",
        actionLabel: "Open storm hit list",
      },
    ],
  },
];

interface PitchBriefCase {
  id: string;
  address: string;
  cityStateZip: string;
  recipientTitle: string;
  recipientCompany: string;
  facts: { source: string; detail: string; citation: string }[];
  outreachSubject: string;
  outreachBody: string[];
  inspectionPoints: string[];
}

const PITCH_BRIEFS: PitchBriefCase[] = [
  {
    id: "central-expy",
    address: "8600 S Central Expy",
    cityStateZip: "Dallas, TX 75241",
    recipientTitle: "VP of Asset Management",
    recipientCompany: "Inwood Logistics Partners",
    facts: [
      {
        source: "Building Baseline",
        detail: "48,200 sq ft distribution warehouse · Steel deck",
        citation: "Built 1956",
      },
      {
        source: "Roof Lifecycle",
        detail: "45-mil TPO installed in 2005 (Year 19 of ~20-yr life)",
        citation: "2005 Re-Roof",
      },
      {
        source: "NWS Weather History",
        detail: '1.75" severe hail track crossed corridor; 0 work since',
        citation: "NWS May 28",
      },
      {
        source: "Ownership Lineage",
        detail: "Trinity Inwood Holdings LLC → Inwood Logistics Partners",
        citation: "Verified",
      },
    ],
    outreachSubject: "2005 TPO roof at 8600 S Central Expy — post-storm core & drain check",
    outreachBody: [
      "Saw that 8600 S Central Expy sits right in the May 28 1.75\" hail corridor, and building lifecycle history shows the 48,200 sq ft TPO assembly hasn't been replaced since the 2005 tear-off (#05-88219).",
      "Because that membrane is hitting year 19 on the original 1956 steel deck, even moderate hail bruising around the east scuppers can void remaining recover options before fall rain.",
      "We already mapped the roof footprint and full lifecycle timeline—happy to walk the roof with your site engineer Thursday and deliver a photo moisture-scan brief with zero disruption to dock operations.",
    ],
    inspectionPoints: [
      "Core-verify 2005 45-mil TPO & 2.5\" polyiso saturation near east drainage scuppers",
      "Document hail spatter on HVAC curb flashings & perimeter metal coping",
      "Present recover vs. tear-off CapEx options aligned with Inwood Partners hold horizon",
    ],
  },
  {
    id: "inwood-rd",
    address: "14201 Inwood Rd",
    cityStateZip: "Dallas, TX 75244",
    recipientTitle: "Director of Facilities & CapEx",
    recipientCompany: "Apex Precision Manufacturing",
    facts: [
      {
        source: "Building Baseline",
        detail: "84,000 sq ft tilt-wall plant · Open-web steel joists",
        citation: "Built 1988",
      },
      {
        source: "Roof Lifecycle",
        detail: "2-Ply SBS Modified Bitumen installed 2002 (22 yrs old)",
        citation: "2002 Re-Roof",
      },
      {
        source: "NWS Weather History",
        detail: 'Direct 2.25" hail polygon over plant; 0 work recorded',
        citation: "NWS #DFW-0528",
      },
      {
        source: "Ownership Lineage",
        detail: "Apex Industrial Holdings LP → Apex Precision Manufacturing",
        citation: "Verified",
      },
    ],
    outreachSubject: "14201 Inwood Rd · 22-yr Mod-Bit & May 28 2.25\" hail documentation",
    outreachBody: [
      "Building history shows the 84,000 sq ft SBS modified bitumen roof on your Inwood Rd plant dates back to its 2002 installation (#02-19402), and the facility took a direct 2.25\" NWS hail polygon on May 28 with no replacement work logged.",
      "Granule-surfaced cap sheets past year 20 fracture cleanly under 2\"+ hail without showing immediate interior drips—which creates carrier documentation risk if inspected months later.",
      "We put together a 1-page aerial and lifecycle brief for 14201 Inwood Rd. Would Tuesday morning work for a 20-minute noninvasive infrared check with your plant manager?",
    ],
    inspectionPoints: [
      "Perform grid infrared scan across 84,000 sq ft SBS cap sheet for trapped moisture",
      "Measure hail fracture density on north-facing parapet laps and exhaust curbs",
      "Package carrier-ready NWS timestamp + 2002 roof baseline for CapEx approval",
    ],
  },
];

const PLAY_TABS: {
  id: PlayId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "storm", label: "Post-Storm Hit List", icon: CloudHail },
  { id: "war-room", label: "Competitor War Room", icon: ShieldAlert },
  { id: "dossier", label: "Complete Property History", icon: Building2 },
  { id: "brief", label: "Estimator & Pitch Brief", icon: FileCheck2 },
];

const PLAY_THEME: Record<PlayId, { tab: string; tray: string }> = {
  storm: {
    tab: "bg-[#4A6B82] text-white",
    tray: "bg-[#4A6B82]",
  },
  "war-room": {
    tab: "bg-[#B55D4C] text-white",
    tray: "bg-[#B55D4C]",
  },
  dossier: {
    tab: "bg-[#537A5A] text-white",
    tray: "bg-[#537A5A]",
  },
  brief: {
    tab: "bg-[#B38638] text-white",
    tray: "bg-[#B38638]",
  },
};

export function WorkspaceDemo() {
  const [activePlay, setActivePlay] = useState<PlayId>("dossier");
  const [activeStormIndex, setActiveStormIndex] = useState<number>(0);
  const [activeWarRoomIndex, setActiveWarRoomIndex] = useState<number>(0);
  const [activePropertyIndex, setActivePropertyIndex] = useState<number>(0);
  const [aerialView, setAerialView] = useState<"site" | "roof">("roof");
  const [activeSubTab, setActiveSubTab] = useState<string>("Overview");
  const [timelineStep, setTimelineStep] = useState<number>(
    properties[0].timeline.length - 1
  );
  const [activeBriefIndex, setActiveBriefIndex] = useState<number>(0);
  const [briefMode, setBriefMode] = useState<"outreach" | "inspection">("outreach");

  const activeProperty = properties[activePropertyIndex] ?? properties[0];
  const activeStorm = STORM_EVENTS[activeStormIndex] ?? STORM_EVENTS[0];
  const activeWarRoom = WAR_ROOM_CORRIDORS[activeWarRoomIndex] ?? WAR_ROOM_CORRIDORS[0];
  const activeBrief = PITCH_BRIEFS[activeBriefIndex] ?? PITCH_BRIEFS[0];

  const syncUrlParams = useCallback((nextPlay: PlayId, nextPropertyIndex: number) => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    url.searchParams.set("play", nextPlay);
    if (nextPlay === "dossier") {
      url.searchParams.set("property", String(nextPropertyIndex));
    } else {
      url.searchParams.delete("property");
    }
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const playParam = params.get("play");
    if (
      playParam === "storm" ||
      playParam === "war-room" ||
      playParam === "dossier" ||
      playParam === "brief"
    ) {
      setActivePlay(playParam);
    }
    const propParam = Number(params.get("property"));
    if (
      Number.isInteger(propParam) &&
      propParam >= 0 &&
      propParam < properties.length
    ) {
      setActivePropertyIndex(propParam);
      setTimelineStep(properties[propParam].timeline.length - 1);
    }
  }, []);

  useEffect(() => {
    if (activePlay !== "dossier") return;
    const interval = setInterval(() => {
      setActivePropertyIndex((prev) => {
        const next = (prev + 1) % properties.length;
        setTimelineStep(properties[next].timeline.length - 1);
        return next;
      });
    }, 55000);
    return () => clearInterval(interval);
  }, [activePlay]);

  const handlePlaySelect = (nextPlay: PlayId) => {
    setActivePlay(nextPlay);
    syncUrlParams(nextPlay, activePropertyIndex);
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const delta = e.key === "ArrowRight" ? 1 : -1;
    const nextIdx = (idx + delta + PLAY_TABS.length) % PLAY_TABS.length;
    const nextPlay = PLAY_TABS[nextIdx];
    handlePlaySelect(nextPlay.id);
    document.getElementById(`workspace-tab-${nextPlay.id}`)?.focus();
  };

  const selectProperty = (nextIndex: number) => {
    setActivePropertyIndex(nextIndex);
    setTimelineStep(properties[nextIndex].timeline.length - 1);
    if (activePlay === "dossier") {
      syncUrlParams("dossier", nextIndex);
    }
  };

  const openDossierForProperty = (propertyIndex: number) => {
    setActivePropertyIndex(propertyIndex);
    setTimelineStep(properties[propertyIndex].timeline.length - 1);
    setActiveSubTab("Overview");
    setActivePlay("dossier");
    syncUrlParams("dossier", propertyIndex);
  };

  const handleOpenBriefModal = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-trial"));
    }
  };

  return (
    <section className="hidden md:block py-20 sm:py-24 bg-white" id="platform">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col items-start gap-6 mb-8 sm:mb-10">
          <div className="max-w-[740px] text-left">
            <h2 className="text-[32px] sm:text-[42px] lg:text-[48px] font-bold text-[#111110] tracking-[-0.03em] leading-[1.1]">
              Every roof has a timeline. Four ways crews win it early.
            </h2>
            <p className="mt-4 text-[16px] sm:text-[18px] text-[#4a4845] leading-[1.55]">
              Switch workflows to see how Depoii turns 70,000+ complete multi-decade property histories, storm tracks, and rival activity into prioritized scopes.
            </p>
          </div>

          {/* Segmented Play Switcher */}
          <div
            role="tablist"
            aria-label="Depoii workflows"
            className={`inline-flex flex-wrap items-center gap-1 p-1.5 rounded-2xl transition-colors duration-200 ${PLAY_THEME[activePlay].tray}`}
          >
            {PLAY_TABS.map((play, idx) => {
              const Icon = play.icon;
              const isSelected = activePlay === play.id;
              return (
                <button
                  key={play.id}
                  id={`workspace-tab-${play.id}`}
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="workspace-tabpanel"
                  tabIndex={isSelected ? 0 : -1}
                  type="button"
                  onClick={() => handlePlaySelect(play.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-[13px] sm:text-[13.5px] font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? "bg-[#111110] text-white"
                      : "text-white/80 hover:text-white hover:bg-white/15"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{play.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sand Architectural Tray holding borderless White Workspace */}
        <div
          className={`rounded-[24px] p-2.5 sm:p-4 transition-colors duration-200 ${PLAY_THEME[activePlay].tray}`}
        >
          <div
            data-ui
            className="rounded-2xl bg-white text-[#111110] shadow-[0_18px_48px_rgba(17,17,16,0.08)] overflow-hidden text-left"
          >
            {/* Clean SaaS Header Bar */}
            <div className="min-h-12 px-3.5 sm:px-5 py-2 bg-[#fafaf9] border-b border-black/[0.07] flex items-center justify-between gap-2 sm:gap-3 select-none">
              <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
                <DepoiiMark className="w-4 h-4 text-[#111110] shrink-0" />
                <span className="font-bold text-[13px] tracking-tight text-[#111110] truncate">
                  Depoii Archive
                </span>
                <span className="text-neutral-300 hidden sm:inline">/</span>
                <span
                  title={PLAY_TABS.find((p) => p.id === activePlay)?.label}
                  className="hidden sm:inline text-[12.5px] font-medium text-[#615d59] truncate"
                >
                  {PLAY_TABS.find((p) => p.id === activePlay)?.label}
                </span>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="hidden md:inline-flex items-center gap-1.5 text-[12px] font-medium text-[#4a4845] tabular-nums">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#16a34a]" />
                  70,412 DFW histories indexed
                </span>
                <button
                  type="button"
                  onClick={handleOpenBriefModal}
                  className="px-2.5 sm:px-3.5 py-1.5 rounded-lg bg-[#111110] hover:bg-[#2b2a28] text-white text-[11.5px] sm:text-[12px] font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <Lock className="w-3 h-3 text-neutral-300 shrink-0" />
                  <span className="sm:hidden">Build brief</span>
                  <span className="hidden sm:inline">Build territory brief</span>
                </button>
              </div>
            </div>

            {/* Workspace Body */}
            <div className="flex flex-col lg:flex-row">
              {/* Persistent Left Rail */}
              <aside className="hidden lg:flex lg:w-[224px] bg-[#fafaf9] border-r border-black/[0.07] p-4 flex-col justify-between shrink-0">
                <div className="space-y-5">
                  <nav className="space-y-1 text-[12.5px]" aria-label="Workspace workflows">
                    {PLAY_TABS.map((play) => {
                      const Icon = play.icon;
                      const active = activePlay === play.id;
                      return (
                        <button
                          key={play.id}
                          type="button"
                          onClick={() => handlePlaySelect(play.id)}
                          className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-left transition-colors cursor-pointer ${
                            active
                              ? "bg-white text-[#111110] font-semibold border border-black/[0.08]"
                              : "text-[#4a4845] hover:bg-white/60 border border-transparent"
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5 text-[#615d59] shrink-0" />
                          <span className="truncate" title={play.label}>
                            {play.label}
                          </span>
                        </button>
                      );
                    })}
                  </nav>

                  <div className="pt-4 border-t border-black/[0.07] px-1.5 space-y-2">
                    <div className="text-[12px] font-semibold text-[#615d59]">
                      Active crew sweet spot
                    </div>
                    <div className="space-y-1.5 text-[12px]">
                      <div className="flex items-center justify-between text-[#4a4845]">
                        <span>Footprint</span>
                        <span className="font-semibold text-[#111110] tabular-nums">30k–150k+</span>
                      </div>
                      <div className="flex items-center justify-between text-[#4a4845]">
                        <span>Roof age</span>
                        <span className="font-semibold text-[#111110] tabular-nums">15+ yrs</span>
                      </div>
                      <div className="flex items-center justify-between text-[#4a4845]">
                        <span>Watched jobs</span>
                        <span className="font-semibold text-[#9a3412] tabular-nums">14 campuses</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-black/[0.07] flex items-center gap-2.5 px-1">
                  <div className="w-7 h-7 rounded-full bg-[#111110] flex items-center justify-center font-bold text-[11px] text-white shrink-0">
                    DF
                  </div>
                  <div className="text-left leading-tight min-w-0">
                    <div className="text-[12px] font-semibold text-[#111110] truncate">
                      Estimating Desk
                    </div>
                    <div className="text-[11px] text-[#615d59] truncate">
                      DFW Corridors
                    </div>
                  </div>
                </div>
              </aside>

              {/* Main Canvas */}
              <div
                id="workspace-tabpanel"
                role="tabpanel"
                aria-labelledby={`workspace-tab-${activePlay}`}
                className="flex-1 flex flex-col p-4 sm:p-6 bg-white min-w-0"
              >
                {activePlay === "storm" ? (
                  /* PLAY 1: POST-STORM HIT LIST */
                  <div className="space-y-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-black/[0.07]">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full bg-[#fee2e2] text-[#991b1b] text-[11.5px] font-bold">
                            {activeStorm.hailMax}
                          </span>
                          <span className="text-[12px] font-medium text-[#615d59]">
                            {activeStorm.dateLabel} · {activeStorm.corridor}
                          </span>
                        </div>
                        <h3 className="text-[18px] sm:text-[20px] font-bold text-[#111110] tracking-tight mt-1.5">
                          Severe hail swath matched against untouched roof histories
                        </h3>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {STORM_EVENTS.map((ev, idx) => (
                          <button
                            key={ev.id}
                            type="button"
                            onClick={() => setActiveStormIndex(idx)}
                            className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold border transition-colors cursor-pointer ${
                              activeStormIndex === idx
                                ? "bg-[#111110] text-white border-[#111110]"
                                : "bg-[#fafaf9] text-[#4a4845] border-black/[0.08] hover:bg-[#f4f3ef]"
                            }`}
                          >
                            {ev.id === "n-dallas-may" ? 'May 28 · 2.25" Swath' : 'Apr 19 · 1.75" Swath'}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Funnel Strip */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-black/[0.08] rounded-xl bg-[#fafaf9] border border-black/[0.07]">
                      <div className="p-3.5">
                        <div className="text-[11.5px] text-[#615d59]">Histories indexed</div>
                        <div className="text-[20px] font-bold text-[#111110] tabular-nums mt-0.5">
                          70,412
                        </div>
                      </div>
                      <div className="p-3.5">
                        <div className="text-[11.5px] text-[#615d59]">Inside hail polygon</div>
                        <div className="text-[20px] font-bold text-[#111110] tabular-nums mt-0.5">
                          {activeStorm.insideSwath}
                        </div>
                      </div>
                      <div className="p-3.5">
                        <div className="text-[11.5px] text-[#615d59]">Matches crew sweet spot</div>
                        <div className="text-[20px] font-bold text-[#111110] tabular-nums mt-0.5">
                          {activeStorm.sweetSpotCount}
                        </div>
                      </div>
                      <div className="p-3.5 bg-[#fff5ed]">
                        <div className="text-[11.5px] font-semibold text-[#9a3412]">
                          0 post-storm work
                        </div>
                        <div className="text-[20px] font-bold text-[#9a3412] tabular-nums mt-0.5">
                          {activeStorm.untouchedCount} targets
                        </div>
                      </div>
                    </div>

                    {/* Mobile Storm Cards + Desktop Table */}
                    {activeStorm.rows.length === 0 ? (
                      <div className="rounded-xl border border-black/[0.08] bg-[#fafaf9] p-6 text-center text-[13px] text-[#4a4845]">
                        No untouched roofs matched the active corridor filter.
                      </div>
                    ) : (
                      <>
                        {/* Stacked Cards on <1024px so no column overflows */}
                        <div className="lg:hidden space-y-3">
                          {activeStorm.rows.map((row) => (
                            <div
                              key={row.address}
                              className="rounded-xl border border-black/[0.08] bg-[#fafaf9] p-3.5 space-y-2.5 text-[12.5px]"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div className="min-w-0">
                                  <div className="font-bold text-[#111110]">{row.address}</div>
                                  <div className="text-[11.5px] text-[#615d59]">
                                    {row.city} · {row.sqft} · {row.roofMeta}
                                  </div>
                                </div>
                                <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#111110] text-white font-bold text-[11.5px] tabular-nums shrink-0">
                                  Fit {row.fitScore}
                                </span>
                              </div>

                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="px-2 py-0.5 rounded-full bg-[#fee2e2] text-[#991b1b] text-[11px] font-semibold">
                                  {row.hail}
                                </span>
                                <span className="px-2 py-0.5 rounded-full bg-[#dcfce7] text-[#14532d] text-[11px] font-semibold">
                                  {row.postStormStatus}
                                </span>
                              </div>

                              <div className="pt-2 border-t border-black/[0.06] flex items-center justify-between gap-2">
                                <span className="font-bold text-[#111110] tabular-nums">
                                  Est. {row.scope}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => openDossierForProperty(row.propertyIndex)}
                                  className="text-[12px] font-semibold text-[#9a3412] hover:text-[#111110] inline-flex items-center gap-1 cursor-pointer"
                                >
                                  <span>Open history</span>
                                  <ArrowUpRight className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Desktop Full Data Table */}
                        <div className="hidden lg:block border-t border-b border-black/[0.08] overflow-x-auto">
                          <table className="w-full text-left border-collapse text-[13px]">
                            <thead>
                              <tr className="border-b border-black/[0.08] text-[12px] font-semibold text-[#615d59]">
                                <th className="py-2.5 pr-4">Fit</th>
                                <th className="py-2.5 pr-4">Commercial Property</th>
                                <th className="py-2.5 pr-4">Footprint</th>
                                <th className="py-2.5 pr-4">Roof System</th>
                                <th className="py-2.5 pr-4">Weather</th>
                                <th className="py-2.5 pr-4">Post-Storm Status</th>
                                <th className="py-2.5 pr-4 text-right">Est. Scope</th>
                                <th className="py-2.5 text-right">History</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-black/[0.06]">
                              {activeStorm.rows.map((row) => (
                                <tr
                                  key={row.address}
                                  className="hover:bg-[#fafaf9] transition-colors"
                                >
                                  <td className="py-3 pr-4">
                                    <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#111110] text-white font-bold text-[12px] tabular-nums">
                                      {row.fitScore}
                                    </span>
                                  </td>
                                  <td className="py-3 pr-4">
                                    <div className="font-bold text-[#111110]">{row.address}</div>
                                    <div className="text-[12px] text-[#615d59]">{row.city}</div>
                                  </td>
                                  <td className="py-3 pr-4 font-medium text-[#111110] tabular-nums whitespace-nowrap">
                                    {row.sqft}
                                  </td>
                                  <td className="py-3 pr-4 text-[#3a3835] whitespace-nowrap">
                                    {row.roofMeta}
                                  </td>
                                  <td className="py-3 pr-4 whitespace-nowrap">
                                    <span className="px-2 py-0.5 rounded-full bg-[#fee2e2] text-[#991b1b] text-[11.5px] font-semibold">
                                      {row.hail}
                                    </span>
                                  </td>
                                  <td className="py-3 pr-4 whitespace-nowrap">
                                    <span className="px-2 py-0.5 rounded-full bg-[#dcfce7] text-[#14532d] text-[11.5px] font-semibold">
                                      {row.postStormStatus}
                                    </span>
                                  </td>
                                  <td className="py-3 pr-4 text-right font-bold text-[#111110] tabular-nums whitespace-nowrap">
                                    {row.scope}
                                  </td>
                                  <td className="py-3 text-right whitespace-nowrap">
                                    <button
                                      type="button"
                                      onClick={() => openDossierForProperty(row.propertyIndex)}
                                      className="text-[12.5px] font-semibold text-[#9a3412] hover:text-[#111110] inline-flex items-center gap-1 cursor-pointer"
                                    >
                                      <span>Open</span>
                                      <ArrowUpRight className="w-3.5 h-3.5" />
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </>
                    )}

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12.5px] text-[#615d59]">
                      <span>
                        Ranked by your target square footage, roof age window, and open post-storm status.
                      </span>
                      <button
                        type="button"
                        onClick={handleOpenBriefModal}
                        className="font-semibold text-[#111110] hover:text-[#c2410c] cursor-pointer text-left sm:text-right"
                      >
                        Pull full {activeStorm.untouchedCount}-roof storm list
                      </button>
                    </div>
                  </div>
                ) : activePlay === "war-room" ? (
                  /* PLAY 2: COMPETITOR WAR ROOM & ACCOUNT DEFENSE */
                  <div className="space-y-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-black/[0.07]">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full bg-[#ffdec4] text-[#9a3412] text-[11.5px] font-bold tabular-nums">
                            {activeWarRoom.totalJobs30d} commercial jobs (30d)
                          </span>
                          <span className="text-[12px] font-medium text-[#615d59]">
                            Contractor work telemetry
                          </span>
                        </div>
                        <h3 className="text-[18px] sm:text-[20px] font-bold text-[#111110] tracking-tight mt-1.5">
                          Track rival contractor share &amp; defend past job campuses
                        </h3>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {WAR_ROOM_CORRIDORS.map((corridor, idx) => (
                          <button
                            key={corridor.id}
                            type="button"
                            onClick={() => setActiveWarRoomIndex(idx)}
                            className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold border transition-colors cursor-pointer ${
                              activeWarRoomIndex === idx
                                ? "bg-[#111110] text-white border-[#111110]"
                                : "bg-[#fafaf9] text-[#4a4845] border-black/[0.08] hover:bg-[#f4f3ef]"
                            }`}
                          >
                            {corridor.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                      <div className="lg:col-span-7 flex flex-col">
                        <div className="flex items-center justify-between pb-2.5 border-b border-black/[0.08]">
                          <div className="flex items-center gap-2">
                            <Radar className="w-4 h-4 text-[#111110]" />
                            <span className="text-[13.5px] font-bold text-[#111110]">
                              Rival Work Velocity · {activeWarRoom.name}
                            </span>
                          </div>
                          <span className="text-[12px] text-[#615d59]">Last 30 days</span>
                        </div>

                        <div className="divide-y divide-black/[0.06]">
                          {activeWarRoom.rivals.map((rival) => (
                            <div
                              key={rival.contractor}
                              className="py-3.5 flex items-center justify-between gap-3"
                            >
                              <div className="min-w-0">
                                <div
                                  title={rival.contractor}
                                  className="text-[13.5px] font-bold text-[#111110] truncate"
                                >
                                  {rival.contractor}
                                </div>
                                <div className="text-[12px] text-[#615d59] mt-0.5">
                                  {rival.focus} · Avg {rival.avgSqft}
                                </div>
                              </div>

                              <div className="text-right shrink-0">
                                <div className="text-[14px] font-bold text-[#111110] tabular-nums">
                                  {rival.jobs} jobs
                                </div>
                                <div
                                  className={`text-[12px] font-semibold tabular-nums ${
                                    rival.positiveShift ? "text-[#9a3412]" : "text-[#166534]"
                                  }`}
                                >
                                  {rival.shareShift}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="lg:col-span-5 space-y-3">
                        {activeWarRoom.defenseAlerts.map((alert, idx) => (
                          <div
                            key={alert.title}
                            className={`rounded-xl p-4 flex flex-col justify-between gap-3 ${
                              idx === 0
                                ? "bg-[#fbf0e9] border border-[#ffdec4]"
                                : "bg-[#fafaf9] border border-black/[0.07]"
                            }`}
                          >
                            <div>
                              <div className="flex items-center gap-1.5 text-[11.5px] font-bold text-[#9a3412]">
                                <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                                <span>{alert.priority}</span>
                              </div>
                              <p className="text-[14px] font-bold text-[#111110] mt-1.5 leading-snug">
                                {alert.title}
                              </p>
                              <p className="text-[12.5px] text-[#4a4845] mt-1.5 leading-relaxed">
                                {alert.detail}
                              </p>
                            </div>

                            <button
                              type="button"
                              onClick={handleOpenBriefModal}
                              className="self-start px-3 py-1.5 rounded-lg bg-[#111110] hover:bg-[#2b2a28] text-white text-[12px] font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5"
                            >
                              <span>{alert.actionLabel}</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : activePlay === "brief" ? (
                  /* PLAY 4: ESTIMATOR & PITCH BRIEF */
                  <div className="space-y-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-black/[0.07]">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full bg-[#dcfce7] text-[#14532d] text-[11.5px] font-bold">
                            History-Backed Brief
                          </span>
                          <span className="text-[12px] font-medium text-[#615d59]">
                            {activeBrief.address} · {activeBrief.cityStateZip}
                          </span>
                        </div>
                        <h3 className="text-[18px] sm:text-[20px] font-bold text-[#111110] tracking-tight mt-1.5">
                          Decades of building history compiled into an estimator brief &amp; pitch
                        </h3>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {PITCH_BRIEFS.map((item, idx) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setActiveBriefIndex(idx)}
                            className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold border transition-colors cursor-pointer ${
                              activeBriefIndex === idx
                                ? "bg-[#111110] text-white border-[#111110]"
                                : "bg-[#fafaf9] text-[#4a4845] border-black/[0.08] hover:bg-[#f4f3ef]"
                            }`}
                          >
                            {item.address}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                      <div className="lg:col-span-5 divide-y divide-black/[0.07] border-t border-b border-black/[0.08]">
                        {activeBrief.facts.map((fact) => (
                          <div key={fact.source} className="py-3">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[12px] font-bold text-[#111110]">
                                {fact.source}
                              </span>
                              <span className="px-2 py-0.5 rounded bg-[#f4f3ef] text-[11px] font-semibold text-[#4a4845] tabular-nums">
                                {fact.citation}
                              </span>
                            </div>
                            <p className="text-[12.5px] text-[#4a4845] mt-1 leading-snug">
                              {fact.detail}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="lg:col-span-7 rounded-xl bg-[#fafaf9] border border-black/[0.08] p-4 sm:p-5 flex flex-col justify-between">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-black/[0.07]">
                            <div className="text-[13px] font-bold text-[#111110]">
                              To: {activeBrief.recipientTitle} · {activeBrief.recipientCompany}
                            </div>
                            <div className="flex items-center gap-1 p-0.5 rounded-lg bg-white border border-black/[0.07]">
                              <button
                                type="button"
                                onClick={() => setBriefMode("outreach")}
                                className={`px-2.5 py-1 rounded-md text-[11.5px] font-semibold cursor-pointer transition-colors ${
                                  briefMode === "outreach"
                                    ? "bg-[#111110] text-white"
                                    : "text-[#4a4845] hover:text-[#111110]"
                                }`}
                              >
                                C-Suite Angle
                              </button>
                              <button
                                type="button"
                                onClick={() => setBriefMode("inspection")}
                                className={`px-2.5 py-1 rounded-md text-[11.5px] font-semibold cursor-pointer transition-colors ${
                                  briefMode === "inspection"
                                    ? "bg-[#111110] text-white"
                                    : "text-[#4a4845] hover:text-[#111110]"
                                }`}
                              >
                                Field Walk-Sheet
                              </button>
                            </div>
                          </div>

                          {briefMode === "outreach" ? (
                            <div className="mt-3.5 space-y-2.5 text-[13px] text-[#262523] leading-relaxed">
                              <div className="px-3 py-2 rounded-lg bg-white border border-black/[0.07] text-[12.5px]">
                                <span className="text-[#615d59] font-medium">Subject: </span>
                                <span className="font-semibold text-[#111110]">
                                  {activeBrief.outreachSubject}
                                </span>
                              </div>
                              {activeBrief.outreachBody.map((para, pIdx) => (
                                <p key={pIdx}>{para}</p>
                              ))}
                            </div>
                          ) : (
                            <div className="mt-3.5 space-y-2">
                              {activeBrief.inspectionPoints.map((pt, idx) => (
                                <div
                                  key={idx}
                                  className="flex items-start gap-2.5 p-3 rounded-lg bg-white border border-black/[0.07] text-[13px] text-[#262523]"
                                >
                                  <CheckCircle2 className="w-4 h-4 text-[#111110] shrink-0 mt-0.5" />
                                  <span>{pt}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="mt-4 pt-3 border-t border-black/[0.07] flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[12px] text-[#615d59]">
                            Every claim cites the building’s verified structural, roof &amp; weather timeline
                          </span>
                          <button
                            type="button"
                            onClick={handleOpenBriefModal}
                            className="px-3.5 py-1.5 rounded-lg bg-[#111110] hover:bg-[#2b2a28] text-white text-[12px] font-semibold transition-colors cursor-pointer"
                          >
                            Generate for my corridor
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* PLAY 3: COMPLETE PROPERTY HISTORY DOSSIER */
                  <div className="flex-1 flex flex-col">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-black/[0.07]">
                      <div className="flex items-center gap-3">
                        <div className="relative w-16 h-12 rounded-lg overflow-hidden border border-black/[0.08] shrink-0">
                          <Image
                            src={activeProperty.headerPhoto}
                            alt={activeProperty.name}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>

                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-[18px] sm:text-[20px] font-bold text-[#111110] tracking-tight">
                              {activeProperty.name}
                            </p>
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${activeProperty.statusTone}`}
                            >
                              {activeProperty.statusTag}
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-2 mt-0.5 text-[12px] text-[#615d59]">
                            <span className="font-semibold text-[#111110]">
                              {activeProperty.categoryTag}
                            </span>
                            <span>
                              · {activeProperty.cityStateZip} · {activeProperty.sqft} ·{" "}
                              {activeProperty.roofType}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            selectProperty(
                              (activePropertyIndex - 1 + properties.length) % properties.length
                            )
                          }
                          className="p-2 rounded-lg border border-black/[0.08] hover:bg-[#f4f3ef] text-[#4a4845] cursor-pointer"
                          aria-label="Previous building"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            selectProperty((activePropertyIndex + 1) % properties.length)
                          }
                          className="p-2 rounded-lg border border-black/[0.08] hover:bg-[#f4f3ef] text-[#4a4845] cursor-pointer"
                          aria-label="Next building"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Sub-Tabs */}
                    <div className="flex flex-wrap items-center gap-1.5 py-2.5 border-b border-black/[0.07] text-[12px]">
                      {[
                        { name: "Overview", icon: FileText },
                        { name: "Fit Breakdown", icon: SlidersHorizontal },
                        { name: "20-Yr Roof History", icon: Calendar },
                        { name: "Ownership", icon: Users },
                      ].map((tab) => {
                        const Icon = tab.icon;
                        const isActive = activeSubTab === tab.name;
                        return (
                          <button
                            key={tab.name}
                            type="button"
                            onClick={() => setActiveSubTab(tab.name)}
                            className={`flex items-center gap-1.5 px-3 py-1 rounded-md transition-colors cursor-pointer ${
                              isActive
                                ? "bg-[#111110] text-white font-semibold"
                                : "bg-[#f4f3ef] text-[#4a4845] hover:bg-[#eae8e3]"
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5 shrink-0" />
                            <span>{tab.name}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* 5 Estimator Metrics Strip */}
                    <div className="grid grid-cols-2 sm:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-black/[0.07] border-b border-black/[0.07] text-left">
                      <div className="py-2.5 sm:pr-3">
                        <div className="flex items-center gap-1.5 text-[11px] text-[#615d59]">
                          <Check className="w-3.5 h-3.5 text-[#111110]" />
                          <span>Target Fit</span>
                        </div>
                        <div className="mt-0.5 text-[16px] font-bold text-[#111110] tabular-nums">
                          {activeProperty.fitScore}/100
                        </div>
                      </div>

                      <div className="py-2.5 sm:px-3">
                        <div className="flex items-center gap-1.5 text-[11px] text-[#615d59]">
                          <Layers className="w-3.5 h-3.5 text-[#615d59]" />
                          <span>Roof Age</span>
                        </div>
                        <div
                          title={activeProperty.age}
                          className="mt-0.5 text-[14px] font-bold text-[#111110] truncate"
                        >
                          {activeProperty.age}
                        </div>
                      </div>

                      <div className="py-2.5 sm:px-3">
                        <div className="flex items-center gap-1.5 text-[11px] text-[#615d59]">
                          <CloudHail className="w-3.5 h-3.5 text-[#615d59]" />
                          <span>Weather</span>
                        </div>
                        <div
                          title={activeProperty.hailImpact}
                          className="mt-0.5 text-[14px] font-bold text-[#111110] truncate"
                        >
                          {activeProperty.hailImpact}
                        </div>
                      </div>

                      <div className="py-2.5 sm:px-3">
                        <div className="flex items-center gap-1.5 text-[11px] text-[#615d59]">
                          <Activity className="w-3.5 h-3.5 text-[#615d59]" />
                          <span>Roof Work</span>
                        </div>
                        <div
                          title={activeProperty.workStatus}
                          className="mt-0.5 text-[14px] font-bold text-[#111110] truncate"
                        >
                          {activeProperty.workStatus}
                        </div>
                      </div>

                      <div className="hidden sm:block py-2.5 sm:pl-3">
                        <div className="flex items-center gap-1.5 text-[11px] text-[#615d59]">
                          <TrendingUp className="w-3.5 h-3.5 text-[#111110]" />
                          <span>Est. Scope</span>
                        </div>
                        <div className="mt-0.5 text-[16px] font-bold text-[#111110] tabular-nums">
                          {activeProperty.replacementValue}
                        </div>
                      </div>
                    </div>

                    {/* Tab Views */}
                    {activeSubTab === "20-Yr Roof History" ? (
                      <div className="flex-1 flex flex-col gap-3 mt-3 p-4 rounded-xl bg-[#fafaf9] border border-black/[0.07]">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-black/[0.07]">
                          <div>
                            <p className="font-bold text-[14px] text-[#111110]">
                              Building &amp; Roof Lifecycle Chronology
                            </p>
                            <p className="text-[12px] text-[#615d59] mt-0.5">
                              Original construction, historical replacements, and storm exposure
                            </p>
                          </div>

                          <div className="flex items-center gap-1.5 overflow-x-auto py-1">
                            {activeProperty.timeline.map((m, mIdx) => (
                              <button
                                key={mIdx}
                                type="button"
                                onClick={() => setTimelineStep(mIdx)}
                                className={`px-2.5 py-1 rounded-md text-[11.5px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                                  timelineStep === mIdx
                                    ? "bg-[#111110] text-white border-[#111110]"
                                    : "bg-white text-[#4a4845] border-black/[0.08] hover:bg-neutral-100"
                                }`}
                              >
                                {m.year}
                              </button>
                            ))}
                          </div>
                        </div>

                        {activeProperty.timeline[timelineStep] && (
                          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
                            <div className="lg:col-span-7 bg-white rounded-xl border border-black/[0.07] p-4 flex flex-col justify-between">
                              <div>
                                <div className="flex items-center gap-2 mb-2">
                                  <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-[#f4f3ef] text-[#111110]">
                                    {activeProperty.timeline[timelineStep].badge}
                                  </span>
                                  <span className="text-[12px] font-bold text-[#111110]">
                                    {activeProperty.timeline[timelineStep].year}
                                  </span>
                                </div>

                                <p className="text-[15px] font-bold text-[#111110]">
                                  {activeProperty.timeline[timelineStep].title}
                                </p>

                                <p className="text-[12.5px] text-[#4a4845] mt-1.5 leading-relaxed">
                                  {activeProperty.timeline[timelineStep].subtitle}
                                </p>

                                <div className="grid grid-cols-2 gap-2 mt-3.5 pt-3 border-t border-black/[0.06]">
                                  {activeProperty.timeline[timelineStep].evidence.map(
                                    (ev, evIdx) => (
                                      <div
                                        key={evIdx}
                                        className={`p-2 rounded-lg text-[11.5px] ${
                                          ev.highlight
                                            ? "bg-[#fbf0e9] text-[#9a3412] font-semibold"
                                            : "bg-[#fafaf9] text-[#262523]"
                                        }`}
                                      >
                                        <div className="text-[10.5px] text-[#615d59]">
                                          {ev.label}
                                        </div>
                                        <div
                                          title={ev.value}
                                          className="font-medium text-[#111110] mt-0.5 truncate"
                                        >
                                          {ev.value}
                                        </div>
                                      </div>
                                    )
                                  )}
                                </div>
                              </div>

                              <div className="flex items-center justify-between pt-3 mt-3 border-t border-black/[0.06] text-[12px]">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setTimelineStep((prev) => Math.max(0, prev - 1))
                                  }
                                  disabled={timelineStep === 0}
                                  className="font-semibold text-[#4a4845] hover:text-[#111110] disabled:opacity-30 cursor-pointer"
                                >
                                  Earlier record
                                </button>
                                <span className="text-[#78736f] tabular-nums">
                                  {timelineStep + 1} / {activeProperty.timeline.length}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setTimelineStep((prev) =>
                                      Math.min(activeProperty.timeline.length - 1, prev + 1)
                                    )
                                  }
                                  disabled={
                                    timelineStep === activeProperty.timeline.length - 1
                                  }
                                  className="font-semibold text-[#4a4845] hover:text-[#111110] disabled:opacity-30 cursor-pointer"
                                >
                                  Next record
                                </button>
                              </div>
                            </div>

                            <div className="lg:col-span-5 bg-[#111110] text-white rounded-xl p-4 flex flex-col justify-between">
                              <div>
                                <div className="text-[11.5px] font-semibold text-[#FF9C6D] mb-2">
                                  Estimator takeaway
                                </div>
                                <p className="text-[14px] font-bold text-white leading-snug">
                                  Why this helps win the job
                                </p>
                                <p className="text-[12.5px] text-neutral-300 mt-2 leading-relaxed">
                                  {activeProperty.timeline[timelineStep].takeaway}
                                </p>
                              </div>

                              <button
                                type="button"
                                onClick={handleOpenBriefModal}
                                className="mt-4 w-full py-2.5 rounded-lg bg-white hover:bg-neutral-100 text-[#111110] font-semibold text-[12px] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                              >
                                <span>Get territory brief</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    ) : activeSubTab === "Ownership" ? (
                      <div className="flex-1 flex flex-col gap-3.5 mt-3 p-4 rounded-xl bg-[#fafaf9] border border-black/[0.07]">
                        <div className="flex items-center justify-between pb-2.5 border-b border-black/[0.06]">
                          <div>
                            <p className="font-bold text-[14px] text-[#111110]">
                              Ownership Lineage &amp; Contact Path
                            </p>
                            <p className="text-[12px] text-[#615d59]">
                              Holding entities traced through corporate transitions to active decision-makers
                            </p>
                          </div>
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white text-[#111110] border border-black/[0.07]">
                            Verified Lineage
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                          <div className="p-4 rounded-xl border border-black/[0.07] bg-white flex flex-col justify-between">
                            <div>
                              <div className="font-bold text-[14px] text-[#111110]">
                                {activeProperty.decisionMaker.company}
                              </div>
                              <div className="text-[12px] text-[#615d59] mt-0.5">
                                Target Role: {activeProperty.decisionMaker.title}
                              </div>

                              <div className="space-y-2 mt-3 pt-3 border-t border-black/[0.07] text-[12px]">
                                <div className="flex items-center justify-between">
                                  <span className="text-[#615d59] flex items-center gap-1.5">
                                    <Phone className="w-3.5 h-3.5" /> Office / Direct:
                                  </span>
                                  <span className="font-semibold text-[#111110]">
                                    {activeProperty.decisionMaker.phonePreview}
                                  </span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-[#615d59] flex items-center gap-1.5">
                                    <Mail className="w-3.5 h-3.5" /> Domain Path:
                                  </span>
                                  <span className="font-semibold text-[#111110]">
                                    {activeProperty.decisionMaker.emailPreview}
                                  </span>
                                </div>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={handleOpenBriefModal}
                              className="mt-4 w-full py-2 rounded-lg bg-[#111110] hover:bg-[#2b2a28] text-white text-center font-semibold text-[12px] transition-colors cursor-pointer"
                            >
                              Request full owner brief
                            </button>
                          </div>

                          <div className="p-4 rounded-xl border border-black/[0.07] bg-white space-y-2 text-[12px]">
                            <div className="font-semibold text-[#4a4845] mb-1">
                              Entity Transition History
                            </div>
                            <div className="py-2 border-b border-black/[0.06]">
                              <span className="text-[#78736f] text-[11px] block">
                                Portfolio Classification
                              </span>
                              <span className="font-semibold text-[#111110]">
                                {activeProperty.ownerType}
                              </span>
                            </div>
                            <div className="pt-1">
                              <span className="text-[#78736f] text-[11px] block">
                                Operating Entity Trail
                              </span>
                              <span className="font-semibold text-[#111110]">
                                {activeProperty.decisionMaker.entityTrail}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : activeSubTab === "Fit Breakdown" ? (
                      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 mt-3">
                        <div className="lg:col-span-7 p-4 rounded-xl bg-[#fafaf9] border border-black/[0.07] flex flex-col justify-between">
                          <div>
                            <div className="flex items-center gap-2 mb-3">
                              <SlidersHorizontal className="w-4 h-4 text-[#c2410c]" />
                              <p className="font-bold text-[14px] text-[#111110]">
                                Criteria Match &amp; Lifecycle Receipts
                              </p>
                            </div>
                            <div className="space-y-2.5">
                              {activeProperty.reasons.map((point, idx) => (
                                <div
                                  key={idx}
                                  className="flex items-start gap-2.5 text-[13px] text-[#262523]"
                                >
                                  <CheckCircle2 className="w-4 h-4 text-[#111110] shrink-0 mt-0.5" />
                                  <span>{point}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                          <div className="mt-4 pt-3 border-t border-black/[0.07] text-[12.5px] text-[#4a4845]">
                            <strong className="text-[#111110]">Estimator summary:</strong>{" "}
                            {activeProperty.estimatorSummary}
                          </div>
                        </div>

                        <div className="lg:col-span-5 p-4 rounded-xl bg-white border border-black/[0.07] flex flex-col justify-between">
                          <div>
                            <p className="font-bold text-[13.5px] text-[#111110] mb-3">
                              Verified History Receipts
                            </p>
                            <div className="divide-y divide-black/[0.06] text-[12px]">
                              <div className="py-2.5 flex justify-between">
                                <span className="text-[#615d59]">Building Baseline</span>
                                <span className="font-semibold text-[#111110]">
                                  {activeProperty.sqft} · Built {activeProperty.builtYear}
                                </span>
                              </div>
                              <div className="py-2.5 flex justify-between">
                                <span className="text-[#615d59]">Weather History</span>
                                <span className="font-semibold text-[#111110]">
                                  {activeProperty.hailImpact}
                                </span>
                              </div>
                              <div className="py-2.5 flex justify-between">
                                <span className="text-[#615d59]">Post-Storm Work</span>
                                <span className="font-semibold text-[#111110]">
                                  {activeProperty.workDetail}
                                </span>
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={handleOpenBriefModal}
                            className="mt-4 w-full py-2.5 rounded-lg bg-[#111110] hover:bg-[#2b2a28] text-white font-semibold text-[12px] transition-colors cursor-pointer"
                          >
                            Add corridor to brief
                          </button>
                        </div>
                      </div>
                    ) : (
                      /* Overview Tab */
                      <div className="mt-3 grid grid-cols-1 md:grid-cols-12 gap-4 flex-1">
                        <div className="md:col-span-6 lg:col-span-5 flex flex-col">
                          <div className="flex items-center justify-between pb-2 mb-2">
                            <div className="flex items-center gap-1.5">
                              <Layers className="w-3.5 h-3.5 text-[#615d59]" />
                              <span className="text-[12.5px] font-bold text-[#111110]">
                                Aerial roof inspection
                              </span>
                            </div>

                            <div className="flex items-center gap-1 text-[11px]">
                              <button
                                type="button"
                                onClick={() => setAerialView("site")}
                                className={`px-2 py-0.5 rounded cursor-pointer transition-colors ${
                                  aerialView === "site"
                                    ? "bg-[#111110] text-white font-semibold"
                                    : "text-[#615d59] hover:bg-[#f4f3ef]"
                                }`}
                              >
                                Site View
                              </button>
                              <button
                                type="button"
                                onClick={() => setAerialView("roof")}
                                className={`px-2 py-0.5 rounded cursor-pointer transition-colors ${
                                  aerialView === "roof"
                                    ? "bg-[#111110] text-white font-semibold"
                                    : "text-[#615d59] hover:bg-[#f4f3ef]"
                                }`}
                              >
                                Roof Compare
                              </button>
                            </div>
                          </div>

                          <div className="relative flex-1 min-h-[195px] rounded-xl overflow-hidden bg-neutral-100">
                            <Image
                              src={
                                aerialView === "roof"
                                  ? activeProperty.satelliteImage
                                  : activeProperty.headerPhoto
                              }
                              alt={`${activeProperty.name} aerial roof view`}
                              fill
                              sizes="(max-width: 1024px) 100vw, 760px"
                              className="object-cover"
                            />
                            <div className="absolute bottom-2 left-2 z-10 px-2 py-0.5 rounded bg-black/80 text-white text-[11px] font-medium pointer-events-none">
                              {aerialView === "roof"
                                ? "Roof Timeline Comparison"
                                : `${activeProperty.sqft} Footprint`}
                            </div>
                          </div>

                          <div className="mt-2.5 flex items-center gap-1.5 text-[11.5px] font-medium text-[#4a4845]">
                            <MapPin className="w-3.5 h-3.5 text-[#c2410c] shrink-0" />
                            <span title={activeProperty.conditionNote} className="truncate">
                              {activeProperty.conditionNote}
                            </span>
                          </div>
                        </div>

                        <div className="md:col-span-6 lg:col-span-4 flex flex-col justify-between bg-[#fafaf9] rounded-xl border border-black/[0.07] p-4">
                          <div>
                            <div className="flex items-center gap-1.5 pb-2 mb-2.5 border-b border-black/[0.06]">
                              <SlidersHorizontal className="w-3.5 h-3.5 text-[#c2410c]" />
                              <span className="text-[12.5px] font-bold text-[#111110]">
                                Qualified Fit Signals
                              </span>
                            </div>

                            <div className="space-y-2 text-left">
                              {activeProperty.reasons.map((point, idx) => (
                                <div
                                  key={idx}
                                  className="flex items-start gap-2 text-[12px] text-[#262523]"
                                >
                                  <CheckCircle2 className="w-3.5 h-3.5 text-[#111110] shrink-0 mt-0.5" />
                                  <span className="leading-snug">{point}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="mt-3 pt-3 border-t border-black/[0.06] text-left">
                            <div className="flex items-center gap-1.5 text-[11.5px] font-bold text-[#111110]">
                              <Target className="w-3.5 h-3.5 text-[#c2410c]" />
                              <span>Estimator Brief</span>
                            </div>
                            <p className="mt-1 text-[12px] text-[#4a4845] leading-relaxed">
                              {activeProperty.estimatorSummary}
                            </p>
                          </div>
                        </div>

                        <div className="hidden sm:flex md:col-span-12 lg:col-span-3 flex-col p-1 text-left">
                          <div className="flex items-center gap-1.5 pb-2 mb-2.5 border-b border-black/[0.06]">
                            <Building2 className="w-3.5 h-3.5 text-[#615d59]" />
                            <span className="text-[12.5px] font-bold text-[#111110]">
                              Building Specs
                            </span>
                          </div>

                          <div className="space-y-2.5 text-[12px] flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[#615d59]">Complex Size</span>
                              <span className="font-semibold text-[#111110] text-right">
                                {activeProperty.structure}
                              </span>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[#615d59]">Use Type</span>
                              <span className="font-semibold text-[#111110] text-right">
                                {activeProperty.buildingUse}
                              </span>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[#615d59]">Owner Type</span>
                              <span className="font-semibold text-[#111110] text-right">
                                {activeProperty.ownerType}
                              </span>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[#615d59]">Warranty</span>
                              <span className="font-semibold text-[#111110] text-right">
                                {activeProperty.warrantyStatus}
                              </span>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[#615d59]">Roof Work</span>
                              <span className="font-semibold text-[#111110] text-right">
                                {activeProperty.workStatus}
                              </span>
                            </div>
                            <div className="flex items-center justify-between pt-2 border-t border-black/[0.06]">
                              <span className="text-[#615d59]">Est. Scope</span>
                              <span className="font-bold text-[#111110] tabular-nums">
                                {activeProperty.replacementValue}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Bottom 4-Property Quick-Switch Strip */}
            <div className="hidden sm:grid bg-[#fafaf9] border-t border-black/[0.07] p-3 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {properties.map((prop, idx) => {
                const isActive = activePlay === "dossier" && idx === activePropertyIndex;
                return (
                  <button
                    key={prop.id}
                    type="button"
                    onClick={() => openDossierForProperty(idx)}
                    className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer flex items-center justify-between gap-2.5 ${
                      isActive
                        ? "bg-white border-[#111110]"
                        : "bg-white/75 border-black/[0.07] hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0">
                        <Image
                          src={prop.thumbnailPhoto}
                          alt={prop.name}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[12px] font-bold text-[#111110] truncate">
                          {prop.name}
                        </div>
                        <div className="text-[11px] text-[#615d59] truncate">
                          {prop.sqft} · {prop.roofType}
                        </div>
                      </div>
                    </div>
                    <span className="text-[12.5px] font-bold text-[#111110] shrink-0 tabular-nums">
                      {prop.replacementShort}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
