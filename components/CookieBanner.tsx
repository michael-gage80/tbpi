"use client";

import { useState, useEffect } from "react";

import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const STORAGE_KEY = "tbpi_cookie_consent";
type Choice = "accepted" | "declined";

function storedChoice(): Choice | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "accepted" || stored === "declined") return stored;
  } catch {
    // Private browsing or sandboxed frames may prevent access.
  }
  return null;
}

export function CookieBanner() {
  const [consent, setConsent] = useState<Choice | null>();

  useEffect(() => {
    // Read browser storage after hydration to keep the initial render stable.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setConsent(storedChoice());
  }, []);

  function choose(value: Choice) {
    setConsent(value);
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // Honour the choice in memory for this visit.
    }
  }

  if (consent === "accepted") {
    return (
      <>
        {/* Google tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-LHXMQ2RF68"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-LHXMQ2RF68');
          `}
        </Script>
        <Analytics />
        <SpeedInsights />
      </>
    );
  }
  if (consent !== null) return null;

  return (
    <section
      className="fixed inset-x-0 bottom-0 z-50 border-t border-black/20 bg-white px-[var(--page-gutter)] py-3 pb-[max(12px,env(safe-area-inset-bottom))] flex flex-col gap-3 md:flex-row md:items-center md:justify-between"
      aria-label="Cookie consent"
    >
      <p className="text-sm text-zinc-800 leading-relaxed">
        We use analytics cookies to understand how people use our site.{" "}
        <a
          href="/privacy"
          className="underline underline-offset-4 hover:text-brand-orange-dark"
        >
          Privacy policy
        </a>
      </p>
      <div className="flex shrink-0 gap-3">
        <button
          onClick={() => choose("declined")}
          className="flex-1 md:flex-none h-11 rounded-full border border-brand-black px-5 text-sm font-medium hover:bg-brand-surface cursor-pointer"
        >
          Decline
        </button>
        <button
          onClick={() => choose("accepted")}
          className="flex-1 md:flex-none h-11 rounded-full bg-brand-orange text-brand-black px-5 text-sm font-semibold hover:bg-brand-black hover:text-white cursor-pointer"
        >
          Accept
        </button>
      </div>
    </section>
  );
}
