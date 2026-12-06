import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Méthode",
};

export default function MethodePage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
      <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
        Processus
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl text-[var(--ink)] md:text-5xl">
        Méthode
      </h1>
      <div className="prose-ns mt-10">
        <p>
          Neural Stack documente une veille technique continue sur tout ce qui touche à
          une éventuelle « pile corticale » : lecture du cerveau, stockage, sync, écriture,
          corps, limites physiques et droit.
        </p>
        <h2>Collecte</h2>
        <p>
          Un agent de veille (Poe) parcourt thèses, articles et prépublications, puis
          produit des bilans thématiques. La cadence interne inclut des passes fréquentes
          et un résumé matinal.
        </p>
        <h2>Publication</h2>
        <p>
          Rien n’est publié brut. Chaque claim affiché porte un statut : mesuré,
          prépublication, dérivé ou écarté. Les liens DOI / PMC sont préférés. Les erreurs
          de veille doivent être corrigées ici en priorité.
        </p>
        <h2>Ce que ce site n’est pas</h2>
        <p>
          Ce n’est pas un dispositif médical, pas une promesse de transfert d’esprit, pas
          un produit commercial. C’est une revue ouverte et un journal de bord pour garder
          une trace publique des verrous réels.
        </p>
        <h2>Inspiration</h2>
        <p>
          L’imaginaire d’Altered Carbon sert de point de départ culturel. Neural Stack
          n’est affilié ni à Netflix, ni à Richard K. Morgan, ni à aucune marque dérivée.
        </p>
      </div>
    </div>
  );
}
