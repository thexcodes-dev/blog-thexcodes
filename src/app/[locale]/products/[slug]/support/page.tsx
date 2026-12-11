import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { appSupport } from "@/content/legal/app-support";
import { isLocale, locales } from "@/i18n/config";
import { company, fullAddress, mailto } from "@/lib/company";
import { getProduct, products } from "@/lib/products";

type SupportPageProps = PageProps<"/[locale]/products/[slug]/support">;

export function generateStaticParams({ params }: { params?: { locale: string } } = {}) {
  return locales.filter((locale) => !params || locale === params.locale)
    .flatMap((locale) => products.map(({ slug }) => ({ locale, slug })));
}

async function getRoute(params: SupportPageProps["params"]) {
  const { locale, slug } = await params;
  const product = getProduct(slug);
  if (!isLocale(locale) || !product) notFound();

  const title = locale === "en" ? `${product.name} Support` : `Suporte do app ${product.name}`;
  return { locale, product, title };
}

export async function generateMetadata({ params }: SupportPageProps): Promise<Metadata> {
  const { title } = await getRoute(params);
  return { title };
}

// TODO(leandro): revisar as versões mínimas de iOS e os fluxos descritos nas perguntas frequentes de cada app.
const supportedIOS = "iOS 17+";

export default async function Page({ params }: SupportPageProps) {
  const { locale, product, title } = await getRoute(params);
  const en = locale === "en";
  const emailUrl = mailto(`[${product.name}] Suporte`);
  const link = "text-brand-400 underline underline-offset-4 hover:text-brand-300";

  return (
    <article className="container-page py-14 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">{title}</h1>
        <section aria-labelledby="support-contact" className="mt-8 space-y-3 rounded-2xl border border-white/5 bg-ink-900 p-6 text-ink-200">
          <h2 id="support-contact" className="font-display text-xl font-semibold text-white">{en ? "Contact support" : "Fale com o suporte"}</h2>
          <p>{en ? "Email us at " : "Escreva para "}<a href={emailUrl} className={link}>{company.email}</a>.{" "}
            {en ? "We respond within two business days." : "Respondemos em até dois dias úteis."}
          </p>
          <p>{en ? "Supported version" : "Versão compatível"} · {supportedIOS}</p>
          <address className="text-sm not-italic text-ink-300">
            {company.legalName}<br />
            {fullAddress}<br />
            <a href={`tel:${company.phone.replace(/[^+\d]/g, "")}`} className={link}>{company.phone}</a>
          </address>
        </section>
        <section aria-labelledby="support-faq" className="mt-10">
          <h2 id="support-faq" className="font-display text-2xl font-semibold text-white">{en ? "Frequently asked questions" : "Perguntas frequentes"}</h2>
          <dl className="mt-5 space-y-3">
            {appSupport[product.slug][locale].map(({ question, answer }) => (
              <div key={question} className="rounded-2xl border border-white/5 bg-ink-900 p-5">
                <dt className="font-semibold text-white">{question}</dt>
                <dd className="mt-2 text-ink-200">{answer}</dd>
              </div>
            ))}
          </dl>
        </section>
        <Link href={`/${locale}/products/${product.slug}/privacy`} className={`mt-8 inline-block ${link}`}>
          {en ? `${product.name} Privacy Policy` : `Política de Privacidade do app ${product.name}`}
        </Link>
      </div>
    </article>
  );
}
