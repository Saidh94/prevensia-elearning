import type { Metadata } from "next";
import { DemoViewer, type DemoChapter } from "@/components/site/DemoViewer";

export const metadata: Metadata = {
  title: "Démo gratuite — Formation H0B0 Habilitation Électrique | PREVENSIA FORMATION",
  description:
    "Testez gratuitement 2 chapitres de la formation H0B0 / H0V conforme NF C 18-510. E-learning + entretien formateur. Accès complet dès 190 € HT.",
  robots: { index: true, follow: true },
  alternates: { canonical: "https://prevensia-formation.fr/demo/h0b0" },
};

const CHAPTERS: DemoChapter[] = [
  {
    id: "intro",
    title: "1. Cadre du H0B0 et logique de l'habilitation",
    imagePath: "/elearning/h0b0/risque-electrique.png",
    imageAlt: "Environnement de travail avec risque électrique — cadre du H0B0",
    intro:
      "Le H0B0 n'est pas une habilitation d'électricien. Il concerne des opérations d'ordre non électrique réalisées dans un environnement où existe un risque électrique.",
    content: [
      "L'habilitation électrique est une reconnaissance formalisée par l'employeur de la capacité d'un salarié à accomplir en sécurité les tâches qui lui sont confiées dans un environnement présentant un risque électrique.",
      "Le symbole H0B0 vise les opérations d'ordre non électrique. Il ne permet ni travaux électriques, ni consignation, ni intervention, ni mesurage, ni ouverture d'une enveloppe pour agir sur une installation.",
      "La formation préalable constitue un prérequis indispensable, mais elle ne vaut pas habilitation. L'employeur doit s'assurer que le travailleur a reçu une formation théorique et pratique adaptée.",
      "La logique de prévention repose sur la reconnaissance du danger, le respect strict des limites, l'interdiction d'improviser et l'alerte en cas d'anomalie.",
    ],
    keyPoints: [
      "H0B0 = opérations d'ordre non électrique uniquement.",
      "La formation ne vaut pas habilitation à elle seule.",
      "L'employeur délivre l'habilitation — pas l'organisme de formation.",
      "Le salarié doit rester strictement dans son périmètre.",
    ],
    legalRefs: [
      "Code du travail — les opérations sur les installations électriques ou dans leur voisinage doivent être confiées à des travailleurs habilités.",
      "NF C 18-510 — l'habilitation doit être adaptée aux opérations confiées et à l'environnement.",
    ],
  },
  {
    id: "symbols",
    title: "2. Symboles d'habilitation électrique",
    imagePath: "/elearning/h0b0/symboles-habilitation.png",
    imageAlt: "Symboles d'habilitation électrique H0, B0, H0V — lecture du titre",
    intro:
      "Les symboles d'habilitation traduisent le domaine de tension, la nature des opérations et certaines conditions particulières de voisinage.",
    content: [
      "La lettre B renvoie à la basse tension et la lettre H à la haute tension.",
      "Le chiffre 0 désigne les opérations d'ordre non électrique.",
      "Les symboles B0, H0 et H0V concernent uniquement des opérations d'ordre non électrique dans un environnement électrique.",
      "Le titulaire doit toujours raisonner à partir de son symbole réel et ne jamais l'interpréter au-delà de son périmètre.",
    ],
    keyPoints: [
      "B = basse tension.",
      "H = haute tension.",
      "0 = opérations d'ordre non électrique.",
      "Il n'existe pas de symbole B0V.",
    ],
    legalRefs: [
      "NF C 18-510 — les symboles traduisent le domaine de tension, la nature de l'opération et les conditions associées.",
      "INRS — B0, H0 et H0V concernent les opérations d'ordre non électrique.",
    ],
  },
];

export default function DemoH0B0Page() {
  return (
    <DemoViewer
      formationTitle="Habilitation électrique H0B0 / H0V"
      formationSubtitle="Parcours e-learning de sensibilisation au risque électrique pour non-électriciens. Conforme NF C 18-510 + A1:2020 + A2:2023."
      chapters={CHAPTERS}
      priceOriginal={190}
      inscriptionUrl="/inscription"
      devisUrl="/demande-devis?type=h0b0"
      badge="H0B0 / H0V"
      norm="NF C 18-510 + A2"
    />
  );
}
