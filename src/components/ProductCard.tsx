import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { Locale } from "@/i18n/config";
import type { Product } from "@/lib/products";

export default function ProductCard({ product, locale }: { product: Product; locale: Locale }) {
  return (
    <Link
      href={`/${locale}/products/${product.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/5 bg-ink-900 p-8 transition-colors hover:border-white/15"
    >
      <div
        className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-20 blur-3xl transition-opacity group-hover:opacity-35"
        style={{ background: product.accent }}
      />
      <div
        className="flex h-12 w-12 items-center justify-center rounded-xl font-display text-xl font-bold text-ink-950"
        style={{ background: product.accent }}
      >
        {product.name[0]}
      </div>
      <h3 className="mt-6 font-display text-2xl font-semibold text-white">{product.name}</h3>
      <p className="mt-2 text-ink-300">{product.tagline[locale]}</p>
      <span className="mt-8 inline-flex items-center gap-1 text-sm font-medium text-white group-hover:text-brand-400">
        {product.url.replace("https://", "")} <ArrowUpRight size={16} />
      </span>
    </Link>
  );
}
