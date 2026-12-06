import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-[var(--line)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <p className="font-[family-name:var(--font-display)] text-lg text-[var(--ink)]">
            Neural Stack
          </p>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--muted)]">
            Revue ouverte sur l’état de l’art de la sauvegarde cérébrale. Inspiration
            culturelle affirmée — aucune affiliation avec Altered Carbon / Netflix /
            Richard Morgan.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
          <Link href="/legal" className="hover:text-[var(--accent)]">
            Mentions
          </Link>
          <Link href="/methode" className="hover:text-[var(--accent)]">
            Méthode
          </Link>
          <Link href="/journal" className="hover:text-[var(--accent)]">
            Journal
          </Link>
        </div>
      </div>
    </footer>
  );
}
