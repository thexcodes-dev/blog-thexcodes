"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

import type { Locale } from "@/i18n/config";
import { useConsent } from "./ConsentProvider";

const copy = {
  pt: {
    title: "Cookies do site",
    description: "Usamos um cookie para lembrar sua escolha. Com sua autorização, usamos o Google Analytics para entender como o site é usado.",
    policy: "Política de Cookies",
    accept: "Aceitar todos",
    reject: "Rejeitar",
    customize: "Personalizar",
    preferences: "Preferências de cookies",
    necessary: "Necessários",
    necessaryHint: "Sempre ativos para salvar sua escolha.",
    analytics: "Analíticos (Google Analytics)",
    analyticsHint: "Ajudam a medir visitas e interações no site.",
    save: "Salvar preferências",
    cancel: "Cancelar",
  },
  en: {
    title: "Website cookies",
    description: "We use a cookie to remember your choice. With your permission, we use Google Analytics to understand how the website is used.",
    policy: "Cookie Policy",
    accept: "Accept all",
    reject: "Reject",
    customize: "Customize",
    preferences: "Cookie preferences",
    necessary: "Necessary",
    necessaryHint: "Always active to save your choice.",
    analytics: "Analytics (Google Analytics)",
    analyticsHint: "Help measure visits and interactions on the website.",
    save: "Save preferences",
    cancel: "Cancel",
  },
} satisfies Record<Locale, Record<string, string>>;

const button = "cursor-pointer rounded-lg border border-white/15 px-4 py-2 text-sm font-semibold text-white hover:border-brand-400 hover:bg-ink-800";

export function CookieBanner() {
  const { locale, ready, consent, preferencesOpen, acceptAll, rejectAll, save, openPreferences, closePreferences } = useConsent();
  const dialog = useRef<HTMLDialogElement>(null);
  const t = copy[locale];

  useEffect(() => {
    const element = dialog.current;
    if (preferencesOpen && element && !element.open) element.showModal();
    if (!preferencesOpen && element?.open) element.close();
  }, [preferencesOpen]);

  return (
    <>
      {ready && consent === null && (
        <section
          role="dialog"
          aria-label={t.title}
          className="pointer-events-none fixed inset-x-0 bottom-0 z-50 px-4 pb-4 sm:px-6 sm:pb-6"
        >
          <div className="pointer-events-auto mx-auto flex max-w-6xl flex-col items-start gap-4 rounded-2xl border border-white/10 bg-ink-900 p-4 shadow-xl sm:p-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="text-sm text-ink-200">
              <p className="font-semibold text-white">{t.title}</p>
              <p className="mt-1">{t.description}{" "}
                <Link href={`/${locale}/cookies`} className="text-brand-400 underline underline-offset-2">{t.policy}</Link>
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <button type="button" className={button} onClick={acceptAll}>{t.accept}</button>
              <button type="button" className={button} onClick={rejectAll}>{t.reject}</button>
              <button type="button" aria-haspopup="dialog" className={button} onClick={openPreferences}>{t.customize}</button>
            </div>
          </div>
        </section>
      )}

      <dialog
        ref={dialog}
        aria-labelledby="cookie-preferences-title"
        onCancel={(event) => {
          event.preventDefault();
          closePreferences();
        }}
        className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-2xl border border-white/10 bg-ink-900 p-6 text-ink-200 shadow-xl backdrop:bg-black/70"
      >
        <h2 id="cookie-preferences-title" className="font-display text-xl font-semibold text-white">{t.preferences}</h2>
        {preferencesOpen && (
          <form className="mt-5 space-y-5" onSubmit={(event) => {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            save({ analytics: form.has("analytics") });
          }}>
            <label className="flex items-center justify-between gap-4">
              <span>
                <span className="block font-semibold text-white">{t.necessary}</span>
                <span className="block text-sm">{t.necessaryHint}</span>
              </span>
              <input type="checkbox" checked disabled className="size-5 shrink-0 accent-brand-400" />
            </label>
            <label className="flex items-center justify-between gap-4">
              <span>
                <span className="block font-semibold text-white">{t.analytics}</span>
                <span className="block text-sm">{t.analyticsHint}</span>
              </span>
              <input type="checkbox" name="analytics" defaultChecked={consent?.analytics ?? false} className="size-5 shrink-0 cursor-pointer accent-brand-400" />
            </label>
            <div className="flex flex-wrap gap-2">
              <button type="submit" className={button}>{t.save}</button>
              <button type="button" className={button} onClick={closePreferences}>{t.cancel}</button>
            </div>
          </form>
        )}
      </dialog>
    </>
  );
}
