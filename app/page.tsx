import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FloatingContactButtons from "@/components/site/FloatingContactButtons";
import LocationCoverageSection from "@/components/site/LocationCoverageSection";
import { Header } from "@/app/components/Header";
import HomeSessionsList from "@/app/components/HomeSessionsList";
import { COMPANY } from "@/lib/company";

const qualiopiOgSuffix = COMPANY.qualiopiObtenu
  ? "Certifiées Qualiopi"
  : "Formations Sécurité";

export const metadata: Metadata = {
  title: "PREVENSIA FORMATION — H0B0 e-learning, ATEX, SSI, Sprinkler, Coordination SSI",
  description:
    "Organisme de formation. H0B0 100 % e-learning, ATEX NIV 0, Exploitation SSI, Exploitation Sprinkler, Coordination SSI. Attestations reconnues employeur. Île-de-France. By PREVENSIA GROUPE.",
  alternates: { canonical: "https://prevensia-formation.fr" },
  openGraph: {
    title: `PREVENSIA FORMATION by PREVENSIA GROUPE — Formations Sécurité ${qualiopiOgSuffix}`,
    description:
      "H0B0 e-learning, ATEX NIV 0, SSI, Sprinkler, Coordination SSI. Sessions planifiées IDF. Intra sur devis.",
    url: "https://prevensia-formation.fr",
  },
};

const formations = [
  {
    title: "Habilitation électrique H0B0",
    href: "/formation-h0b0",
    badge: "⭐ Le plus demandé",
    format: "100 % e-learning + entretien visio",
    price: "À partir de 190 € HT",
    cta: "S'inscrire maintenant",
    ctaStyle: "bg-red-700 hover:bg-red-600 text-white",
    description:
      "E-learning à son rythme + entretien individuel en visio. L'employeur peut délivrer l'habilitation H0B0 en toute confiance. Accès immédiat après paiement.",
    image: "/elearning/commun/habilitation-electrique-accueil.png",
    imageClass: "object-cover object-center",
  },
  {
    title: "Sensibilisation ATEX NIV 0",
    href: "/formation-atex",
    badge: "100 % e-learning",
    format: "En ligne · Accès immédiat",
    price: "Paiement direct",
    cta: "S'inscrire maintenant",
    ctaStyle: "bg-red-700 hover:bg-red-600 text-white",
    description:
      "Vos équipes proches d'une zone ATEX mais non-intervenantes (administratifs, visiteurs, support) sont sensibilisées aux risques d'explosion. 100 % en ligne, à leur rythme.",
    image: "/elearning/commun/atex-accueil.png",
    imageClass: "object-cover object-center",
  },
  {
    title: "Exploitation du SSI",
    href: "/formation-ssi",
    badge: "Sessions planifiées IDF",
    format: "E-learning + présentiel Noisy-le-Grand",
    price: "Dès 290 € HT / pers.",
    cta: "Réserver une place",
    ctaStyle: "bg-blue-700 hover:bg-blue-800 text-white",
    description:
      "Vos exploitants, responsables techniques et agents de maintenance maîtrisent le tableau SSI, réagissent à une alarme et coordonnent les secours. Demi-journée ou journée complète.",
    image: "/elearning/commun/ssi-accueil.png",
    imageClass: "object-cover object-center",
  },
  {
    title: "Exploitation Sprinkler",
    href: "/formation-sprinkler",
    badge: "Formation intra-entreprise",
    format: "Présentiel sur votre site · IDF et hors IDF",
    price: "Dès 590 € HT / pers.",
    cta: "Demander un devis",
    ctaStyle: "bg-cyan-700 hover:bg-cyan-800 text-white",
    description:
      "Vos responsables techniques et exploitants de sites équipés sprinkler maîtrisent l'installation sans dégrader la protection. 1 jour ou 2 jours avec visite terrain. Sur devis, min. 3 participants.",
    image: "/elearning/commun/sprinkler-accueil.png",
    imageClass: "object-cover object-center",
  },
  {
    title: "Coordination SSI",
    href: "/formation-coordinateur-ssi",
    badge: "Responsables techniques · Bureau d'études · Facility managers",
    format: "Présentiel Noisy-le-Grand · Sur devis",
    price: "Sur devis",
    cta: "Demander un devis",
    ctaStyle: "bg-slate-800 hover:bg-slate-700 text-white",
    description:
      "Responsables techniques, gestionnaires d'immeuble, maîtres d'ouvrage, bureau d'études : maîtrisez votre rôle de coordinateur SSI en ERP/IGH. Constitution du Dossier d'Identité SSI, pilotage des installateurs, validation de la matrice DAS. Sur devis, parcours adapté à votre contexte.",
    image: "/elearning/commun/coordinateur-ssi-accueil.png",
    imageClass: "object-cover object-center",
  },
];


const inrsVideoResources = [
  {
    title: "INRS - Les bases de l'habilitation électrique",
    description:
      "Une ressource utile pour comprendre le rôle de l'habilitation, la place de la formation et la responsabilité de l'employeur.",
    href: "https://youtu.be/JCC37xsQFLk",
    badge: "Vidéo INRS",
  },
  {
    title: "INRS - Comment choisir les habilitations électriques ?",
    description:
      "Webinaire officiel pour recaler les symboles, les rôles et le choix du bon parcours selon les missions réelles.",
    href: "https://youtu.be/whl-jx7-XrQ",
    badge: "Webinaire INRS",
  },
];


type IconName = "clock" | "euro" | "laptop" | "shield" | "pin" | "check" | "arrow" | "phone";

function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    euro: <><path d="M18 7a7 7 0 1 0 0 10" /><path d="M4 10h9M4 14h9" /></>,
    laptop: <><rect x="4" y="5" width="16" height="11" rx="2" /><path d="M2 19h20" /></>,
    shield: <><path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z" /><path d="m9 12 2 2 4-4" /></>,
    pin: <><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></>,
    check: <path d="m5 12 4 4 10-10" />,
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />,
  };
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

function SectionHeading({ eyebrow, title, text, center = false }: { eyebrow: string; title: string; text?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-700">{eyebrow}</p>
      <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{title}</h2>
      {text ? <p className="mt-4 text-base leading-7 text-slate-600">{text}</p> : null}
    </div>
  );
}

const keyFigures = [
  { value: "5", label: "formations au catalogue" },
  { value: "24 h", label: "pour recevoir votre devis" },
  { value: "100 %", label: "en ligne pour H0B0 et ATEX NIV 0" },
  { value: "OPCO", label: "financement possible" },
];

const pillars = [
  { icon: "clock" as IconName, title: "Réactif à chaque étape", text: "Devis sous 24 h, inscription en quelques minutes et accès e-learning ouvert dès le paiement." },
  { icon: "laptop" as IconName, title: "E-learning + formateur", text: "Un parcours en ligne à votre rythme, validé par un quiz puis un entretien individuel avec un formateur." },
  { icon: "shield" as IconName, title: "Conforme à la réglementation", text: "Contenus alignés sur la NF C 18-510, la directive ATEX et les normes NF S 61. Attestation remise à l'employeur." },
  { icon: "euro" as IconName, title: "Tarifs clairs, financement OPCO", text: "Prix affichés en toute transparence, prise en charge OPCO possible selon votre situation." },
];

const steps = [
  { title: "Choisissez votre formation", text: "Parcourez le catalogue ou demandez un devis : nous vous orientons selon les postes de vos collaborateurs." },
  { title: "Inscrivez-vous", text: "Paiement en ligne ou devis signé. L'accès e-learning s'ouvre dès la confirmation du paiement." },
  { title: "Formez-vous", text: "E-learning à votre rythme, ou session présentielle à Noisy-le-Grand ou sur votre site en intra." },
  { title: "Recevez votre attestation", text: "Quiz, entretien ou évaluation en fin de parcours, puis attestation de formation remise à l'apprenant et à l'employeur." },
];

const faqs = [
  {
    q: "La formation me délivre-t-elle l'habilitation électrique ?",
    a: "Non. La formation PREVENSIA prépare et atteste des acquis théoriques. Le titre d'habilitation est délivré par l'employeur selon le poste, les tâches réelles et l'aptitude médicale, conformément au Code du travail (R.4544-10) et à la NF C 18-510.",
  },
  {
    q: "En combien de temps puis-je commencer ?",
    a: "Pour H0B0 et ATEX NIV 0, l'accès e-learning est ouvert dès la confirmation du paiement. Pour les formations SSI et Sprinkler, vous réservez une place sur une session planifiée ; nous confirmons par email dès que le groupe est constitué.",
  },
  {
    q: "Est-ce finançable par l'OPCO ou France Travail ?",
    a: "Nos formations sont susceptibles d'être prises en charge selon les critères de votre OPCO de rattachement ou d'autres financeurs (France Travail, FNE-Formation). La prise en charge dépend de votre situation et du dispositif mobilisable. Nous fournissons les documents justificatifs nécessaires sur demande lors du devis.",
  },
  {
    q: "Quelle est la durée de validité d'une habilitation ?",
    a: "La NF C 18-510 recommande un recyclage tous les 3 ans. L'employeur reste libre de demander un recyclage plus fréquent si l'environnement de travail le justifie.",
  },
  {
    q: "Pouvez-vous intervenir directement sur notre site ?",
    a: "Oui. Les formations encadrées peuvent être organisées en intra-entreprise sur votre site, en Île-de-France et partout en France sur devis. Le devis intègre les frais de déplacement et l'adaptation du contenu à vos installations.",
  },
];

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-white text-slate-900">
      <Header />

      <main>
        {/* ── Hero ───────────────────────────────────────────── */}
        <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white">
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-red-100/60 blur-3xl" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-24">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-red-100 bg-red-50 px-3 py-1 text-xs font-semibold text-red-700">
                <Icon name="shield" className="h-4 w-4" />
                Organisme de formation · PREVENSIA Groupe
              </p>
              <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                La formation sécurité de vos équipes,{" "}
                <span className="text-red-700">simple et sans mauvaise surprise</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                Habilitation électrique H0B0, ATEX, exploitation SSI et Sprinkler, coordination SSI.
                E-learning, présentiel ou intra-entreprise : on s&apos;adapte à vos postes et à vos contraintes.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/demande-devis" className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-700 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-red-800">
                  Recevoir mon devis
                  <Icon name="arrow" className="h-4 w-4" />
                </Link>
                <Link href="/formation-h0b0" className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50">
                  Voir H0B0 en e-learning
                </Link>
              </div>
              <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-500">
                <span className="inline-flex items-center gap-1.5"><Icon name="check" className="h-4 w-4 text-red-700" />Devis sous 24 h</span>
                <span className="inline-flex items-center gap-1.5"><Icon name="check" className="h-4 w-4 text-red-700" />Démo gratuite H0B0 et ATEX</span>
                <span className="inline-flex items-center gap-1.5"><Icon name="check" className="h-4 w-4 text-red-700" />Financement OPCO possible</span>
              </p>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-3 rounded-3xl border border-slate-200 bg-white p-3 shadow-xl">
                {[
                  { src: "/elearning/commun/habilitation-electrique-accueil.png", alt: "Habilitation électrique H0B0" },
                  { src: "/elearning/commun/atex-accueil.png", alt: "ATEX atmosphères explosives" },
                  { src: "/elearning/commun/ssi-accueil.png", alt: "Exploitation SSI" },
                  { src: "/elearning/commun/sprinkler-accueil.png", alt: "Exploitation Sprinkler" },
                ].map((img, i) => (
                  <div key={img.src} className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      priority={i < 2}
                      sizes="(max-width: 1024px) 45vw, 250px"
                      className="object-cover object-center"
                    />
                  </div>
                ))}
              </div>
              <div className="absolute -bottom-5 left-4 right-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-lg sm:left-auto sm:right-6 sm:w-72">
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">Le plus demandé</p>
                <p className="mt-1 text-base font-bold text-slate-900">Habilitation électrique H0B0</p>
                <p className="mt-1 text-sm text-slate-600">E-learning + entretien visio · dès 190 € HT</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Chiffres clés ──────────────────────────────────── */}
        <section className="border-y border-slate-200 bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-6 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8">
            {keyFigures.map((f) => (
              <div key={f.value} className="px-2 text-center lg:border-r lg:border-slate-200 lg:last:border-r-0">
                <p className="text-3xl font-bold tracking-tight text-slate-900">{f.value}</p>
                <p className="mt-1 text-sm text-slate-500">{f.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Pourquoi nous choisir ──────────────────────────── */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              center
              eyebrow="Pourquoi nous choisir"
              title="Réactif, clair, conforme"
              text="Un interlocuteur qui répond vite, des parcours structurés et des documents prêts pour vos contrôles."
            />
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {pillars.map((p) => (
                <div key={p.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-700">
                    <Icon name={p.icon} />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">{p.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Catalogue ──────────────────────────────────────── */}
        <section id="catalogue" className="bg-slate-50 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Catalogue"
              title="5 formations, un objectif : la conformité de vos équipes"
              text="E-learning à accès immédiat pour H0B0 et ATEX. Sessions planifiées à Noisy-le-Grand pour SSI. Intra sur devis pour Sprinkler et Coordination SSI."
            />
            <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {formations.map((item) => (
                <article key={item.title} className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className={`transition duration-500 group-hover:scale-[1.03] ${item.imageClass ?? "object-cover object-center"}`}
                    />
                    <span className="absolute left-3 top-3 max-w-[85%] rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-slate-800 shadow-sm">
                      {item.badge}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{item.format}</p>
                    <h3 className="mt-2 text-xl font-bold text-slate-900">{item.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{item.description}</p>
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                      <span className="text-sm font-bold text-slate-900">{item.price}</span>
                      <Link href={item.href} className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${item.ctaStyle}`}>
                        {item.cta}
                        <Icon name="arrow" className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── Comment ça marche ──────────────────────────────── */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              center
              eyebrow="Notre méthode"
              title="Votre formation en 4 étapes"
              text="Un cheminement clair, du premier contact à la remise de l'attestation."
            />
            <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <li key={s.title} className="relative rounded-2xl border border-slate-200 bg-slate-50 p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-red-700 text-base font-bold text-white">{i + 1}</span>
                  <h3 className="mt-4 text-lg font-bold text-slate-900">{s.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{s.text}</p>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/demande-devis" className="inline-flex items-center justify-center rounded-xl bg-red-700 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-red-800">Recevoir mon devis</Link>
              <Link href="/demo/h0b0" className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50">Essayer la démo e-learning</Link>
            </div>
          </div>
        </section>

        {/* ── Prochaines sessions ────────────────────────────── */}
        <section id="planning" className="bg-slate-50 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Sessions présentielles"
              title="Prochaines dates"
              text="Aperçu des prochaines sessions à Noisy-le-Grand. Le planning complet est disponible en un clic."
            />
            <div className="mt-8">
              <HomeSessionsList />
            </div>
            <div className="mt-8">
              <Link href="/planning" className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
                Voir toutes les sessions
                <Icon name="arrow" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── Zone d'intervention ────────────────────────────── */}
        <LocationCoverageSection />

        {/* ── Ressources INRS ────────────────────────────────── */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Ressources"
              title="Deux vidéos INRS pour cadrer le risque électrique"
              text="Des ressources officielles pour consolider les repères réglementaires et le choix des symboles."
            />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {inrsVideoResources.map((item) => (
                <article key={item.href} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <span className="inline-flex rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700">{item.badge}</span>
                  <h3 className="mt-4 text-xl font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-red-700 hover:text-red-800">
                    Voir la vidéo
                    <Icon name="arrow" className="h-4 w-4" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ────────────────────────────────────────────── */}
        <section className="bg-slate-50 py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <SectionHeading center eyebrow="Questions fréquentes" title="Les réponses à vos questions" />
            <div className="mt-10 space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="group rounded-2xl border border-slate-200 bg-white p-5 open:shadow-md">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-slate-900">
                    {f.q}
                    <span className="shrink-0 text-red-700 transition group-open:rotate-180" aria-hidden="true">▾</span>
                  </summary>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA final ──────────────────────────────────────── */}
        <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-red-900 px-6 py-14 text-center text-white shadow-xl sm:px-12">
            <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">Une question avant de vous lancer ?</h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-300">
              Décrivez votre besoin : nous vous répondons sous 24 h avec une proposition adaptée à vos équipes.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/demande-devis" className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
                Recevoir mon devis
              </Link>
              <a href="tel:+33189629492" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10">
                <Icon name="phone" className="h-4 w-4" />
                01 89 62 94 92
              </a>
            </div>
          </div>
        </section>
      </main>

      <FloatingContactButtons />
    </div>
  );
}
