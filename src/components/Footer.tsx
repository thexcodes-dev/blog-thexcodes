import Link from "next/link";
import { Mail } from "lucide-react";

import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { company } from "@/lib/company";
import { products } from "@/lib/products";
import Logo from "./Logo";
import { CookieSettingsButton } from "./consent";

export default function Footer({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const t = d.footer;
  const year = new Date().getFullYear();
  const l = (p: string) => `/${locale}${p}`;

  const columns = [
    { title: d.nav.products, links: products.map((p) => ({ href: l(`/products/${p.slug}`), label: p.name })) },
    {
      title: t.company,
      links: [
        { href: l("/about"), label: d.nav.about },
        { href: l("/blog"), label: d.nav.blog },
        { href: l("/contact"), label: d.nav.contact },
      ],
    },
    {
      title: t.support,
      links: [
        { href: l("/faq"), label: d.nav.faq },
        { href: l("/feedback"), label: t.feedback },
      ],
    },
    {
      title: t.legal,
      cookieSettings: true,
      links: [
        { href: l("/privacy"), label: t.privacy },
        { href: l("/terms"), label: t.terms },
        { href: l("/cookies"), label: t.cookies },
      ],
    },
  ];

  return (
    <footer className="border-t border-white/5 bg-ink-900">
      <div className="container-page grid gap-10 py-14 md:grid-cols-6">
        <div className="md:col-span-2">
          <Logo className="h-8 w-auto" />
          <p className="mt-4 max-w-xs text-sm text-ink-300">{t.tagline}</p>
          <div className="mt-5 flex gap-4 text-ink-300">
            <a href={`mailto:${company.email}`} aria-label="E-mail" className="hover:text-brand-400"><Mail size={20} /></a>
            <a href={company.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-brand-400"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg></a>
          </div>
        </div>
        {columns.map((c) => (
          <div key={c.title}>
            <h3 className="text-sm font-semibold text-white">{c.title}</h3>
            <ul className="mt-4 space-y-2">
              {c.links.map((x) => (
                <li key={x.href}><Link href={x.href} className="text-sm text-ink-300 hover:text-brand-400">{x.label}</Link></li>
              ))}
              {c.cookieSettings && <li><CookieSettingsButton label={t.cookieSettings} /></li>}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/5">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-ink-400 md:flex-row md:items-center md:justify-between">
          <p>© {year} {company.legalName} · {t.cnpj} {company.cnpj} · {t.rights}</p>
          <p>{company.address.city} – {company.address.state}, {company.address.country}</p>
        </div>
      </div>
    </footer>
  );
}
