import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { company } from "@/lib/company";
import { getAllPostSlugs } from "@/lib/hygraph";

export const revalidate = 1800;

const paths = [
  "",
  "/about",
  "/products",
  "/products/plenavia",
  "/products/plenavia/privacy",
  "/products/plenavia/support",
  "/products/fendle",
  "/products/fendle/privacy",
  "/products/fendle/support",
  "/blog",
  "/faq",
  "/feedback",
  "/contact",
  "/privacy",
  "/terms",
  "/cookies",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages = paths.flatMap((path) => {
    const pt = `${company.site}/pt${path}`;
    const en = `${company.site}/en${path}`;
    return locales.map((locale) => ({
      url: locale === "pt" ? pt : en,
      alternates: { languages: { "pt-BR": pt, en } },
    }));
  });
  const slugs = await getAllPostSlugs();
  return [
    ...staticPages,
    ...slugs.map((slug) => ({ url: `${company.site}/pt/blog/${encodeURIComponent(slug)}` })),
  ];
}
