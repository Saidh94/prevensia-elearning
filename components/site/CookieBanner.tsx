"use client";

import Link from "next/link";
import { useState } from "react";

const STORAGE_KEY = "prevensia-cookie-notice";
const NOTICE_VERSION = "v2"; // incrémenter si la politique change
const EXPIRY_MONTHS = 13; // CNIL : re-afficher après 13 mois

function isNoticeStillValid(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return false;
    const { version, timestamp } = JSON.parse(raw) as { version: string; timestamp: number };
    if (version !== NOTICE_VERSION) return false;
    const expiryMs = EXPIRY_MONTHS * 30 * 24 * 60 * 60 * 1000;
    return Date.now() - timestamp < expiryMs;
  } catch {
    return false;
  }
}

export function dismissCookieNotice() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
  // Recharge la page pour ré-afficher la bannière (accessible depuis la politique de confidentialité)
  window.location.reload();
}

export default function CookieBanner() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    return !isNoticeStillValid();
  });

  function handleDismiss() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ version: NOTICE_VERSION, timestamp: Date.now() })
      );
    } catch {
      // localStorage indisponible (navigation privée, quota) : on ferme quand même
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Information sur les cookies"
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200 bg-white/95 px-4 py-5 shadow-[0_-4px_24px_rgba(0,0,0,0.08)] backdrop-blur-sm sm:px-6"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Texte informatif */}
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-slate-900">
            Cookies et vie privée
          </p>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            Ce site utilise uniquement des cookies techniques indispensables à
            son fonctionnement (maintien de session, sécurité). Aucun cookie
            publicitaire ni traceur tiers n&apos;est déposé.{" "}
            <Link
              href="/politique-confidentialite"
              className="underline underline-offset-2 hover:text-slate-900"
            >
              En savoir plus
            </Link>
          </p>
        </div>

        {/* Un seul bouton : J'ai compris (CNIL : pas de consentement nécessaire pour cookies strictement nécessaires) */}
        <div className="flex shrink-0">
          <button
            type="button"
            onClick={handleDismiss}
            className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
          >
            J&apos;ai compris
          </button>
        </div>
      </div>
    </div>
  );
}
