export type ClaimStatus = "measured" | "preprint" | "derived" | "rejected";

export type Claim = {
  title: string;
  body: string;
  status: ClaimStatus;
  sourceLabel: string;
  sourceUrl?: string;
  chapter: string;
};

export type JournalEntry = {
  slug: string;
  date: string;
  title: string;
  excerpt: string;
  stats: { entries: number; sources: number; sections?: number };
  claims: Claim[];
  nextFocus: string;
};

export const journal: JournalEntry[] = [
  {
    slug: "2026-12-06",
    date: "2026-12-06",
    title: "Bilan veille — dimanche 6 décembre",
    excerpt:
      "48 entrées, ~132 sources. Point fort : les états chimiques cachés des synapses ne se réduisent pas à la force de connexion.",
    stats: { entries: 48, sources: 132, sections: 651 },
    nextFocus:
      "CaMKII à grande échelle, sync par assimilation, énergie NAND implant, texte final Conseil de l’Europe, électrodes sans or, écriture calée sur thêta en REM.",
    claims: [
      {
        title: "La force synaptique ne suffit pas",
        body: "Deux connexions de même force peuvent porter des états chimiques différents (étiquette < 3 h, complexe CaMKII/GluN2B). Un fichier de pile doit stocker ces états et les figer vite à la capture.",
        status: "measured",
        sourceLabel: "Chong 2025 · Benna & Fusi 2015",
        sourceUrl: "https://doi.org/10.1038/s42003-025-07998-w",
        chapter: "capture",
      },
      {
        title: "Mesure de taille au microscope : juste à la limite",
        body: "Écart auto vs manuel ~5 nm ; lire la force d’une petite synapse demande ~3,7 nm. Il faut enregistrer le biais de mesure avec chaque volume.",
        status: "measured",
        sourceLabel: "Mishchenko 2010",
        sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3215280/",
        chapter: "capture",
      },
      {
        title: "PSD-95 fluorescente ≠ force synaptique",
        body: "Lire la force via PSD-95 ne donne qu’environ 1 bit. Complément possible à la microscopie électronique, pas un remplacement.",
        status: "rejected",
        sourceLabel: "Cane 2014",
        sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6608529/",
        chapter: "fausses-pistes",
      },
      {
        title: "Empreinte cérébrale ne se fige pas tout de suite",
        body: "Après implantation, l’empreinte ne se stabilise qu’après ~100 jours, puis dérive encore un peu chaque jour — argument pour sync continue.",
        status: "measured",
        sourceLabel: "Ung 2017",
        sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5860812/",
        chapter: "synchronisation",
      },
      {
        title: "Conseil de l’Europe et émulation",
        body: "Un projet de lignes directrices (oct. 2026) cite explicitement émulation, répliques de souvenirs et personnes décédées. Un modèle commercial type fiction irait à leur encontre.",
        status: "preprint",
        sourceLabel: "Projet T-PD 21/10/2026",
        sourceUrl:
          "https://rm.coe.int/t-pd-2025-1-rev7-draft-guidelines-neuroscience-21-october-2026-clean-c/48802ec804",
        chapter: "legal",
      },
    ],
  },
  {
    slug: "2026-12-05",
    date: "2026-12-05",
    title: "Bilan veille — samedi 5 décembre",
    excerpt:
      "47 entrées. Capture, stockage et cadre légal avancent ; la veille reste stable nuit et jour.",
    stats: { entries: 47, sources: 120, sections: 604 },
    nextFocus: "Densifier limites physiques et émulation ; croiser sources implant sans fil.",
    claims: [
      {
        title: "La veille 30 min tient le rythme",
        body: "Sur 24 h, des dizaines d’entrées sourcées alimentent une thèse interne à 10 chapitres — sans publication finale encore.",
        status: "derived",
        sourceLabel: "Journal Neural Stack",
        chapter: "feuille-de-route",
      },
    ],
  },
  {
    slug: "2026-12-04",
    date: "2026-12-04",
    title: "Bilan veille — vendredi 4 décembre",
    excerpt: "40 entrées. Priorité aux verrous de capture et au budget thermique.",
    stats: { entries: 40, sources: 110, sections: 580 },
    nextFocus: "Plafond de chaleur multi-implants ; formats d’archive.",
    claims: [
      {
        title: "Le budget chaleur domine le design",
        body: "Toute architecture de lecture dense se heurte d’abord à la dissipation dans le crâne, pas au débit radio vers le cloud.",
        status: "derived",
        sourceLabel: "Synthèse bilans novembre–décembre",
        chapter: "limites",
      },
    ],
  },
];

export function getJournalEntry(slug: string) {
  return journal.find((e) => e.slug === slug);
}

export const statusLabel: Record<ClaimStatus, string> = {
  measured: "Mesuré",
  preprint: "Prépublication",
  derived: "Dérivé",
  rejected: "Écarté",
};
