"use client";

import { adsEnabled, adSlotDisplay, adsenseClientId } from "@/lib/public-config";
import { useEffect, useRef, useState } from "react";

const consentKey = "kitlume-ad-consent";

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

export const readAdConsent = () => {
  if (typeof window === "undefined") return "unknown";
  const stored = window.localStorage.getItem(consentKey);
  if (stored === "granted" || stored === "denied") return stored;
  return "unknown";
};

export const AdSlot = () => {
  const adRef = useRef<HTMLModElement>(null);
  const [granted, setGranted] = useState(false);

  useEffect(() => {
    const sync = () => setGranted(readAdConsent() === "granted");
    sync();
    window.addEventListener("kitlume-ad-consent", sync);
    return () => window.removeEventListener("kitlume-ad-consent", sync);
  }, []);

  useEffect(() => {
    const node = adRef.current;
    if (!granted || !node || node.dataset.initialized === "true") return;
    try {
      const ads = (window.adsbygoogle = window.adsbygoogle ?? []);
      ads.push({});
      node.dataset.initialized = "true";
    } catch (error) {
      console.error("AdSense could not start this placement.");
      if (error instanceof Error && process.env.NODE_ENV === "development") console.error(error.message);
    }
  }, [granted]);

  if (!adsEnabled || !granted) return null;

  return (
    <aside className="no-print my-8 min-h-[280px]" aria-label="Advertisement">
      <p className="text-center text-xs text-moss">Advertisement</p>
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={adsenseClientId}
        data-ad-slot={adSlotDisplay}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
};
