"use client";

import { useConsent } from "./ConsentProvider";

export function CookieSettingsButton({ label }: { label: string }) {
  const { openPreferences } = useConsent();

  return (
    <button type="button" aria-haspopup="dialog" onClick={openPreferences} className="cursor-pointer text-left text-sm text-ink-200 underline underline-offset-2 hover:text-brand-400">
      {label}
    </button>
  );
}
