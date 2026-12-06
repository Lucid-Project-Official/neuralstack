export const chapterBodies: Record<
  string,
  { lead: string; paragraphs: string[]; openQuestions: string[] }
> = {
  capture: {
    lead: "Sans capture fidèle, il n’y a rien à stocker, synchroniser ni réécrire.",
    paragraphs: [
      "La veille distingue lecture vivante (implant, optique, moléculaire) et lecture destructive (fixation, coupe, rayons X). Aucune voie ne lit aujourd’hui un cerveau humain entier au grain synaptique utile pour une « pile ».",
      "Les résultats récents insistent sur autre chose que le connectome nu : états chimiques, synapses électriques, neuropeptides, myéline, astrocytes. Une cartographie « câbles seulement » laisse des trous.",
      "Les fausses pistes fréquentes : IRM comme copie, mind captioning, ultrasons « scanner dans l’eau ». Ils donnent des étiquettes ou du flux sanguin, pas une archive de l’esprit.",
    ],
    openQuestions: [
      "Quel format minimal (connexions + excitabilité + confiance + molécules) ?",
      "Comment figer les états chimiques avant qu’ils ne dérivent ?",
      "Quel budget chaleur pour N canaux implantés à vie ?",
    ],
  },
  stockage: {
    lead: "Une pile humaine se compte en pétaoctets ; le format compte autant que le support.",
    paragraphs: [
      "Bande LTO, codes de secours, Zarr, SONATA/NWB : des briques existent. Aucune n’a été prouvée à l’échelle d’un cortex humain annoté.",
      "L’ADN et le verre restent des pistes d’archive froide, pas de buffer implant. Le coût et la latence d’écriture ADN restent hors jeu pour une sync continue.",
      "Règle de conception : nombres à virgule fixe, protection des bits critiques, triple copie pour le chaud et erasure coding pour le froid.",
    ],
    openQuestions: [
      "Combien de To pour une carte « corrigeable » vs une carte figée ?",
      "Quelle mémoire non volatile tient dans le budget µW d’un implant ?",
    ],
  },
  synchronisation: {
    lead: "Le goulot n’est presque jamais la radio : c’est l’énergie de la mesure.",
    paragraphs: [
      "Envoyer chaque spike d’un cerveau entier dépasse les budgets thermiques d’ordres de grandeur. Il faut résumer : événements, poids, excitabilité — pas le flux brut.",
      "Schéma réaliste : puce → boîtier porté (collier, téléphone) → cloud différé. Chiffrer trop tôt coûte plus cher que transmettre.",
      "La dérive journalière de ce qu’on peut lire plaide pour des sauvegardes cohérentes et continues, pas pour un snapshot annuel.",
    ],
    openQuestions: [
      "Quel débit utile après compression « intelligente » ?",
      "Où placer les clés de chiffrement (implant vs boîtier) ?",
    ],
  },
  emulation: {
    lead: "Faire tourner n’est pas prouver que c’est la personne.",
    paragraphs: [
      "Des cortex de souris tournent déjà sur supercalculateurs. L’échelle humaine reste un problème d’énergie et de principe : le chaos neuronal fait décrocher une copie en moins d’une seconde si l’on exige le spike-à-spike.",
      "Les tests conversationnels ou de personnalité sont trop faibles : un humain n’est d’accord avec lui-même qu’à ~60–80 % selon les tâches. Il faut des souvenirs non numérisés et des choix réels.",
    ],
    openQuestions: [
      "Quelle couche « lente » (poids, forme) suffit pour une émulation utile ?",
      "Quels benchmarks anti-tromperie ?",
    ],
  },
  ecriture: {
    lead: "Écrire est plus dur que lire : la biologie impose le parallélisme et le timing.",
    paragraphs: [
      "Créer une synapse ou un engramme se compte en secondes à minutes par groupe de neurones. Réécrire un cortex en une nuit demanderait un parallélisme hors d’atteinte.",
      "Les pistes crédibles passent par le sommeil (ripples, ondes lentes) et la stimulation en boucle fermée — pas par un flash synaptique global.",
    ],
    openQuestions: [
      "Quelle granularité d’écriture (synapse vs ensemble) ?",
      "Comment ouvrir une fenêtre de plasticité sans détruire le reste ?",
    ],
  },
  "corps-receveur": {
    lead: "Un clone n’est pas une enveloppe vide prête à recevoir une pile.",
    paragraphs: [
      "Le hasard du développement, les mutations somatiques et la maturation (~décennies pour fibres et cortex) détruisent l’idée d’un corps « interchangeable ».",
      "Bio-impression et organoïdes avancent, mais densités, vaisseaux et âge cellulaire restent des verrous. Le rajeunissement partiel sans effacer le contenu est une piste pour préparer un cerveau existant, pas pour fabriquer une enveloppe neuve.",
    ],
    openQuestions: [
      "Tolérance immunitaire d’un tissu imprimé ?",
      "Combien de structure peut-on présupposer vs devoir écrire ?",
    ],
  },
  limites: {
    lead: "Chaleur, connecteurs et normes d’exposition bornent le design avant la science-fiction.",
    paragraphs: [
      "Les implants d’aujourd’hui tiennent quelques années ; les connecteurs cassent. Sans fil et modules remplaçables deviennent des contraintes d’ingénierie, pas des options.",
      "Alimenter et lire des millions de canaux sous ICNIRP / FDA force des nW par canal et des relais sous le crâne.",
    ],
    openQuestions: [
      "Plafond mW total multi-implants sur années ?",
      "Compatibilité IRM obligatoire ?",
    ],
  },
  legal: {
    lead: "En France et en UE, une pile hors soin n’a pas de cadre accueillant.",
    paragraphs: [
      "Neurodonnées, dispositifs de classe III, interdiction du clonage reproductif, HDS, AI Act : la revue documente le mur réglementaire autant que le mur physique.",
      "Les lignes directrices du Conseil de l’Europe sur les neurotechnologies (projet 2026) mentionnent déjà émulation et répliques — signal fort pour toute ambition commerciale type fiction.",
    ],
    openQuestions: [
      "Quelle indication médicale d’entrée pour un implant de lecture ?",
      "Statut juridique d’une copie après décès ?",
    ],
  },
  "fausses-pistes": {
    lead: "Écarter clairement évite de brûler du temps et de l’argent.",
    paragraphs: [
      "Ultrasons crâniens pour « tout lire », Digital Brain recalibré en continu, PSD-95 comme force synaptique, records radio Tbit/s qui ne touchent pas le vrai goulot : la veille les marque comme rejetées avec sources.",
    ],
    openQuestions: ["Quelles pistes médiatiques doivent être déclassées chaque mois ?"],
  },
  "feuille-de-route": {
    lead: "Aujourd’hui : revue. Demain : autorité. Plus tard seulement : prototype de lecture.",
    paragraphs: [
      "Neural Stack ne vend pas de puce. Le site accumule des claims sourcés, un journal de veille et une carte des verrous.",
      "Quand le capital existera, la feuille de route technique commence par la lecture contrainte (canaux, chaleur, consentement), pas par l’écriture d’une conscience complète.",
    ],
    openQuestions: [
      "Quels 10 verrous bloquent un MVP de lecture ?",
      "Quelle preuve publique suffit pour ouvrir un labo ?",
    ],
  },
};
