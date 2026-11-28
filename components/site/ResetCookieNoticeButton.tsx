"use client";

import { dismissCookieNotice } from "@/components/site/CookieBanner";

export function ResetCookieNoticeButton() {
  return (
    <button
      type="button"
      onClick={dismissCookieNotice}
      className="mt-1 inline-flex items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
    >
      Réafficher le bandeau cookies
    </button>
  );
}
