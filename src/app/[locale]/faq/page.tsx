import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

import { isLocale, type Locale } from "@/i18n/config";
import { company } from "@/lib/company";
import { PageHero } from "@/components/ui";

type QA = { q: string; a: string };
const copy: Record<Locale, { title: string; hero: string; subtitle: string; groups: { name: string; items: QA[] }[]; more: string; moreLink: string }> = {
  pt: {
    title: "FAQ",
    hero: "Perguntas frequentes",
    subtitle: "Respostas rápidas sobre a TheXCodes, nossos produtos e privacidade.",
    groups: [
      {
        name: "Empresa",
        items: [
          { q: "O que é a TheXCodes?", a: `A TheXCodes (${company.legalName}, CNPJ ${company.cnpj}) é uma empresa brasileira de tecnologia, sediada em Belo Horizonte (MG), que desenvolve software sob medida e produtos digitais próprios.` },
          { q: "Vocês desenvolvem projetos para outras empresas?", a: "Sim. Atuamos com desenvolvimento web, mobile e desktop, consultoria em tecnologia e soluções com inteligência artificial. Entre em contato para conversarmos sobre o seu projeto." },
          { q: "O blog ainda existe?", a: "Sim! O blog continua ativo em /blog, com artigos sobre engenharia de software, carreira e tecnologia." },
        ],
      },
      {
        name: "Produtos",
        items: [
          { q: "Quais produtos a TheXCodes oferece?", a: "Atualmente a Plenavia, companheira para percepção natural da fertilidade baseada no Método Billings, e o Fendle, ferramentas com IA para crescimento profissional e carreira." },
          { q: "Como obtenho suporte para um aplicativo?", a: "Cada produto tem uma página de suporte própria, acessível pela página do produto. Você também pode escrever para nosso e-mail informando o nome do app." },
          { q: "Como funcionam assinaturas e reembolsos em apps iOS?", a: "Compras feitas na App Store são processadas pela Apple. Assinaturas podem ser gerenciadas e canceladas em Ajustes > [seu nome] > Assinaturas, e reembolsos são solicitados em reportaproblem.apple.com." },
        ],
      },
      {
        name: "Privacidade",
        items: [
          { q: "Vocês vendem meus dados?", a: "Não. Não vendemos dados pessoais. Coletamos apenas o necessário para o funcionamento dos serviços, conforme a LGPD." },
          { q: "Como exerço meus direitos previstos na LGPD?", a: `Envie um e-mail para ${company.email} solicitando acesso, correção, portabilidade ou exclusão dos seus dados. Respondemos em até 15 dias.` },
          { q: "Como altero minhas preferências de cookies?", a: "Use o link “Preferências de cookies” no rodapé do site a qualquer momento." },
        ],
      },
    ],
    more: "Não encontrou o que procurava?",
    moreLink: "Fale conosco",
  },
  en: {
    title: "FAQ",
    hero: "Frequently asked questions",
    subtitle: "Quick answers about TheXCodes, our products and privacy.",
    groups: [
      {
        name: "Company",
        items: [
          { q: "What is TheXCodes?", a: `TheXCodes (${company.legalName}, CNPJ ${company.cnpj}) is a Brazilian technology company based in Belo Horizonte that builds custom software and its own digital products.` },
          { q: "Do you build projects for other companies?", a: "Yes. We work on web, mobile and desktop development, technology consulting and AI solutions. Get in touch to talk about your project." },
          { q: "Is the blog still around?", a: "Yes! The blog is still active at /blog, with articles (in Portuguese) about software engineering, careers and technology." },
        ],
      },
      {
        name: "Products",
        items: [
          { q: "Which products does TheXCodes offer?", a: "Currently Plenavia, a natural fertility awareness companion based on the Billings Method, and Fendle, AI-powered tools for professional growth and career development." },
          { q: "How do I get support for an app?", a: "Each product has its own support page, linked from the product page. You can also email us with the app name." },
          { q: "How do iOS subscriptions and refunds work?", a: "App Store purchases are processed by Apple. Subscriptions can be managed or cancelled in Settings > [your name] > Subscriptions, and refunds are requested at reportaproblem.apple.com." },
        ],
      },
      {
        name: "Privacy",
        items: [
          { q: "Do you sell my data?", a: "No. We do not sell personal data. We only collect what is needed to run our services, in compliance with Brazil’s LGPD." },
          { q: "How do I exercise my data rights?", a: `Email ${company.email} to request access, correction, portability or deletion of your data. We reply within 15 days.` },
          { q: "How do I change my cookie preferences?", a: "Use the “Cookie preferences” link in the site footer at any time." },
        ],
      },
    ],
    more: "Didn’t find what you were looking for?",
    moreLink: "Contact us",
  },
};

export async function generateMetadata({ params }: PageProps<"/[locale]/faq">): Promise<Metadata> {
  const { locale } = await params;
  return { title: copy[locale === "en" ? "en" : "pt"].hero };
}

export default async function FaqPage({ params }: PageProps<"/[locale]/faq">) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "pt";
  const t = copy[locale];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.groups.flatMap((g) => g.items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } }))),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero eyebrow={t.title} title={t.hero} subtitle={t.subtitle} />
      <section className="container-page max-w-3xl space-y-12 py-16">
        {t.groups.map((g) => (
          <div key={g.name}>
            <h2 className="font-display text-xl font-semibold text-white">{g.name}</h2>
            <div className="mt-4 divide-y divide-white/5 rounded-2xl border border-white/5 bg-ink-900">
              {g.items.map((i) => (
                <details key={i.q} className="group p-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-ink-50">
                    {i.q}
                    <ChevronDown size={18} className="shrink-0 text-ink-400 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-ink-300">{i.a}</p>
                </details>
              ))}
            </div>
          </div>
        ))}
        <p className="text-ink-300">
          {t.more}{" "}
          <Link href={`/${locale}/contact`} className="font-medium text-brand-400 hover:underline">{t.moreLink}</Link>
        </p>
      </section>
    </>
  );
}
