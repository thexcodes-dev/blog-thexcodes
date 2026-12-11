"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import Logo from "./Logo";

export default function Header({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).nav;
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const links = [
    { href: `/${locale}/products`, label: t.products },
    { href: `/${locale}/about`, label: t.about },
    { href: `/${locale}/blog`, label: t.blog },
    { href: `/${locale}/faq`, label: t.faq },
    { href: `/${locale}/contact`, label: t.contact },
  ];
  const otherLocale = locale === "pt" ? "en" : "pt";
  const switchHref = pathname.replace(/^\/(pt|en)/, `/${otherLocale}`);

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-ink-950/80 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between">
        <Link href={`/${locale}`} aria-label="TheXCodes" onClick={() => setOpen(false)}>
          <Logo className="h-7 w-auto" />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-sm font-medium transition-colors hover:text-brand-400 ${pathname.startsWith(l.href) ? "text-brand-400" : "text-ink-200"}`}
            >
              {l.label}
            </Link>
          ))}
          <Link href={switchHref} className="rounded-md border border-white/10 px-2 py-1 text-xs font-semibold uppercase text-ink-300 hover:border-brand-400 hover:text-brand-400">
            {otherLocale}
          </Link>
        </nav>

        <button className="text-ink-100 md:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-white/5 bg-ink-950 md:hidden">
          <div className="container-page flex flex-col py-2">
            {links.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-3 text-ink-100 hover:text-brand-400">
                {l.label}
              </Link>
            ))}
            <Link href={switchHref} onClick={() => setOpen(false)} className="py-3 text-sm uppercase text-ink-300">
              {otherLocale === "en" ? "English" : "Português"}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
