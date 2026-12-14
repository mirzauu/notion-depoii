import type { Metadata } from "next";

export const SITE_URL = "https://www.depoii.com";
export const SITE_NAME = "Depoii";
export const SITE_TITLE = "Depoii | DFW Commercial Roofing Territory Intelligence";
export const SITE_DESCRIPTION =
  "Match your commercial roofing crew to DFW buildings using complete roof lifecycle history, footprint size, storm exposure, and ownership lineage before jobs go to bid.";
export const OG_IMAGE_PATH = "/landing/hero-roof.jpg";

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQS: FAQItem[] = [
  {
    question: "How does Depoii pick buildings that fit our crew?",
    answer:
      "You set your sweet spot: target square footage, DFW corridors, and preferred roof systems like TPO, EPDM, modified bitumen, or coatings. Depoii filters out out-of-scope small retail and surfaces commercial roofs matching your crew with verified lifecycle or storm timing.",
  },
  {
    question: "How is this different from a static property list or alert feed?",
    answer:
      "Static property tools only give you a snapshot—everyone sees the same address rows with zero lifecycle urgency. Depoii tracks the complete multi-decade history of every building so you spot aging or storm-exposed roofs with zero post-storm work recorded, before jobs ever hit RFP.",
  },
  {
    question: "How do claim locks and territory locks work?",
    answer:
      "Enterprise includes 1,000 monthly credits, AI picker (10 properties per month matched to your crew), 70K+ complete building histories, hail swath alerts, a 27-day claim lock on pursued properties, the full Competitor War Room and C-suite brief suite, 10 seats, direct priority support, and 1 Exclusive Territory Lock for your corridor. Custom plans add multi-territory locks, custom credit pools, and unlimited seats.",
  },
  {
    question: "Where can commercial roofing companies get verified leads in Dallas, TX?",
    answer:
      "Depoii provides commercial roofing leads across Dallas-Fort Worth by matching commercial roof footprints with verified hail swaths, county appraisal parcel records, municipal permit history, and ownership entity lineage so roofing crews can target qualified buildings before jobs go to bid.",
  },
  {
    question: "How can I find commercial properties in Dallas that need roof rework or replacement?",
    answer:
      "Depoii surfaces Dallas commercial properties needing roof rework or replacement by crossing multi-decade roofing permit timelines with verified storm and hail exposure, highlighting aging or storm-hit commercial roofs with zero post-storm permit work recorded.",
  },
  {
    question: "Where can I look up commercial property details, roof history, and owner records in DFW?",
    answer:
      "Depoii lets you look up DFW commercial property details—including roof square footage, system type, complete municipal permit history, storm exposure, and verified ownership lineage—in one searchable territory intelligence platform.",
  },
];

export interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  imagePath?: string;
  imageAlt?: string;
  absoluteTitle?: boolean;
}

export function buildPageMetadata(input: PageMetadataInput): Metadata {
  const imagePath = input.imagePath ?? OG_IMAGE_PATH;
  const imageAlt =
    input.imageAlt ?? "Depoii Commercial Roofing Territory Intelligence";
  const type = input.type ?? "website";

  return {
    title: input.absoluteTitle ? { absolute: input.title } : input.title,
    description: input.description,
    alternates: {
      canonical: input.path,
    },
    openGraph: {
      type,
      locale: "en_US",
      url: input.path,
      siteName: SITE_NAME,
      title: input.title,
      description: input.description,
      images: [
        {
          url: imagePath,
          width: 1280,
          height: 720,
          alt: imageAlt,
        },
      ],
      ...(type === "article"
        ? {
            publishedTime: input.publishedTime,
            modifiedTime: input.modifiedTime ?? input.publishedTime,
            authors: input.authors ?? [SITE_NAME],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      images: [imagePath],
    },
  };
}

export function buildOrganizationNode(): Record<string, unknown> {
  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    email: "hello@depoii.com",
    description: SITE_DESCRIPTION,
    sameAs: ["https://app.depoii.com"],
    knowsAbout: [
      "Commercial roofing leads in Dallas-Fort Worth",
      "Commercial properties needing roof rework or replacement",
      "Dallas commercial property and appraisal parcel details",
      "Hail swath and storm roof exposure intelligence",
      "Municipal commercial roofing permit history",
      "Commercial property owner lookup",
    ],
    areaServed: {
      "@type": "Place",
      name: "Dallas-Fort Worth, North Texas",
    },
  };
}

export function buildWebSiteNode(): Record<string, unknown> {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function buildWebPageJsonLd(opts: {
  path: string;
  title: string;
  description: string;
  dateModified?: string;
  breadcrumbId?: string;
}): Record<string, unknown> {
  const fullUrl = `${SITE_URL}${opts.path === "/" ? "" : opts.path}`;
  return {
    "@type": "WebPage",
    "@id": `${fullUrl}#webpage`,
    url: fullUrl,
    name: opts.title,
    description: opts.description,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
    ...(opts.dateModified ? { dateModified: opts.dateModified } : {}),
    ...(opts.breadcrumbId ? { breadcrumb: { "@id": opts.breadcrumbId } } : {}),
  };
}

export function buildServiceJsonLd(opts: {
  path: string;
  name: string;
  description: string;
  serviceType: string;
  areaServed?: string;
}): Record<string, unknown> {
  const fullUrl = `${SITE_URL}${opts.path === "/" ? "" : opts.path}`;
  return {
    "@type": "Service",
    "@id": `${fullUrl}#service`,
    name: opts.name,
    description: opts.description,
    serviceType: opts.serviceType,
    url: fullUrl,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: {
      "@type": "Place",
      name: opts.areaServed ?? "Dallas-Fort Worth, North Texas",
    },
  };
}

export function buildArticleJsonLd(opts: {
  path: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  authorName?: string;
  imagePath?: string;
  keywords?: string[];
}): Record<string, unknown> {
  const fullUrl = `${SITE_URL}${opts.path === "/" ? "" : opts.path}`;
  const imageUrl = `${SITE_URL}${opts.imagePath ?? OG_IMAGE_PATH}`;
  return {
    "@type": "Article",
    "@id": `${fullUrl}#article`,
    headline: opts.headline,
    description: opts.description,
    mainEntityOfPage: { "@id": `${fullUrl}#webpage` },
    datePublished: opts.datePublished,
    dateModified: opts.dateModified ?? opts.datePublished,
    author: {
      "@type": "Organization",
      name: opts.authorName ?? SITE_NAME,
      url: SITE_URL,
    },
    publisher: { "@id": `${SITE_URL}/#organization` },
    image: [imageUrl],
    ...(opts.keywords && opts.keywords.length > 0
      ? { keywords: opts.keywords.join(", ") }
      : {}),
  };
}

export function buildDatasetJsonLd(opts: {
  path: string;
  name: string;
  description: string;
  spatialCoverage?: string;
  temporalCoverage?: string;
  variableMeasured?: string[];
}): Record<string, unknown> {
  const fullUrl = `${SITE_URL}${opts.path === "/" ? "" : opts.path}`;
  return {
    "@type": "Dataset",
    "@id": `${fullUrl}#dataset`,
    name: opts.name,
    description: opts.description,
    url: fullUrl,
    creator: { "@id": `${SITE_URL}/#organization` },
    spatialCoverage: {
      "@type": "Place",
      name: opts.spatialCoverage ?? "Dallas County, Texas",
    },
    ...(opts.temporalCoverage ? { temporalCoverage: opts.temporalCoverage } : {}),
    ...(opts.variableMeasured ? { variableMeasured: opts.variableMeasured } : {}),
  };
}

export function buildBreadcrumbListJsonLd(
  items: { name: string; path: string }[],
  pathForId = "/"
): Record<string, unknown> {
  const fullUrl = `${SITE_URL}${pathForId === "/" ? "" : pathForId}`;
  return {
    "@type": "BreadcrumbList",
    "@id": `${fullUrl}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "/" : item.path}`,
    })),
  };
}

export function buildPropertyPlaceJsonLd(opts: {
  path: string;
  name: string;
  streetAddress: string;
  city: string;
  state?: string;
  county?: string;
  grossSqFt?: number;
  cadRecordUrl?: string;
}): Record<string, unknown> {
  const fullUrl = `${SITE_URL}${opts.path === "/" ? "" : opts.path}`;
  return {
    "@type": "Place",
    "@id": `${fullUrl}#place`,
    name: opts.name,
    url: fullUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: opts.streetAddress,
      addressLocality: opts.city,
      addressRegion: opts.state ?? "TX",
      addressCountry: "US",
    },
    ...(opts.county
      ? {
          containedInPlace: {
            "@type": "AdministrativeArea",
            name: `${opts.county}, Texas`,
          },
        }
      : {}),
    ...(opts.grossSqFt
      ? {
          additionalProperty: [
            {
              "@type": "PropertyValue",
              name: "Gross Building Area",
              value: opts.grossSqFt,
              unitCode: "FTK",
              unitText: "sq ft",
            },
          ],
        }
      : {}),
    ...(opts.cadRecordUrl ? { sameAs: [opts.cadRecordUrl] } : {}),
  };
}

export function buildFaqPageJsonLd(
  faqs: FAQItem[],
  pathForId = "/"
): Record<string, unknown> {
  const baseUrl = `${SITE_URL}${pathForId === "/" ? "" : pathForId}`;
  return {
    "@type": "FAQPage",
    "@id": `${baseUrl}#faq`,
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function composeJsonLdGraph(
  nodes: Record<string, unknown>[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}

export function getLandingJsonLd() {
  return composeJsonLdGraph([
    buildOrganizationNode(),
    buildWebSiteNode(),
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#software`,
      name: SITE_NAME,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
      offers: [
        {
          "@type": "Offer",
          name: "Enterprise",
          price: "1299",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          url: `${SITE_URL}/pricing`,
        },
        {
          "@type": "Offer",
          name: "Custom",
          availability: "https://schema.org/InStock",
          url: `${SITE_URL}/pricing`,
        },
      ],
    },
    buildFaqPageJsonLd(FAQS, "/"),
  ]);
}
