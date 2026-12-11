import type { Metadata } from "next";

import { isLocale, type Locale } from "@/i18n/config";
import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import { Card, PageHero } from "@/components/ui";

const copy = {
  pt: {
    title: "Produtos",
    hero: "Produtos digitais com propósito.",
    subtitle: "Cada produto TheXCodes tem identidade própria e nasce para resolver um problema real. A TheXCodes é a empresa responsável pelo desenvolvimento, publicação e suporte.",
    next: "Novos produtos em breve",
    nextText: "Estamos sempre explorando novas ideias em software e inteligência artificial.",
  },
  en: {
    title: "Products",
    hero: "Purpose-driven digital products.",
    subtitle: "Each TheXCodes product has its own identity and is built to solve a real problem. TheXCodes is the company responsible for development, publishing and support.",
    next: "More products coming soon",
    nextText: "We are always exploring new ideas in software and artificial intelligence.",
  },
};

export async function generateMetadata({ params }: PageProps<"/[locale]/products">): Promise<Metadata> {
  const { locale } = await params;
  return { title: copy[locale === "en" ? "en" : "pt"].title };
}

export default async function ProductsPage({ params }: PageProps<"/[locale]/products">) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "pt";
  const t = copy[locale];
  return (
    <>
      <PageHero eyebrow={t.title} title={t.hero} subtitle={t.subtitle} />
      <section className="container-page grid gap-6 py-16 md:grid-cols-2">
        {products.map((p) => (
          <ProductCard key={p.slug} product={p} locale={locale} />
        ))}
        <Card className="border-dashed md:col-span-2">
          <p className="font-display text-lg font-semibold text-white">{t.next}</p>
          <p className="mt-1 text-sm text-ink-300">{t.nextText}</p>
        </Card>
      </section>
    </>
  );
}
