"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getConsent, setConsent, ConsentValue } from "@/lib/cookies";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (getConsent() === null) {
      setVisible(true);
    }
  }, []);

  function handleChoice(value: ConsentValue) {
    setConsent(value);
    setVisible(false);
    if (value === "accepted") {
      window.dispatchEvent(new Event("cookie-consent-accepted"));
    }
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-banner-title"
      aria-describedby="cookie-banner-desc"
      className="fixed bottom-0 left-0 right-0 z-50 bg-noir border-t border-or/30 px-4 py-5 sm:px-6"
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
        <p id="cookie-banner-desc" className="font-body text-sm text-blanc/80 flex-1"><span id="cookie-banner-title" className="sr-only">Consentement aux cookies</span>
          Ce site utilise des cookies techniques et, avec votre consentement,
          des cookies tiers (Google Maps).{" "}
          <Link
            href="/politique-cookies"
            className="text-or underline hover:text-bois transition-colors duration-200"
          >
            En savoir plus
          </Link>
          .
        </p>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => handleChoice("refused")}
            className="font-title text-xs font-semibold uppercase tracking-widest px-5 py-2.5 border border-blanc/30 text-blanc/70 hover:border-blanc/60 hover:text-blanc transition-all duration-200 rounded-sm"
          >
            Refuser
          </button>
          <button
            onClick={() => handleChoice("accepted")}
            className="font-title text-xs font-semibold uppercase tracking-widest px-5 py-2.5 bg-or text-noir hover:bg-bois transition-all duration-200 rounded-sm"
          >
            Accepter
          </button>
        </div>
      </div>
    </div>
  );
}
