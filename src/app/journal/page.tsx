import type { Metadata } from "next";
import Link from "next/link";
import { journal } from "@/content/journal";

export const metadata: Metadata = {
  title: "Journal",
};

export default function JournalPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
      <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
        Veille
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl text-[var(--ink)] md:text-5xl">
        Journal
      </h1>
      <p className="mt-4 max-w-2xl text-[var(--muted)] leading-relaxed">
        Bilans datés, claims filtrés et sourcés. Ce n’est pas le dump brut de la veille :
        chaque entrée a été sélectionnée pour publication.
      </p>
      <ul className="mt-12 divide-y divide-[var(--line)] border-y border-[var(--line)]">
        {journal.map((e) => (
          <li key={e.slug}>
            <Link href={`/journal/${e.slug}`} className="group block py-7">
              <p className="font-[family-name:var(--font-mono)] text-xs text-[var(--muted)]">
                {e.date}
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl text-[var(--ink)] group-hover:text-[var(--accent)]">
                {e.title}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
                {e.excerpt}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
