import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, LifeBuoy, ShieldCheck } from "lucide-react";

import { isLocale, locales, type Locale } from "@/i18n/config";
import { company } from "@/lib/company";
import { getProduct, products } from "@/lib/products";
import { ButtonLink, Card, Eyebrow } from "@/components/ui";

const copy = {
  pt: { features: "Destaques", visit: "Visitar site", support: "Suporte", privacy: "Privacidade", developer: "Desenvolvido por", supportText: "Dúvidas, problemas ou sugestões? Fale com a nossa equipe.", privacyText: "Saiba como tratamos e protegemos seus dados neste aplicativo." },
  en: { features: "Highlights", visit: "Visit website", support: "Support", privacy: "Privacy", developer: "Developed by", supportText: "Questions, issues or suggestions? Talk to our team.", privacyText: "Learn how we handle and protect your data in this app." },
};

export function generateStaticParams() {
  return locales.flatMap((locale) => products.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/products/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return { title: product.name, description: product.tagline[locale === "en" ? "en" : "pt"] };
}

export default async function ProductPage({ params }: PageProps<"/[locale]/products/[slug]">) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : "pt";
  const product = getProduct(slug);
  if (!product) notFound();
  const t = copy[locale];

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[40rem] -translate-x-1/2 rounded-full opacity-20 blur-3xl" style={{ background: product.accent }} />
        <div className="container-page relative py-20 sm:py-28">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl font-display text-3xl font-bold text-ink-950" style={{ background: product.accent }}>
            {product.name[0]}
          </div>
          <h1 className="mt-6 font-display text-5xl font-bold text-white">{product.name}</h1>
          <p className="mt-3 text-xl text-ink-200">{product.tagline[locale]}</p>
          <p className="mt-6 max-w-2xl text-ink-300">{product.description[locale]}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={product.url} target="_blank" rel="noopener noreferrer">
              {t.visit} <ArrowUpRight size={16} />
            </ButtonLink>
            <ButtonLink href={`/${locale}/products/${product.slug}/support`} variant="ghost">
              {t.support}
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="container-page py-16">
        <Eyebrow>{t.features}</Eyebrow>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {product.features[locale].map((f) => (
            <li key={f} className="flex items-center gap-3 rounded-xl border border-white/5 bg-ink-900 p-4 text-ink-100">
              <Check size={18} className="shrink-0 text-brand-400" /> {f}
            </li>
          ))}
        </ul>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Card>
            <LifeBuoy className="text-brand-400" />
            <h2 className="mt-4 font-display text-xl font-semibold text-white">{t.support}</h2>
            <p className="mt-1 text-sm text-ink-300">{t.supportText}</p>
            <ButtonLink href={`/${locale}/products/${product.slug}/support`} variant="ghost" className="mt-5">{t.support}</ButtonLink>
          </Card>
          <Card>
            <ShieldCheck className="text-brand-400" />
            <h2 className="mt-4 font-display text-xl font-semibold text-white">{t.privacy}</h2>
            <p className="mt-1 text-sm text-ink-300">{t.privacyText}</p>
            <ButtonLink href={`/${locale}/products/${product.slug}/privacy`} variant="ghost" className="mt-5">{t.privacy}</ButtonLink>
          </Card>
        </div>

        <p className="mt-12 text-sm text-ink-400">
          {t.developer} {company.legalName} · CNPJ {company.cnpj}
        </p>
      </section>
    </>
  );
}
