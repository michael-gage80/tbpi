"use client";

import { useState, useEffect } from "react";

const STORAGE_KEY = "tbpi_cookie_consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // localStorage is browser-only, so consent can't be read during render
    // without a hydration mismatch — this one-time mount read is the intended
    // use of an effect to sync with an external (browser) system.
    const stored = localStorage.getItem(STORAGE_KEY);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!stored) setVisible(true);
  }, []);

  function accept() {
    localStorage.setItem(STORAGE_KEY, "accepted");
    setVisible(false);
  }

  function decline() {
    localStorage.setItem(STORAGE_KEY, "declined");
    setVisible(false);
  }

  if (!visible) return null;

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
          onClick={decline}
          className="flex-1 md:flex-none h-11 rounded-full border border-brand-black px-5 text-sm font-medium hover:bg-brand-surface cursor-pointer"
        >
          Decline
        </button>
        <button
          onClick={accept}
          className="flex-1 md:flex-none h-11 rounded-full bg-brand-orange text-brand-black px-5 text-sm font-semibold hover:bg-brand-black hover:text-white cursor-pointer"
        >
          Accept
        </button>
      </div>
    </section>
  );
}
