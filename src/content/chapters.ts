export type Chapter = {
  slug: string;
  title: string;
  summary: string;
  status: "dense" | "en-cours" | "amorce";
};

export const chapters: Chapter[] = [
  {
    slug: "capture",
    title: "Capture du cerveau",
    summary:
      "Lire le câblage, l’excitabilité et les états chimiques sans détruire l’information — et sans cuire le tissu.",
    status: "dense",
  },
  {
    slug: "stockage",
    title: "Stockage",
    summary:
      "Formats, archives, mémoire tampon implantée, ADN, verre, bande : ce qui tient vraiment à l’échelle d’une pile humaine.",
    status: "dense",
  },
  {
    slug: "synchronisation",
    title: "Synchronisation",
    summary:
      "Envoyer les changements vers un boîtier puis le cloud sans dépasser le budget énergie du crâne.",
    status: "dense",
  },
  {
    slug: "emulation",
    title: "Émulation",
    summary:
      "Faire tourner une copie : coût GPU, chaos neuronal, tests de fidélité qui ne trompent pas.",
    status: "en-cours",
  },
  {
    slug: "ecriture",
    title: "Écriture dans un cerveau",
    summary:
      "Réécrire des souvenirs ou des poids synaptiques : parallélisme, sommeil, opsines, limites biologiques.",
    status: "dense",
  },
  {
    slug: "corps-receveur",
    title: "Corps receveur",
    summary:
      "Clone, bio-impression, maturation, immunité : pourquoi un corps « prêt » n’existe pas encore.",
    status: "dense",
  },
  {
    slug: "limites",
    title: "Limites physiques",
    summary:
      "Chaleur, alimentation sans fil, durée de vie des implants, radiations, connecteurs.",
    status: "en-cours",
  },
  {
    slug: "legal",
    title: "Cadre légal",
    summary:
      "France et UE : neurodonnées, dispositifs médicaux, clonage, héritage numérique, lignes directrices.",
    status: "dense",
  },
  {
    slug: "fausses-pistes",
    title: "Fausses pistes",
    summary:
      "Ce que la veille a écarté : ultrasons miracle, mind captioning, Digital Brain, etc.",
    status: "en-cours",
  },
  {
    slug: "feuille-de-route",
    title: "Feuille de route",
    summary:
      "Verrous ordonnés : de la revue ouverte à un éventuel prototype de lecture, sans promesse de pile.",
    status: "amorce",
  },
];

export function getChapter(slug: string) {
  return chapters.find((c) => c.slug === slug);
}
