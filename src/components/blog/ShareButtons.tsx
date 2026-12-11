"use client";

import { Link2 } from "lucide-react";
import { useState } from "react";
import type { Locale } from "@/i18n/config";

const buttonClass =
  "inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm font-medium text-ink-100 transition-colors hover:border-brand-400/50 hover:text-brand-400";

export default function ShareButtons({ locale, title, url }: { locale: Locale; title: string; url: string }) {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "manual">("idle");
  const isEnglish = locale === "en";
  const encodedUrl = encodeURIComponent(url);
  const links = [
    { name: "X", href: `https://x.com/intent/tweet?url=${encodedUrl}&text=${encodeURIComponent(title)}` },
    { name: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}` },
    { name: "WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}` },
  ];

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("manual");
    }
  }

  return (
    <section aria-labelledby="share-title" className="border-t border-white/10 pt-6">
      <h2 id="share-title" className="mb-3 font-display text-lg font-semibold text-white">
        {isEnglish ? "Share this article" : "Compartilhe este artigo"}
      </h2>
      <div className="flex flex-wrap gap-2">
        {links.map(({ name, href }) => (
          <a key={name} href={href} target="_blank" rel="noopener noreferrer" className={buttonClass}>
            {name}
          </a>
        ))}
        <button type="button" onClick={copyLink} className={`cursor-pointer ${buttonClass}`}>
          <Link2 aria-hidden="true" className="size-4" />
          {isEnglish ? "Copy link" : "Copiar link"}
        </button>
      </div>
      <p role="status" className={copyStatus === "idle" ? "sr-only" : "mt-3 text-sm text-brand-400"}>
        {copyStatus === "copied" && (isEnglish ? "Link copied." : "Link copiado.")}
        {copyStatus === "manual" && (isEnglish ? "Select the link to copy it." : "Selecione o link para copiá-lo.")}
      </p>
      {copyStatus === "manual" && (
        <input
          aria-label={isEnglish ? "Article link" : "Link do artigo"}
          value={url}
          readOnly
          onFocus={(event) => event.currentTarget.select()}
          className="mt-2 w-full rounded-lg border border-white/10 bg-ink-900 px-3 py-2 text-sm text-white"
        />
      )}
    </section>
  );
}
