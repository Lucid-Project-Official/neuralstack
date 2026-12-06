import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions légales",
};

export default function LegalPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
      <h1 className="font-[family-name:var(--font-display)] text-4xl text-[var(--ink)]">
        Mentions légales
      </h1>
      <div className="prose-ns mt-10">
        <h2>Éditeur</h2>
        <p>
          Site éditorial « Neural Stack » — revue scientifique ouverte. Contact via le
          propriétaire du projet (Kestas / QuickFrag).
        </p>
        <h2>Hébergement</h2>
        <p>Hébergé gratuitement sur Vercel (Hobby).</p>
        <h2>Avertissement scientifique</h2>
        <p>
          Les contenus sont fournis à titre informatif. Ils ne constituent pas un avis
          médical, juridique ou d’investissement. Aucun implant, aucune thérapie et aucun
          « transfert de conscience » n’est proposé à la vente.
        </p>
        <h2>Propriété intellectuelle</h2>
        <p>
          Altered Carbon est une œuvre de fiction. Neural Stack n’est pas affilié à ses
          ayants droit. Les sources scientifiques citées restent la propriété de leurs
          auteurs et éditeurs.
        </p>
        <h2>Données</h2>
        <p>
          Ce site statique ne collecte pas de compte utilisateur. Les outils d’analytics
          éventuels de l’hébergeur peuvent journaliser des logs techniques.
        </p>
      </div>
    </div>
  );
}
