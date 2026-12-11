"use client";

import Script from "next/script";
import { useLayoutEffect } from "react";

import { useConsent } from "./ConsentProvider";

const measurementId = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS?.trim();
const denied = {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
} as const;

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

let configured = false;

function clearAnalyticsCookies() {
  const cookies = document.cookie.split(";").map((entry) => entry.trim().split("=")[0]);
  for (const name of cookies) {
    if (!name.startsWith("_ga")) continue;

    const expired = `${name}=; Max-Age=0; Path=/`;
    document.cookie = expired;

    const labels = location.hostname.split(".");
    for (let index = 0; index < labels.length - 1; index++) {
      const domain = labels.slice(index).join(".");
      document.cookie = `${expired}; Domain=${domain}`;
    }
  }
}

export function Analytics() {
  const { consent, ready } = useConsent();
  const allowed = consent?.analytics === true;

  useLayoutEffect(() => {
    if (!ready) return;
    if (!measurementId) {
      if (!allowed) clearAnalyticsCookies();
      return;
    }

    const analyticsWindow: AnalyticsWindow = window;
    const disableKey = `ga-disable-${measurementId}`;
    if (!analyticsWindow.gtag) {
      const dataLayer = (analyticsWindow.dataLayer ??= []);
      analyticsWindow.gtag = function gtag() {
        dataLayer.push(arguments);
      };
      analyticsWindow.gtag("consent", "default", denied);
    }

    if (!allowed) {
      analyticsWindow.gtag("consent", "update", denied);
      Object.assign(analyticsWindow, { [disableKey]: true });
      clearAnalyticsCookies();
      return;
    }

    Object.assign(analyticsWindow, { [disableKey]: false });
    analyticsWindow.gtag("consent", "update", { ...denied, analytics_storage: "granted" });
    if (!configured) {
      analyticsWindow.gtag("js", new Date());
      analyticsWindow.gtag("config", measurementId, {
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
      });
      configured = true;
    }
  }, [allowed, ready]);

  if (!measurementId || !allowed) return null;

  return (
    <Script
      id="google-analytics"
      src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`}
      strategy="afterInteractive"
    />
  );
}
