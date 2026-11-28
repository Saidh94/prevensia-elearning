"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { BF_START, BF_END } from "@/lib/blackfriday";

type Formation = {
  id: string;
  label: string;
  category: string;
  priceHT: number | null;
  priceNote: string;
  perPerson: boolean;
};

// Catalogue actuel nov. 2026 : H0B0 · ATEX NIV 0/1/2 · SSI · Sprinkler · Coordination SSI (CSSI)
const FORMATIONS: Formation[] = [
  // HABILITATION ÉLECTRIQUE
  { id: "h0b0", label: "H0B0 / H0V — E-learning + entretien", category: "Habilitation électrique", priceHT: 190, priceNote: "E-learning autonome + entretien formateur 30 min", perPerson: true },
  // ATEX
  { id: "atex-n0", label: "ATEX NIV 0 — Sensibilisation", category: "ATEX", priceHT: 129, priceNote: "E-learning 3–4h + entretien validation 30 min", perPerson: true },
  { id: "atex-n1", label: "ATEX NIV 1 — Intervenant", category: "ATEX", priceHT: 490, priceNote: "E-learning + classe virtuelle 4h (Zoom)", perPerson: true },
  { id: "atex-n2", label: "ATEX NIV 2 — Encadrant", category: "ATEX", priceHT: null, priceNote: "À partir de 990 € HT — sur devis (e-learning + journée présentielle)", perPerson: false },
  // SSI
  { id: "ssi-demi", label: "Exploitation SSI — demi-journée", category: "SSI / Sprinkler", priceHT: 290, priceNote: "Inter-entreprises · Noisy-le-Grand (93)", perPerson: true },
  { id: "ssi-1j", label: "Exploitation SSI — journée complète", category: "SSI / Sprinkler", priceHT: 490, priceNote: "Inter-entreprises · Noisy-le-Grand (93)", perPerson: true },
  // SPRINKLER (intra uniquement)
  { id: "sprinkler-1j", label: "Exploitation Sprinkler — 1 jour (intra IDF)", category: "SSI / Sprinkler", priceHT: 590, priceNote: "Inter · 590 € HT/pers. · groupe ≥4 : 490 € HT · Intra IDF : 2 200 € HT/j", perPerson: true },
  { id: "sprinkler-2j", label: "Exploitation Sprinkler — 2 jours renforcé (intra IDF)", category: "SSI / Sprinkler", priceHT: 1190, priceNote: "Inter · 1 190 € HT/pers. · groupe ≥4 : 990 € HT · Intra IDF : sur devis", perPerson: true },
  // COORDINATEUR SSI
  { id: "coordinateur-ssi", label: "Coordination SSI (CSSI) — 7 jours", category: "Coordinateur SSI", priceHT: 1790, priceNote: "Inter-entreprises · Noisy-le-Grand (93) · NF S 61-931", perPerson: true },
];

const CATEGORIES = Array.from(new Set(FORMATIONS.map((f) => f.category)));
// Formations éligibles Black Friday (−25 %)
const BF_ELIGIBLE_IDS = new Set(["h0b0", "atex-n0"]);

type AccountType = "entreprise" | "particulier";

export default function DemandeDevisPage() {
  const [accountType, setAccountType] = useState<AccountType | null>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [participants, setParticipants] = useState(1);
  const [companyName, setCompanyName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [bfActive, setBfActive] = useState(false);
  useEffect(() => { (async () => { setBfActive(Date.now() >= BF_START && Date.now() < BF_END); })(); }, []);

  const selectedFormations = FORMATIONS.filter((f) => selected.has(f.id));
  const fixedItems = selectedFormations.filter((f) => f.priceHT !== null);
  const quoteItems = selectedFormations.filter((f) => f.priceHT === null);
  const totalHT = fixedItems.reduce((sum, f) => {
    const unitPrice = bfActive && BF_ELIGIBLE_IDS.has(f.id)
      ? Math.round(f.priceHT! * 0.75)
      : f.priceHT!;
    return sum + (unitPrice * (f.perPerson ? participants : 1));
  }, 0);
  const hasQuote = quoteItems.length > 0;

  function toggleFormation(id: string) {
    const next = new Set(selected);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    setSelected(next);
  }

  function resetForm() {
    setAccountType(null);
    setSelected(new Set());
    setParticipants(1);
    setCompanyName("");
    setContactName("");
    setEmail("");
    setPhone("");
    setNotes("");
    setConsent(false);
    setErrorMsg("");
    setSent(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!accountType) {
      setErrorMsg("Merci de préciser si vous êtes un particulier ou une entreprise / un employeur.");
      return;
    }
    if (accountType === "entreprise" && !companyName.trim()) {
      setErrorMsg("Merci de renseigner le nom de votre société.");
      return;
    }
    if (!email || selected.size === 0) {
      setErrorMsg("Veuillez renseigner votre email et sélectionner au moins une formation.");
      return;
    }
    if (!consent) {
      setErrorMsg("Veuillez accepter la politique de confidentialité pour envoyer votre demande.");
      return;
    }
    setLoading(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/devis/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          accountType,
          companyName: accountType === "entreprise" ? companyName : "",
          contactName,
          email,
          phone,
          participants: accountType === "entreprise" ? participants : 1,
          formations: FORMATIONS.filter((f) => selected.has(f.id)).map((f) => ({
            label: f.label,
            priceHT: f.priceHT,
            priceNote: f.priceNote,
            perPerson: f.perPerson,
            qty: f.perPerson ? participants : 1,
          })),
          totalHT,
          hasQuote,
          notes,
        }),
      });
      if (!res.ok) throw new Error();
      setSent(true);
    } catch {
      setErrorMsg("Une erreur est survenue. Réessayez ou appelez le 01 89 62 94 92.");
    } finally {
      setLoading(false);
    }
  }

  if (sent) {
    return (
      <>
        <section className="bg-slate-950 text-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <nav aria-label="Fil d'Ariane" className="mb-6 text-sm text-slate-400">
              <Link href="/" className="hover:text-white">Accueil</Link>
              <span className="mx-2">›</span>
              <span className="text-white">Demande de devis</span>
            </nav>
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 px-4 py-1.5 text-sm font-semibold text-amber-400 ring-1 ring-amber-500/20 mb-6">
              Devis gratuit · Réponse sous 24h
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              Demande de devis
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-slate-300">
              Sélectionnez vos formations, renseignez vos informations et recevez votre devis personnalisé sous 24h ouvrées.
            </p>
          </div>
        </section>
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-xl rounded-2xl border border-green-200 bg-green-50 p-8 text-center">
            <div className="mb-4 text-4xl">✓</div>
            <h2 className="text-xl font-bold text-green-800 mb-2">Votre demande a bien été envoyée !</h2>
            <p className="text-green-700 text-sm mb-6">
              Nous vous répondrons sous 24h ouvrées à l&apos;adresse <strong>{email}</strong>
            </p>
            <button
              onClick={resetForm}
              className="rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-700"
            >
              Nouvelle demande
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <nav aria-label="Fil d'Ariane" className="mb-6 text-sm text-slate-400">
            <Link href="/" className="hover:text-white">Accueil</Link>
            <span className="mx-2">›</span>
            <span className="text-white">Demande de devis</span>
          </nav>
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 px-4 py-1.5 text-sm font-semibold text-amber-400 ring-1 ring-amber-500/20 mb-6">
            Devis gratuit · Réponse sous 24h
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Demande de devis
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-300">
            Sélectionnez vos formations, renseignez vos informations et recevez votre devis personnalisé sous 24h ouvrées.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <form onSubmit={handleSubmit}>
          <div className="lg:grid lg:grid-cols-3 lg:gap-10">
            {/* Colonne gauche — formulaire */}
            <div className="lg:col-span-2 space-y-10">

              {/* Section 1 — Vos informations */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900 mb-6">Vos informations</h2>

                <div className="mb-6">
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-widest text-slate-500">
                    Vous êtes *
                  </label>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setAccountType("entreprise")}
                      className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${
                        accountType === "entreprise"
                          ? "border-slate-900 bg-slate-900 text-white"
                          : "border-slate-200 text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      Une entreprise / un employeur
                    </button>
                    <button
                      type="button"
                      onClick={() => setAccountType("particulier")}
                      className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${
                        accountType === "particulier"
                          ? "border-slate-900 bg-slate-900 text-white"
                          : "border-slate-200 text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      Un particulier
                    </button>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  {accountType === "entreprise" && (
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-slate-500">
                        Société *
                      </label>
                      <input
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Nom de la société"
                        required
                        className="rounded-xl border border-slate-200 px-4 py-2.5 w-full text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                      />
                    </div>
                  )}
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-slate-500">
                      {accountType === "particulier" ? "Nom et prénom" : "Nom du contact"}
                    </label>
                    <input
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Votre nom"
                      className="rounded-xl border border-slate-200 px-4 py-2.5 w-full text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-slate-500">
                      {accountType === "particulier" ? "Email *" : "Email professionnel *"}
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="votre@email.fr"
                      required
                      className="rounded-xl border border-slate-200 px-4 py-2.5 w-full text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-slate-500">
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="01 89 62 94 92"
                      className="rounded-xl border border-slate-200 px-4 py-2.5 w-full text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                  </div>
                  {accountType === "entreprise" && (
                    <div className="sm:col-span-2">
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-slate-500">
                        Nombre de participants
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={500}
                        value={participants}
                        onChange={(e) => setParticipants(Math.max(1, parseInt(e.target.value) || 1))}
                        className="rounded-xl border border-slate-200 px-4 py-2.5 w-full text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 sm:w-40"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Section 2 — Formations souhaitées */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900 mb-6">Formations souhaitées</h2>
                <div className="space-y-8">
                  {CATEGORIES.map((category) => (
                    <div key={category}>
                      <p className="text-sm font-semibold text-slate-700 mb-2">{category}</p>
                      <div className="space-y-2">
                        {FORMATIONS.filter((f) => f.category === category).map((formation) => (
                          <label
                            key={formation.id}
                            className="flex items-start gap-3 cursor-pointer rounded-xl border border-slate-100 px-4 py-3 hover:bg-slate-50 transition"
                          >
                            <input
                              type="checkbox"
                              checked={selected.has(formation.id)}
                              onChange={() => toggleFormation(formation.id)}
                              className="mt-0.5 h-4 w-4 accent-slate-900 shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <span className="text-sm font-medium text-slate-800">{formation.label}</span>
                              <span className="ml-2 text-xs text-slate-400">{formation.priceNote}</span>
                            </div>
                            <span className="text-sm font-semibold text-slate-700 shrink-0">
                              {formation.priceHT !== null
                                ? (bfActive && BF_ELIGIBLE_IDS.has(formation.id)
                                  ? (
                                    <span style={{ display: "inline-flex", alignItems: "baseline", gap: "5px", flexWrap: "wrap" }}>
                                      <span style={{ textDecoration: "line-through", color: "#94a3b8", fontWeight: 500, fontSize: "0.85em" }}>{formation.priceHT}&nbsp;€&nbsp;HT</span>
                                      <span style={{ color: "#cc1a1a", fontWeight: 800 }}>{Math.round(formation.priceHT * 0.75)}&nbsp;€&nbsp;HT</span>
                                      <span style={{ background: "#cc1a1a", color: "#fff", fontWeight: 700, fontSize: "0.68em", padding: "1px 5px", borderRadius: "3px" }}>−25&nbsp;%</span>
                                    </span>
                                  )
                                  : `${formation.priceHT} € HT/pers.`)
                                : "Sur devis"}
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Notes */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900 mb-4">Informations complémentaires</h2>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-slate-500">
                  Notes / contexte
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Dates souhaitées, contraintes particulières, lieu de formation..."
                  rows={4}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 w-full text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>
            </div>

            {/* Colonne droite — récapitulatif sticky */}
            <div className="mt-10 lg:mt-0 lg:col-span-1">
              <div className="sticky top-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-4">Récapitulatif</h3>

                {selected.size === 0 && (
                  <p className="text-sm text-slate-400">Sélectionnez des formations pour voir le récapitulatif.</p>
                )}

                {selected.size > 0 && (
                  <div className="space-y-3 mb-4">
                    {selectedFormations.map((f) => {
                      const unitPrice = f.priceHT !== null
                        ? (bfActive && BF_ELIGIBLE_IDS.has(f.id) ? Math.round(f.priceHT * 0.75) : f.priceHT)
                        : null;
                      const lineTotal =
                        unitPrice !== null
                          ? unitPrice * (f.perPerson ? participants : 1)
                          : null;
                      return (
                        <div key={f.id} className="flex justify-between gap-2 text-sm">
                          <span className="text-slate-600 leading-snug flex-1">{f.label}</span>
                          <span className="font-medium text-slate-800 shrink-0">
                            {lineTotal !== null ? `${lineTotal} €` : "Sur devis"}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}

                {selected.size > 0 && (
                  <div className="border-t border-slate-100 pt-4 mb-4">
                    <div className="flex justify-between items-baseline">
                      <span className="text-sm text-slate-500">Total HT estimé</span>
                      <span className="text-2xl font-bold text-slate-900">
                        {totalHT > 0 ? `${totalHT} €` : "—"}
                      </span>
                    </div>
                    {hasQuote && (
                      <p className="mt-1 text-xs font-medium text-amber-600">
                        + prestations sur devis
                      </p>
                    )}
                    {accountType === "entreprise" && (
                      <p className="mt-1 text-xs text-slate-400">
                        Pour {participants} participant{participants > 1 ? "s" : ""}
                      </p>
                    )}
                  </div>
                )}

                {errorMsg && (
                  <p className="mb-4 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                    {errorMsg}
                  </p>
                )}

                <label className="mb-4 flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    required
                    className="mt-0.5 h-4 w-4 accent-slate-900 shrink-0"
                  />
                  <span className="text-xs text-slate-500 leading-snug">
                    J&apos;accepte que mes données soient utilisées pour traiter ma demande, conformément à la{" "}
                    <Link href="/politique-confidentialite" className="text-red-700 underline underline-offset-2" target="_blank">
                      politique de confidentialité
                    </Link>{" "}
                    et aux{" "}
                    <Link href="/cgu" className="text-red-700 underline underline-offset-2" target="_blank">
                      CGU
                    </Link>.
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={loading || selected.size === 0}
                  className="bg-slate-900 text-white rounded-xl px-6 py-3 w-full font-semibold hover:bg-slate-700 disabled:opacity-50 transition text-sm"
                >
                  {loading ? "Envoi en cours..." : "Envoyer ma demande de devis"}
                </button>

                <p className="mt-3 text-center text-xs text-slate-400">
                  Réponse sous 24h ouvrées
                </p>

                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl bg-slate-50 border border-slate-100 px-2 py-3">
                    <p className="text-lg font-bold text-slate-900">24h</p>
                    <p className="text-xs text-slate-500 mt-0.5">Réponse garantie</p>
                  </div>
                  <div className="rounded-xl bg-slate-50 border border-slate-100 px-2 py-3">
                    <p className="text-lg font-bold text-slate-900">0 €</p>
                    <p className="text-xs text-slate-500 mt-0.5">Devis gratuit</p>
                  </div>
                  <div className="rounded-xl bg-slate-50 border border-slate-100 px-2 py-3">
                    <p className="text-lg font-bold text-slate-900">OPCO</p>
                    <p className="text-xs text-slate-500 mt-0.5">Finançable</p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-400">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.84 12 19.79 19.79 0 0 1 1.75 3.44 2 2 0 0 1 3.73 1.25h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6.1 6.1l1.08-1.07a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  <a href="tel:+33189629492" className="hover:text-slate-700 transition-colors">01 89 62 94 92</a>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}
