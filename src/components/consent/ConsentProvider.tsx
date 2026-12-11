"use client";

import { createContext, useContext, useState, useSyncExternalStore, type ReactNode } from "react";

import type { Locale } from "@/i18n/config";

type Consent = { necessary: true; analytics: boolean };
type Preferences = Pick<Consent, "analytics">;

type ConsentContextValue = {
  locale: Locale;
  consent: Consent | null;
  ready: boolean;
  preferencesOpen: boolean;
  acceptAll: () => void;
  rejectAll: () => void;
  save: (prefs: Preferences) => void;
  openPreferences: () => void;
  closePreferences: () => void;
};

const ConsentContext = createContext<ConsentContextValue | null>(null);
const cookieName = "txc_consent";
const version = 1;
const maxAge = 180 * 24 * 60 * 60;
const changeEvent = "txc-consent-change";

function readCookie() {
  return document.cookie.split("; ").find((entry) => entry.startsWith(`${cookieName}=`))
    ?.slice(cookieName.length + 1) ?? "";
}

function parseConsent(value: string): Consent | null {
  try {
    const stored = JSON.parse(decodeURIComponent(value));
    if (stored?.version === version && stored.necessary === true && typeof stored.analytics === "boolean") {
      return { necessary: true, analytics: stored.analytics };
    }
  } catch {
    // An unreadable cookie requires a fresh choice.
  }

  return null;
}

function subscribe(listener: () => void) {
  window.addEventListener(changeEvent, listener);
  window.addEventListener("focus", listener);
  return () => {
    window.removeEventListener(changeEvent, listener);
    window.removeEventListener("focus", listener);
  };
}

export function ConsentProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const cookie = useSyncExternalStore(subscribe, readCookie, () => null);
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const [sessionChoice, setSessionChoice] = useState<Consent | null>(null);
  const consent = sessionChoice ?? (cookie ? parseConsent(cookie) : null);

  function save({ analytics }: Preferences) {
    const choice: Consent = { necessary: true, analytics };
    const value = encodeURIComponent(JSON.stringify({ version, ...choice }));
    const secure = location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${cookieName}=${value}; Max-Age=${maxAge}; Path=/; SameSite=Lax${secure}`;
    setSessionChoice(readCookie() === value ? null : choice);
    window.dispatchEvent(new Event(changeEvent));
    setPreferencesOpen(false);
  }

  return (
    <ConsentContext.Provider value={{
      locale,
      consent,
      ready: cookie !== null,
      preferencesOpen,
      acceptAll: () => save({ analytics: true }),
      rejectAll: () => save({ analytics: false }),
      save,
      openPreferences: () => setPreferencesOpen(true),
      closePreferences: () => setPreferencesOpen(false),
    }}>
      {children}
    </ConsentContext.Provider>
  );
}

export function useConsent() {
  const context = useContext(ConsentContext);
  if (!context) throw new Error("useConsent requires a ConsentProvider");
  return context;
}
