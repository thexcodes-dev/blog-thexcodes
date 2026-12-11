"use client";

import Link from "next/link";
import { useParams, usePathname } from "next/navigation";

export default function NotFound() {
  const { locale } = useParams();
  const pathname = usePathname();
  const isEnglish = (locale ?? pathname?.split("/")[1]) === "en";

  return (
    <section lang={isEnglish ? "en" : "pt-BR"} className="container-page grid min-h-[55vh] content-center justify-items-center gap-4 py-20 text-center">
      <span className="font-display text-6xl font-bold text-brand-400" aria-hidden="true">404</span>
      <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
        {isEnglish ? "Page not found" : "Página não encontrada"}
      </h1>
      <Link
        href={isEnglish ? "/en" : "/pt"}
        className="mt-3 rounded-lg bg-brand-400 px-4 py-2.5 font-semibold text-ink-950 hover:bg-brand-300"
      >
        {isEnglish ? "Back to home" : "Voltar ao início"}
      </Link>
    </section>
  );
}
