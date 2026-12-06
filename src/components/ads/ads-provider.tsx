"use client";

import { adsEnabled, adsenseClientId } from "@/lib/public-config";
import Script from "next/script";
import { useEffect, useState, type ReactNode } from "react";

const consentKey = "kitlume-ad-consent";

type Consent = "granted" | "denied" | "unknown";

const readConsent = (): Consent => {
  const stored = window.localStorage.getItem(consentKey);
  if (stored === "granted" || stored === "denied") return stored;
  return "unknown";
};

export const AdsProvider = ({ children }: { children: ReactNode }) => {
  const [consent, setConsent] = useState<Consent>("unknown");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setConsent(readConsent());
    setReady(true);
  }, []);

  const handleChoice = (value: Exclude<Consent, "unknown">) => {
    window.localStorage.setItem(consentKey, value);
    setConsent(value);
    window.dispatchEvent(new Event("kitlume-ad-consent"));
  };

  if (!adsEnabled) return children;

  return (
    <>
      {children}
      {consent === "granted" ? (
        <Script
          id="adsense-script"
          async
          strategy="afterInteractive"
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClientId}`}
          crossOrigin="anonymous"
        />
      ) : null}
      {ready && consent === "unknown" ? (
        <div className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-line bg-card px-4 py-4 shadow-lg" role="dialog" aria-label="Advertising consent">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-6 text-moss">
              Guides and examples can show an ad. Resume, letter, and invoice editors stay clear, and what you type is not sent to the ad network.
            </p>
            <div className="flex shrink-0 gap-2">
              <button type="button" className="rounded-lg border border-line px-4 py-2 text-sm font-semibold text-ink" onClick={() => handleChoice("denied")}>
                No thanks
              </button>
              <button type="button" className="rounded-lg bg-mint px-4 py-2 text-sm font-semibold text-white hover:bg-mint-deep" onClick={() => handleChoice("granted")}>
                Allow ads
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
};
