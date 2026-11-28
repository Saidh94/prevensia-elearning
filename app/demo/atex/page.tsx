import type { Metadata } from "next";
import { DemoViewer, type DemoChapter } from "@/components/site/DemoViewer";

export const metadata: Metadata = {
  title: "Démo gratuite — Formation ATEX NIV 0 Sensibilisation | PREVENSIA FORMATION",
  description:
    "Testez gratuitement 2 chapitres de la formation ATEX NIV 0. Directive 99/92/CE, zones ATEX, marquage Ex. E-learning + entretien formateur. Accès complet dès 129 € HT.",
  robots: { index: true, follow: true },
  alternates: { canonical: "https://prevensia-formation.fr/demo/atex" },
};

const CHAPTERS: DemoChapter[] = [
  {
    id: "introduction-atex",
    title: "1. Qu'est-ce qu'une atmosphère explosive ?",
    imagePath: "/elearning/atex/atex-formation-lie-lse.png",
    imageAlt: "Formation d'une ATEX — triangle du feu, domaine d'explosivité LIE/LSE",
    intro:
      "Une atmosphère explosive (ATEX) est un mélange d'air et de substances inflammables sous forme de gaz, vapeurs ou poussières. Lorsqu'elle s'enflamme, la réaction peut provoquer une explosion aux conséquences dévastatrices.",
    content: [
      "Une atmosphère explosive (ATEX) se forme lorsque des substances combustibles — gaz, vapeurs ou poussières — se mélangent à l'air dans des proportions situées entre la Limite Inférieure d'Explosivité (LIE) et la Limite Supérieure d'Explosivité (LSE). Seule la plage entre ces deux valeurs est explosive.",
      "Les ATEX sont présentes dans de nombreux secteurs : industrie chimique et pétrochimique, agroalimentaire (silos de farine, sucre, amidon), traitement des eaux et du gaz, imprimerie, menuiserie, métallurgie, stations-service et dépôts de carburant.",
      "Les accidents liés aux ATEX provoquent chaque année en France des dizaines d'accidents graves. Les explosions surviennent principalement lors d'opérations de maintenance ou de réparation.",
      "La prévention repose sur trois piliers : supprimer ou réduire la formation d'atmosphères explosives, éviter toute source d'inflammation, et mettre en place des mesures atténuant les effets d'une explosion éventuelle.",
    ],
    keyPoints: [
      "ATEX = mélange air + substances inflammables (gaz, vapeurs, poussières) entre LIE et LSE.",
      "Présentes dans de nombreux secteurs industriels, y compris agroalimentaire.",
      "La directive 99/92/CE impose des obligations à l'employeur.",
      "L'employeur doit établir un Document Relatif à la Protection Contre les Explosions (DRPCE).",
    ],
    legalRefs: [
      "Code du travail — Art. L4121-1 à L4121-5 : obligation générale de prévention.",
      "Directive 99/92/CE transposée par décret 2002-1553 : prescriptions minimales pour les lieux de travail ATEX.",
      "Art. R4227-42 et suivants du Code du travail : dispositions spécifiques aux atmosphères explosives.",
    ],
  },
  {
    id: "statistiques-reglementation",
    title: "2. La réglementation ATEX",
    imagePath: "/elearning/atex/atex-exemple-marquage-label.png",
    imageAlt: "Exemple de marquage ATEX : II 2G Ex ib IIC T4 Gb",
    intro:
      "Deux directives européennes constituent le socle de la réglementation ATEX. L'une concerne les employeurs, l'autre les fabricants d'équipements. Les connaître est indispensable pour agir conformément à la loi.",
    content: [
      "La directive 99/92/CE (ATEX 137 — lieux de travail) fixe les responsabilités de l'employeur : évaluer les risques, classer les zones, tenir un DRPCE, choisir les équipements adaptés et mettre en œuvre les mesures de prévention.",
      "La directive 2014/34/UE (ATEX 95 — équipements) concerne les fabricants. Elle définit les exigences pour les appareils destinés aux atmosphères explosives : marquage CE, certification, groupes et catégories.",
      "Le marquage réglementaire ATEX identifie la compatibilité d'un équipement avec les zones : groupe d'appareils (II pour surfaces), catégorie (1G/2G/3G pour gaz, 1D/2D/3D pour poussières), mode de protection Ex, groupe de gaz (IIA, IIB, IIC) et classe de température (T1 à T6).",
      "Les gaz sont classés par sensibilité à l'inflammation : IIA (propane — moins dangereux), IIB (éthylène), IIC (hydrogène et acétylène — le plus dangereux).",
    ],
    keyPoints: [
      "Directive 99/92/CE (ATEX 137) = obligations de l'EMPLOYEUR.",
      "Directive 2014/34/UE (ATEX 95) = obligations du FABRICANT d'équipements.",
      "DRPCE obligatoire : à établir avant tout travail, à tenir à jour.",
      "Marquage Ex : groupe + catégorie + mode protection + classe de température.",
      "Groupes de gaz : IIA (moins dangereux) → IIB → IIC (hydrogène, le plus dangereux).",
    ],
    legalRefs: [
      "Directive 99/92/CE (ATEX 137) transposée par décret 2002-1553.",
      "Directive 2014/34/UE (ATEX 95, refonte 94/9/CE) : équipements utilisés en atmosphère explosive.",
      "Code du travail — Art. R4227-42 à R4227-54.",
      "EN 60079-10-1 (gaz) et EN 60079-10-2 (poussières) : classification des zones.",
    ],
  },
];

export default function DemoAtexPage() {
  return (
    <DemoViewer
      formationTitle="ATEX NIV 0 — Sensibilisation aux atmosphères explosives"
      formationSubtitle="Parcours e-learning de sensibilisation aux ATEX pour tout personnel amené à intervenir en environnement susceptible de présenter un risque d'explosion. Directive 99/92/CE."
      chapters={CHAPTERS}
      priceOriginal={129}
      inscriptionUrl="/elearning"
      devisUrl="/demande-devis?type=atex"
      badge="ATEX NIV 0"
      norm="Directive 99/92/CE"
    />
  );
}
