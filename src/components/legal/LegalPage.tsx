import type { ReactNode } from "react";

import type { Locale } from "@/i18n/config";

export type LegalSection = {
  id: string;
  title: string;
  content: ReactNode;
};

export function LegalPage({ locale, title, sections }: {
  locale: Locale;
  title: string;
  sections: LegalSection[];
}) {
  const en = locale === "en";

  return (
    <article className="container-page py-14 sm:py-20">
      <header className="mx-auto max-w-3xl">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">{title}</h1>
        <p className="mt-4 text-sm text-ink-300">
          {en ? "Last updated and effective " : "Atualização e início da vigência em "}
          <time dateTime="2026-12-11">{en ? "December 11, 2026" : "11/12/2026"}</time>
        </p>
        {en && <p className="mt-2 text-sm text-ink-300">If there is any inconsistency, the Portuguese version prevails.</p>}
      </header>
      <nav aria-label={en ? "Table of contents" : "Índice"} className="mx-auto my-8 max-w-3xl rounded-2xl border border-white/5 bg-ink-900 p-6">
        <h2 className="font-display text-lg font-semibold text-white">{en ? "Contents" : "Índice"}</h2>
        <ul className="mt-3 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
          {sections.map(({ id, title }) => (
            <li key={id}><a href={`#${id}`} className="text-brand-400 underline-offset-4 hover:underline">{title}</a></li>
          ))}
        </ul>
      </nav>
      <div className="prose prose-invert mx-auto max-w-3xl text-ink-200 prose-headings:font-display prose-headings:text-white prose-a:text-brand-400">
        {sections.map(({ id, title, content }) => (
          <section key={id} aria-labelledby={id}>
            <h2 id={id} className="scroll-mt-24">{title}</h2>
            {content}
          </section>
        ))}
      </div>
    </article>
  );
}
