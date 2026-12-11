import type { Metadata } from "next";
import { Briefcase, LifeBuoy, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";

import { isLocale, type Locale } from "@/i18n/config";
import { company, fullAddress, mailto } from "@/lib/company";
import { Card, PageHero } from "@/components/ui";

const copy = {
  pt: {
    title: "Contato", hero: "Vamos conversar.", subtitle: "Escolha o assunto e fale diretamente com a gente. Respondemos em até 2 dias úteis.",
    topics: [
      { key: "business", title: "Projetos e parcerias", text: "Desenvolvimento sob medida, consultoria ou parcerias comerciais.", subject: "Contato comercial" },
      { key: "support", title: "Suporte a produtos", text: "Ajuda com a Plenavia, o Fendle ou outro produto.", subject: "Suporte" },
      { key: "privacy", title: "Privacidade e dados (LGPD)", text: "Solicitações do titular de dados ao nosso encarregado.", subject: "Privacidade / LGPD" },
    ],
    write: "Enviar e-mail", info: "Informações", email: "E-mail", phone: "Telefone", address: "Endereço",
  },
  en: {
    title: "Contact", hero: "Let’s talk.", subtitle: "Pick a topic and reach us directly. We reply within 2 business days.",
    topics: [
      { key: "business", title: "Projects & partnerships", text: "Custom development, consulting or business partnerships.", subject: "Business inquiry" },
      { key: "support", title: "Product support", text: "Help with Plenavia, Fendle or another product.", subject: "Support" },
      { key: "privacy", title: "Privacy & data (LGPD)", text: "Data subject requests to our data protection officer.", subject: "Privacy / LGPD" },
    ],
    write: "Send email", info: "Information", email: "Email", phone: "Phone", address: "Address",
  },
};

const icons = { business: Briefcase, support: LifeBuoy, privacy: ShieldCheck };

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await params;
  return { title: copy[locale === "en" ? "en" : "pt"].title };
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "pt";
  const t = copy[locale];
  return (
    <>
      <PageHero eyebrow={t.title} title={t.hero} subtitle={t.subtitle} />
      <section className="container-page grid gap-6 py-16 lg:grid-cols-3">
        {t.topics.map((x) => {
          const Icon = icons[x.key as keyof typeof icons];
          return (
            <Card key={x.key} className="flex flex-col">
              <Icon className="text-brand-400" />
              <h2 className="mt-4 font-display text-lg font-semibold text-white">{x.title}</h2>
              <p className="mt-1 flex-1 text-sm text-ink-300">{x.text}</p>
              <a href={mailto(`[TheXCodes] ${x.subject}`)} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-400 hover:underline">
                <Mail size={16} /> {t.write}
              </a>
            </Card>
          );
        })}
        <Card className="lg:col-span-3">
          <h2 className="font-display text-lg font-semibold text-white">{t.info}</h2>
          <dl className="mt-5 grid gap-6 text-sm sm:grid-cols-3">
            <div className="flex gap-3"><Mail size={18} className="mt-0.5 text-brand-400" /><div><dt className="text-ink-400">{t.email}</dt><dd><a href={`mailto:${company.email}`} className="text-ink-50 hover:text-brand-400">{company.email}</a></dd></div></div>
            <div className="flex gap-3"><Phone size={18} className="mt-0.5 text-brand-400" /><div><dt className="text-ink-400">{t.phone}</dt><dd className="text-ink-50">{company.phone}</dd></div></div>
            <div className="flex gap-3"><MapPin size={18} className="mt-0.5 shrink-0 text-brand-400" /><div><dt className="text-ink-400">{t.address}</dt><dd className="text-ink-50">{fullAddress}</dd></div></div>
          </dl>
          <p className="mt-6 text-xs text-ink-500">{company.legalName} · CNPJ {company.cnpj}</p>
        </Card>
      </section>
    </>
  );
}
