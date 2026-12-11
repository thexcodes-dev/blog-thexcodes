import type { Metadata } from "next";
import { Building2, Lightbulb, ShieldCheck, Sparkles } from "lucide-react";

import { isLocale, type Locale } from "@/i18n/config";
import { company, fullAddress } from "@/lib/company";
import { Card, Eyebrow, PageHero } from "@/components/ui";

const copy = {
  pt: {
    title: "Sobre",
    hero: "Tecnologia feita no Brasil, pensada para o mundo.",
    subtitle: "A TheXCodes é uma empresa brasileira de tecnologia, fundada em 2015 em Belo Horizonte (MG), que desenvolve software sob medida e produtos digitais próprios.",
    story: [
      "Começamos como uma prestadora de serviços de desenvolvimento de software e consultoria em TI. Ao longo dos anos, acumulamos experiência construindo aplicações web, mobile e desktop para diferentes segmentos.",
      "Hoje, além de projetos sob encomenda, concentramos nossa energia em produtos digitais próprios — como a Plenavia e o Fendle — e em soluções que aplicam inteligência artificial para resolver problemas do dia a dia.",
      "Também mantemos um blog técnico, onde compartilhamos conhecimento sobre engenharia de software, carreira e tecnologia.",
    ],
    valuesTitle: "No que acreditamos",
    values: [
      { title: "Propósito", text: "Software deve resolver problemas reais de pessoas reais." },
      { title: "Privacidade", text: "Coletamos o mínimo de dados possível e tratamos tudo com transparência." },
      { title: "Qualidade", text: "Boas práticas de engenharia, do código ao suporte." },
    ],
    companyData: "Dados da empresa",
    fields: { legal: "Razão social", trade: "Nome fantasia", cnpj: "CNPJ", founded: "Fundação", address: "Endereço", email: "E-mail", phone: "Telefone" },
    founded: "29/09/2015",
  },
  en: {
    title: "About",
    hero: "Technology made in Brazil, built for the world.",
    subtitle: "TheXCodes is a Brazilian technology company founded in 2015 in Belo Horizonte, building custom software and its own digital products.",
    story: [
      "We started as a software development and IT consulting services company. Over the years we have built web, mobile and desktop applications for a wide range of industries.",
      "Today, alongside client projects, we focus on our own digital products — such as Plenavia and Fendle — and on solutions that apply artificial intelligence to everyday problems.",
      "We also run a technical blog where we share knowledge about software engineering, careers and technology.",
    ],
    valuesTitle: "What we believe",
    values: [
      { title: "Purpose", text: "Software should solve real problems for real people." },
      { title: "Privacy", text: "We collect as little data as possible and handle it transparently." },
      { title: "Quality", text: "Sound engineering practices, from code to support." },
    ],
    companyData: "Company information",
    fields: { legal: "Legal name", trade: "Trade name", cnpj: "CNPJ (company ID)", founded: "Founded", address: "Address", email: "Email", phone: "Phone" },
    founded: "September 29, 2015",
  },
};

const valueIcons = [Lightbulb, ShieldCheck, Sparkles];

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  return { title: copy[locale === "en" ? "en" : "pt"].title };
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "pt";
  const t = copy[locale];
  const rows = [
    [t.fields.legal, company.legalName],
    [t.fields.trade, company.tradeName],
    [t.fields.cnpj, company.cnpj],
    [t.fields.founded, t.founded],
    [t.fields.address, fullAddress],
    [t.fields.email, company.email],
    [t.fields.phone, company.phone],
  ];

  return (
    <>
      <PageHero eyebrow={t.title} title={t.hero} subtitle={t.subtitle} />
      <section className="container-page grid gap-12 py-16 lg:grid-cols-5">
        <div className="space-y-5 text-lg leading-relaxed text-ink-200 lg:col-span-3">
          {t.story.map((p) => <p key={p}>{p}</p>)}
        </div>
        <Card className="lg:col-span-2">
          <div className="flex items-center gap-2 text-white">
            <Building2 size={18} className="text-brand-400" />
            <h2 className="font-display font-semibold">{t.companyData}</h2>
          </div>
          <dl className="mt-5 space-y-3 text-sm">
            {rows.map(([k, v]) => (
              <div key={k}>
                <dt className="text-ink-400">{k}</dt>
                <dd className="text-ink-100">{v}</dd>
              </div>
            ))}
          </dl>
        </Card>
      </section>
      <section className="border-t border-white/5 bg-ink-900/50">
        <div className="container-page py-16">
          <Eyebrow>{t.valuesTitle}</Eyebrow>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {t.values.map((v, i) => {
              const Icon = valueIcons[i];
              return (
                <Card key={v.title}>
                  <Icon className="text-brand-400" />
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">{v.title}</h3>
                  <p className="mt-1 text-sm text-ink-300">{v.text}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
