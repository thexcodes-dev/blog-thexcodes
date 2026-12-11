import Link from "next/link";
import type { Locale } from "@/i18n/config";

export default function TagChip({
  locale,
  slug,
  title,
  active = false,
}: {
  locale: Locale;
  slug?: string;
  title: string;
  active?: boolean;
}) {
  const href = `/${locale}/blog${slug ? `?tag=${encodeURIComponent(slug)}` : ""}`;

  return (
    <Link
      href={href}
      aria-current={active ? "true" : undefined}
      className={`inline-flex rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
        active
          ? "border-brand-400 bg-brand-400 text-ink-950"
          : "border-brand-400/25 bg-brand-400/5 text-brand-400 hover:border-brand-400/60 hover:bg-brand-400/10"
      }`}
    >
      {title}
    </Link>
  );
}
