import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { DEPOII_PRODUCTS } from "@/lib/products-data";
import {
  getAllCityHubs,
  getAllIndexableProperties,
} from "@/lib/properties-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const productUrls: MetadataRoute.Sitemap = DEPOII_PRODUCTS.map((p) => ({
    url: `${SITE_URL}${p.href}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const cityUrls: MetadataRoute.Sitemap = getAllCityHubs().map((hub) => ({
    url: `${SITE_URL}/properties/${hub.citySlug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const propertyUrls: MetadataRoute.Sitemap = getAllIndexableProperties().map(
    (prop) => ({
      url: `${SITE_URL}/properties/${prop.citySlug}/${prop.slug}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    })
  );

  return [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...productUrls,
    {
      url: `${SITE_URL}/properties`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...cityUrls,
    ...propertyUrls,
    {
      url: `${SITE_URL}/pricing`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/dfw-commercial-roofing-leads`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/hail-swath-roof-intelligence`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/commercial-property-owner-lookup`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/permit-history-commercial-roofs`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/research/dfw-commercial-roof-storm-exposure-study`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/case-studies/dfw-commercial-roofing-territory-brief`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
