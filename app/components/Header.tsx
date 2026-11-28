"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/formation-h0b0", label: "H0B0" },
  { href: "/formation-atex", label: "ATEX" },
  { href: "/formation-coordinateur-ssi", label: "Coordination SSI" },
  { href: "/formation-ssi", label: "SSI" },
  { href: "/formation-sprinkler", label: "Sprinkler" },
  { href: "/planning", label: "Planning" },
  { href: "/qui-sommes-nous", label: "À propos" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center" onClick={() => setOpen(false)}>
          <Image
            src="/images/logo-prevensia-formation.svg"
            alt="Prevensia Formation — Prévenir · Former · Protéger"
            width={200}
            height={48}
            priority
            className="h-12 w-auto sm:h-14"
          />
        </Link>

        {/* Nav desktop */}
        <nav className="hidden items-center gap-3 text-sm font-medium text-slate-700 lg:flex">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-red-700">
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Actions droite */}
        <div className="flex items-center gap-2">
          <a
            href="tel:+33189629492"
            className="hidden items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 xl:inline-flex"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.84 12 19.79 19.79 0 0 1 1.75 3.44 2 2 0 0 1 3.73 1.25h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6.1 6.1l1.08-1.07a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            01 89 62 94 92
          </a>

          <Link
            href="/dashboard"
            className="hidden rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 sm:inline-flex"
          >
            Espace client
          </Link>

          <a
            href="/formateur/dashboard"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 lg:inline-flex"
          >
            Formateur ↗
          </a>

          <a
            href="/employeur/dashboard"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 lg:inline-flex"
          >
            Employeur ↗
          </a>

          <Link
            href="/demande-devis"
            className="rounded-xl bg-red-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-800"
          >
            Devis
          </Link>

          {/* Burger mobile */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="ml-1 flex h-9 w-9 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 lg:hidden"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
          >
            {open ? (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Menu mobile déroulant */}
      {open && (
        <div className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col gap-1 text-sm font-medium text-slate-700">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 hover:bg-slate-50 hover:text-red-700"
              >
                {l.label}
              </Link>
            ))}

            <div className="my-2 border-t border-slate-100" />

            <Link
              href="/dashboard"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 hover:bg-slate-50 hover:text-red-700"
            >
              Espace client
            </Link>

            <a
              href="/formateur/dashboard"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 hover:bg-slate-50 hover:text-red-700"
            >
              Espace formateur ↗
            </a>

            <a
              href="/employeur/dashboard"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 hover:bg-slate-50 hover:text-red-700"
            >
              Espace employeur ↗
            </a>

            <div className="mt-3 flex flex-col gap-2">
              <Link
                href="/demande-devis"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center rounded-xl bg-red-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-800"
              >
                Demande de devis
              </Link>
              <a
                href="tel:+33189629492"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.84 12 19.79 19.79 0 0 1 1.75 3.44 2 2 0 0 1 3.73 1.25h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6.1 6.1l1.08-1.07a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                01 89 62 94 92
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
