import Link from "next/link";

export type InfosPratiquesProps = {
  public: string;
  prerequis: string;
  objectifs: string[];
  duree: string;
  modalites: string;
  delaiAcces: string;
  evaluation: string;
  sanction: string;
  tarif: string;
  /** Classes Tailwind de l'accent (ex. "text-red-700") */
  accent?: string;
};

/**
 * Bloc d'information publique standard sur chaque formation.
 * Qualiopi — indicateurs 1 à 3 et 26 : public visé, prérequis, objectifs,
 * durée, modalités, délais d'accès, modalités d'évaluation, accessibilité, tarif.
 */
export function InfosPratiques({
  public: publicVise,
  prerequis,
  objectifs,
  duree,
  modalites,
  delaiAcces,
  evaluation,
  sanction,
  tarif,
  accent = "text-red-700",
}: InfosPratiquesProps) {
  const rows: { label: string; value: string }[] = [
    { label: "Public visé", value: publicVise },
    { label: "Prérequis", value: prerequis },
    { label: "Durée", value: duree },
    { label: "Modalités", value: modalites },
    { label: "Délai d'accès", value: delaiAcces },
    { label: "Évaluation des acquis", value: evaluation },
    { label: "Document remis", value: sanction },
    { label: "Tarif", value: tarif },
  ];

  return (
    <section
      id="informations-pratiques"
      aria-labelledby="informations-pratiques-titre"
      className="border-b border-slate-200 bg-white py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="informations-pratiques-titre" className="text-2xl font-bold text-slate-900">
          Informations pratiques
        </h2>

        <div className="mt-6 grid gap-8 lg:grid-cols-2">
          <dl className="space-y-4">
            {rows.map((r) => (
              <div key={r.label}>
                <dt className={`text-xs font-semibold uppercase tracking-widest ${accent}`}>{r.label}</dt>
                <dd className="mt-1 text-sm leading-6 text-slate-700">{r.value}</dd>
              </div>
            ))}
          </dl>

          <div className="space-y-6">
            <div>
              <h3 className={`text-xs font-semibold uppercase tracking-widest ${accent}`}>
                Objectifs de la formation
              </h3>
              <ul className="mt-2 space-y-2 text-sm leading-6 text-slate-700">
                {objectifs.map((o) => (
                  <li key={o} className="flex gap-2">
                    <span className="font-bold text-slate-400">›</span>
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <h3 className={`text-xs font-semibold uppercase tracking-widest ${accent}`}>
                Accessibilité — personnes en situation de handicap
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                Nos formations sont accessibles aux personnes en situation de handicap. Notre référent
                handicap étudie avec vous les adaptations possibles avant l&apos;inscription.{" "}
                <Link href="/handicap-accessibilite" className="font-semibold underline underline-offset-2">
                  Politique handicap et accessibilité
                </Link>
                {" · "}
                <a href="mailto:contact@prevensia-formation.fr" className="font-semibold underline underline-offset-2">
                  contact@prevensia-formation.fr
                </a>
              </p>
              <p className="mt-3 text-xs text-slate-500">
                Une réclamation ?{" "}
                <Link href="/reclamation" className="underline underline-offset-2">
                  Procédure de réclamation
                </Link>
                {" · "}
                <Link href="/qualite" className="underline underline-offset-2">
                  Indicateurs de qualité
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
