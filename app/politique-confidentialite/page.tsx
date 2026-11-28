import type { Metadata } from "next";
import Link from "next/link";
import { COMPANY } from "@/lib/company";
import { ResetCookieNoticeButton } from "@/components/site/ResetCookieNoticeButton";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Politique de confidentialité et protection des données personnelles (RGPD) — PREVENSIA FORMATION.",
  robots: { index: false, follow: false },
};

export default function PolitiqueConfidentialitePage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-slate-900">Politique de confidentialité</h1>
      <p className="mt-2 text-sm text-slate-500">Dernière mise à jour : novembre 2026</p>

      <section className="mt-10 space-y-3 text-sm text-slate-700">
        <h2 className="text-lg font-semibold text-slate-900">1. Responsable du traitement</h2>
        <p>
          Le responsable du traitement des données est <strong>{COMPANY.legalName}</strong> (marque commerciale
          {" "}{COMPANY.name}), joignable à l'adresse :{" "}
          <a href={`mailto:${COMPANY.email}`} className="text-red-700 hover:underline">{COMPANY.email}</a>.
          Nous nous engageons à répondre à toute demande relative à vos données sous un délai maximal d'un mois.
        </p>
      </section>

      <section className="mt-10 space-y-3 text-sm text-slate-700">
        <h2 className="text-lg font-semibold text-slate-900">2. Données collectées</h2>
        <p>Dans le cadre de nos services, nous collectons les données suivantes :</p>
        <ul className="ml-4 list-disc space-y-1">
          <li><strong>Demandes de devis et de contact :</strong> nom, prénom, email, téléphone, société, besoin en formation.</li>
          <li><strong>Inscriptions et suivi de formation :</strong> identité, coordonnées, données de progression pédagogique, résultats de quiz, attestations.</li>
          <li><strong>Navigation :</strong> données techniques (adresse IP, navigateur) nécessaires au bon fonctionnement du site.</li>
        </ul>
      </section>

      <section className="mt-10 space-y-3 text-sm text-slate-700">
        <h2 className="text-lg font-semibold text-slate-900">3. Finalités des traitements</h2>
        <ul className="ml-4 list-disc space-y-1">
          <li>Traitement des demandes de devis et de contact</li>
          <li>Organisation et suivi des formations (inscription, accès e-learning, délivrance d'attestations)</li>
          <li>Gestion de la relation client et facturation</li>
          <li>Respect des obligations légales (archivage Qualiopi, financement OPCO)</li>
        </ul>
      </section>

      <section className="mt-10 space-y-3 text-sm text-slate-700">
        <h2 className="text-lg font-semibold text-slate-900">4. Base légale</h2>
        <p>
          Les traitements reposent sur : l'exécution d'un contrat (formation), l'obligation légale (Qualiopi, Code du travail),
          et le consentement de la personne concernée lorsque applicable.
        </p>
      </section>

      <section className="mt-10 space-y-3 text-sm text-slate-700">
        <h2 className="text-lg font-semibold text-slate-900">5. Destinataires des données et sous-traitants</h2>
        <p>
          Les données sont traitées par {COMPANY.legalName} et les sous-traitants techniques suivants, chacun
          intervenant dans la limite de ce qui est nécessaire à sa mission :
        </p>
        <ul className="ml-4 list-disc space-y-1">
          <li><strong>Supabase :</strong> hébergement de la base de données (comptes, inscriptions, devis, factures).</li>
          <li><strong>Vercel :</strong> hébergement du site.</li>
          <li><strong>Resend :</strong> envoi des e-mails transactionnels et de prospection commerciale.</li>
          <li><strong>Stripe :</strong> traitement des paiements en ligne.</li>
          <li>
            <strong>Anthropic (Claude AI) :</strong> fournisseur de l'assistant conversationnel (chatbot) présent
            sur ce site. Le contenu de vos messages avec le chatbot est transmis à Anthropic uniquement pour
            générer la réponse. Anthropic agit en qualité de sous-traitant au sens de l'article 28 du RGPD ;
            un accord de traitement des données (DPA) est en place. Nous vous déconseillons de communiquer des
            données personnelles sensibles via le chatbot. Anthropic est établie aux États-Unis — voir section 9
            pour les garanties applicables aux transferts internationaux.
          </li>
          <li><strong>n8n (hébergement Hetzner, Allemagne) :</strong> automatisation de la gestion de nos prospects (CRM).</li>
        </ul>
        <p>Vos données ne sont jamais vendues ni cédées à des tiers à des fins commerciales.</p>
      </section>

      <section className="mt-10 space-y-3 text-sm text-slate-700">
        <h2 className="text-lg font-semibold text-slate-900">6. Durée de conservation</h2>
        <ul className="ml-4 list-disc space-y-1">
          <li>Données de contact et devis : 3 ans à compter du dernier contact</li>
          <li>Données de formation : 5 ans (obligations légales Qualiopi et financement OPCO)</li>
          <li>Données de navigation : 13 mois maximum</li>
        </ul>
      </section>

      <section className="mt-10 space-y-3 text-sm text-slate-700">
        <h2 className="text-lg font-semibold text-slate-900">7. Vos droits</h2>
        <p>
          Conformément au RGPD, vous disposez des droits suivants : accès, rectification, suppression, portabilité, limitation du traitement, opposition.
          Pour exercer ces droits, contactez-nous à{" "}
          <a href={`mailto:${COMPANY.email}`} className="text-red-700 hover:underline">
            {COMPANY.email}
          </a>.
          Si vous disposez d&apos;un compte, vous pouvez exercer vos droits d&apos;accès et de suppression
          directement depuis votre espace :{" "}
          <Link href="/mes-donnees" className="text-red-700 hover:underline">
            télécharger mes données ou supprimer mon compte
          </Link>.
          Vous pouvez également introduire une réclamation auprès de la{" "}
          <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer" className="text-red-700 hover:underline">
            CNIL
          </a>.
        </p>
      </section>

      <section id="cookies" className="mt-10 space-y-3 text-sm text-slate-700">
        <h2 className="text-lg font-semibold text-slate-900">8. Cookies</h2>
        <p>
          Ce site utilise <strong>uniquement des cookies techniques strictement nécessaires</strong> à son
          fonctionnement : maintien de la session, sécurité des formulaires et préférences d&apos;affichage.
          Ces cookies sont indispensables et ne peuvent pas être désactivés sans altérer le service.
          Conformément aux lignes directrices de la CNIL, ils sont exemptés de l&apos;obligation de recueil
          du consentement (article 82 de la loi Informatique et Libertés).
        </p>
        <p>
          <strong>Aucun cookie publicitaire, ni traceur de navigation tiers</strong> n&apos;est déposé sur votre
          appareil.
        </p>
        <p>
          Un bandeau d&apos;information s&apos;affiche lors de votre première visite et reste masqué pendant
          13 mois (durée maximale recommandée par la CNIL). Vous pouvez réinitialiser cet affichage à tout
          moment en cliquant sur le lien « Paramètres cookies » en bas de page, ou via le bouton ci-dessous.
        </p>
        <ResetCookieNoticeButton />
      </section>

      <section className="mt-10 space-y-3 text-sm text-slate-700">
        <h2 className="text-lg font-semibold text-slate-900">9. Transferts internationaux de données</h2>
        <p>
          Certains de nos sous-traitants techniques (Vercel, Anthropic, Stripe, Resend) sont des sociétés
          établies aux États-Unis et peuvent traiter tout ou partie des données en dehors de l'Union européenne.
          Ces transferts sont encadrés par les garanties prévues par le RGPD (notamment les clauses
          contractuelles types de la Commission européenne). Nous vous invitons à nous contacter pour toute
          question relative à ces transferts.
        </p>
      </section>

      <div className="mt-12">
        <Link href="/" className="text-sm text-red-700 hover:underline">
          ← Retour à l'accueil
        </Link>
      </div>
    </main>
  );
}
