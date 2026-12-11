import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Inter, Space_Grotesk } from "next/font/google";
import "../globals.css";

import { isLocale, locales } from "@/i18n/config";
import { company } from "@/lib/company";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Analytics, ConsentProvider, CookieBanner } from "@/components/consent";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const description =
    locale === "en"
      ? "TheXCodes is a Brazilian technology company focused on software engineering, digital products and artificial intelligence."
      : "A TheXCodes é uma empresa brasileira de tecnologia focada em engenharia de software, produtos digitais e inteligência artificial.";
  return {
    metadataBase: new URL(company.site),
    title: { default: "TheXCodes · Software Engineering & Digital Products", template: "%s · TheXCodes" },
    description,
    icons: { icon: "/thexcodes-192x192.png", apple: "/thexcodes-180x180.png" },
    alternates: { languages: { "pt-BR": "/pt", en: "/en" } },
    openGraph: { siteName: "TheXCodes", locale: locale === "en" ? "en_US" : "pt_BR", type: "website", description },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html lang={locale === "en" ? "en" : "pt-BR"} className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <ConsentProvider locale={locale}>
          <Header locale={locale} />
          <main className="flex-1">{children}</main>
          <Footer locale={locale} />
          <CookieBanner />
          <Analytics />
        </ConsentProvider>
      </body>
    </html>
  );
}
