import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { LegalPage } from "@/components/legal/LegalPage";
import { appPrivacy } from "@/content/legal/app-privacy";
import { isLocale, locales } from "@/i18n/config";
import { company, fullAddress, mailto } from "@/lib/company";
import { getProduct, products } from "@/lib/products";

type PrivacyPageProps = PageProps<"/[locale]/products/[slug]/privacy">;

export function generateStaticParams({ params }: { params?: { locale: string } } = {}) {
  return locales.filter((locale) => !params || locale === params.locale)
    .flatMap((locale) => products.map(({ slug }) => ({ locale, slug })));
}

async function getRoute(params: PrivacyPageProps["params"]) {
  const { locale, slug } = await params;
  const product = getProduct(slug);
  if (!isLocale(locale) || !product) notFound();

  const title = locale === "en" ? `${product.name} Privacy Policy` : `Política de Privacidade do app ${product.name}`;
  return { locale, product, title };
}

export async function generateMetadata({ params }: PrivacyPageProps): Promise<Metadata> {
  const { title } = await getRoute(params);
  return { title };
}

export default async function Page({ params }: PrivacyPageProps) {
  const { locale, product, title } = await getRoute(params);
  const en = locale === "en";
  const email = <a href={mailto(`[${product.name}] ${en ? "Privacy" : "Privacidade"}`)}>{company.email}</a>;
  const sitePrivacy = <Link href={`/${locale}/privacy#rights`}>{en ? "data subject rights" : "direitos dos titulares"}</Link>;
  const support = <Link href={`/${locale}/products/${product.slug}/support`}>{en ? `${product.name} support` : `suporte do ${product.name}`}</Link>;

  return (
    <LegalPage locale={locale} title={title} sections={[
      {
        id: "controller",
        title: en ? "Scope and controller" : "Escopo e controladora",
        content: en
          ? <p>This policy applies to the {product.name} app. The controller is {company.legalName}, registered in Brazil under CNPJ {company.cnpj}, at {fullAddress}. Our data protection officer (DPO) can be reached at {email}.</p>
          : <p>Esta política se aplica ao app {product.name}. A controladora é {company.legalName}, CNPJ {company.cnpj}, com endereço em {fullAddress}. O contato do encarregado de dados (DPO) é {email}.</p>,
      },
      ...appPrivacy[product.slug][locale].map(({ id, title, paragraphs }) => ({
        id,
        title,
        content: paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>),
      })),
      {
        id: "rights-and-contact",
        title: en ? "Your rights, contact and changes" : "Seus direitos, contato e alterações",
        content: en
          ? <p>You can request access, correction, deletion, and exercise other {sitePrivacy} under the LGPD by contacting {email}. For app issues, visit {support}. We publish changes to this policy here with the updated date and provide notice or request renewed consent when required.</p>
          : <p>Você pode solicitar acesso, correção, exclusão e exercer os demais {sitePrivacy} previstos na LGPD pelo e-mail {email}. Para problemas com o app, acesse o {support}. Publicamos alterações nesta página com a nova data e comunicamos mudanças ou solicitamos novo consentimento quando exigido.</p>,
      },
    ]} />
  );
}
