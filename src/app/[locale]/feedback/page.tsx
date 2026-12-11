import type { Metadata } from "next";

import { isLocale, type Locale } from "@/i18n/config";
import FeedbackForm from "@/components/FeedbackForm";
import { PageHero } from "@/components/ui";

const copy = {
  pt: { title: "Feedback", hero: "Sua opinião constrói nossos produtos.", subtitle: "Sugestões, problemas ou elogios sobre a TheXCodes, a Plenavia ou o Fendle — lemos todas as mensagens." },
  en: { title: "Feedback", hero: "Your feedback shapes our products.", subtitle: "Suggestions, issues or praise about TheXCodes, Plenavia or Fendle — we read every message." },
};

export async function generateMetadata({ params }: PageProps<"/[locale]/feedback">): Promise<Metadata> {
  const { locale } = await params;
  return { title: copy[locale === "en" ? "en" : "pt"].title };
}

export default async function FeedbackPage({ params }: PageProps<"/[locale]/feedback">) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "pt";
  const t = copy[locale];
  return (
    <>
      <PageHero eyebrow={t.title} title={t.hero} subtitle={t.subtitle} />
      <section className="container-page max-w-2xl py-16">
        <FeedbackForm locale={locale} />
      </section>
    </>
  );
}
