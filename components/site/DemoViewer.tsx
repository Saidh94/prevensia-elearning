"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { BFPrice } from "@/components/site/BFPrice";

export type DemoChapter = {
  id: string;
  title: string;
  intro: string;
  content: string[];
  keyPoints: string[];
  legalRefs?: string[];
  imagePath?: string;
  imageAlt?: string;
};

type Props = {
  formationTitle: string;
  formationSubtitle: string;
  chapters: DemoChapter[];
  priceOriginal: number;
  inscriptionUrl: string;
  devisUrl: string;
  badge: string;
  norm: string;
};

export function DemoViewer({
  formationTitle,
  formationSubtitle,
  chapters,
  priceOriginal,
  inscriptionUrl,
  devisUrl,
  badge,
  norm,
}: Props) {
  const [current, setCurrent] = useState(0); // 0..chapters.length = paywall
  const total = chapters.length;
  const chapter = chapters[current];
  const isPaywall = current >= total;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="border-b border-slate-200 bg-white px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="rounded-lg bg-red-100 px-2.5 py-1 text-xs font-bold uppercase tracking-widest text-red-700">
              {badge} — Démo
            </span>
            <span className="hidden text-sm text-slate-500 sm:block">{norm}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            {!isPaywall && (
              <span className="font-medium text-slate-700">
                Chapitre {current + 1} / {total}
              </span>
            )}
            <Link href={inscriptionUrl} className="ml-4 rounded-lg bg-red-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-red-700 transition-colors">
              Accéder au cours complet
            </Link>
          </div>
        </div>
      </div>

      {/* Barre de progression */}
      <div className="bg-white border-b border-slate-100">
        <div className="mx-auto max-w-4xl px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            {chapters.map((ch, i) => (
              <div key={ch.id} className="flex items-center gap-2">
                <button
                  onClick={() => { if (i <= current || i < total) setCurrent(i); }}
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                    i < current
                      ? "bg-green-100 text-green-700"
                      : i === current
                      ? "bg-red-600 text-white"
                      : "bg-slate-100 text-slate-400 cursor-not-allowed"
                  }`}
                >
                  {i < current ? "✓" : i + 1}
                </button>
                <span className={`hidden text-xs sm:block ${i === current ? "font-semibold text-slate-900" : i < current ? "text-slate-500" : "text-slate-300"}`}>
                  {ch.title.replace(/^\d+\.\s*/, "")}
                </span>
                {i < chapters.length - 1 && (
                  <div className={`h-px w-6 ${i < current ? "bg-green-300" : "bg-slate-200"}`} />
                )}
              </div>
            ))}
            {/* Cadenas pour la suite */}
            <div className="flex items-center gap-2">
              <div className={`flex h-7 w-7 items-center justify-center rounded-full text-xs ${isPaywall ? "bg-red-600 text-white" : "bg-slate-100 text-slate-400"}`}>
                🔒
              </div>
              <span className="hidden text-xs text-slate-300 sm:block">Suite du cours</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">

        {/* Titre de la formation */}
        {current === 0 && !isPaywall && (
          <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-6">
            <h1 className="text-2xl font-bold text-slate-900">{formationTitle}</h1>
            <p className="mt-2 text-sm leading-6 text-slate-600">{formationSubtitle}</p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-amber-50 border border-amber-200 px-4 py-2 text-sm text-amber-800">
              <span>⚡</span>
              <span>Vous consultez une démo gratuite — 2 chapitres sur {total + 4} environ. Accès complet après inscription.</span>
            </div>
          </div>
        )}

        {/* Contenu chapitre */}
        {!isPaywall && chapter && (
          <div className="space-y-6">
            {/* En-tête chapitre */}
            <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
              {chapter.imagePath && (
                <div className="relative h-48 w-full bg-slate-100 sm:h-64">
                  <Image
                    src={chapter.imagePath}
                    alt={chapter.imageAlt ?? chapter.title}
                    fill
                    className="object-contain p-4"
                    unoptimized
                  />
                </div>
              )}
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-red-600">Chapitre {current + 1}</p>
                <h2 className="mt-1 text-xl font-bold text-slate-900">{chapter.title}</h2>
                <p className="mt-3 text-base leading-7 text-slate-600">{chapter.intro}</p>
              </div>
            </div>

            {/* Contenu */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-500">Contenu</h3>
              <ul className="mt-4 space-y-3">
                {chapter.content.map((line, i) => (
                  <li key={i} className="flex gap-3 text-sm leading-6 text-slate-700">
                    <span className="mt-0.5 shrink-0 text-red-500">•</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Points clés */}
            <div className="rounded-2xl border border-green-200 bg-green-50 p-6">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-green-700">Points clés à retenir</h3>
              <ul className="mt-4 space-y-2">
                {chapter.keyPoints.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-green-900">
                    <span className="mt-0.5 text-green-600 font-bold">✓</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Références légales */}
            {chapter.legalRefs && chapter.legalRefs.length > 0 && (
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-500">Références réglementaires</h3>
                <ul className="mt-3 space-y-1">
                  {chapter.legalRefs.map((ref, i) => (
                    <li key={i} className="text-xs leading-5 text-slate-600">— {ref}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => setCurrent((p) => Math.max(0, p - 1))}
                disabled={current === 0}
                className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                ← Précédent
              </button>
              <button
                onClick={() => setCurrent((p) => p + 1)}
                className="rounded-xl bg-red-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-red-700 transition-colors"
              >
                {current < total - 1 ? "Chapitre suivant →" : "Voir la suite →"}
              </button>
            </div>
          </div>
        )}

        {/* Mur CTA */}
        {isPaywall && (
          <div className="text-center">
            <div className="mx-auto max-w-xl rounded-3xl border-2 border-red-200 bg-white p-10 shadow-xl">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-3xl">
                🔒
              </div>
              <h2 className="text-2xl font-bold text-slate-900">La suite est réservée aux inscrits</h2>
              <p className="mt-3 text-slate-600 leading-7">
                Vous avez exploré les 2 premiers chapitres. Le cours complet contient{" "}
                <strong>8 modules</strong>, un quiz de validation et l&apos;entretien formateur
                pour obtenir votre attestation.
              </p>

              <div className="my-8 rounded-2xl bg-slate-50 border border-slate-200 p-5 text-left space-y-2">
                {["Accès immédiat après paiement", "Modules à votre rythme", "Quiz de validation inclus", "Entretien visio avec un formateur", "Attestation de formation"].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-slate-700">
                    <span className="text-green-600 font-bold">✓</span> {item}
                  </div>
                ))}
              </div>

              <p className="text-3xl font-black text-slate-900">
                <BFPrice original={priceOriginal} unit="€ HT" />
              </p>

              <div className="mt-6 flex flex-col gap-3">
                <Link
                  href={inscriptionUrl}
                  className="w-full rounded-xl bg-red-600 py-3.5 text-base font-bold text-white hover:bg-red-700 transition-colors text-center"
                >
                  S&apos;inscrire et accéder au cours complet →
                </Link>
                <Link
                  href={devisUrl}
                  className="w-full rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors text-center"
                >
                  Devis pour mon équipe
                </Link>
              </div>

              <p className="mt-5 text-xs text-slate-400">
                Paiement sécurisé · Accès immédiat · Attestation incluse
              </p>
            </div>

            <button
              onClick={() => setCurrent(total - 1)}
              className="mt-6 text-sm text-slate-400 underline hover:text-slate-600"
            >
              ← Revenir au dernier chapitre
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
