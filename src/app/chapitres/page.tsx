import type { Metadata } from "next";
import Link from "next/link";
import { chapters } from "@/content/chapters";

export const metadata: Metadata = {
  title: "Chapitres",
};

export default function ChapitresPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
      <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
        Structure
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl text-[var(--ink)] md:text-5xl">
        Chapitres
      </h1>
      <p className="mt-4 max-w-2xl text-[var(--muted)] leading-relaxed">
        Synthèses stables. Les nouveautés du jour vivent dans le journal ; ici, on
        consolide ce qui résiste à la relecture.
      </p>
      <ul className="mt-12 grid gap-0 border-t border-[var(--line)]">
        {chapters.map((c, i) => (
          <li key={c.slug} className="border-b border-[var(--line)]">
            <Link
              href={`/chapitres/${c.slug}`}
              className="group grid gap-3 py-7 md:grid-cols-[4rem_1fr_8rem] md:items-start"
            >
              <span className="font-[family-name:var(--font-mono)] text-xs text-[var(--muted)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-2xl text-[var(--ink)] group-hover:text-[var(--accent)]">
                  {c.title}
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
                  {c.summary}
                </p>
              </div>
              <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-[var(--muted)]">
                {c.status === "dense"
                  ? "Dense"
                  : c.status === "en-cours"
                    ? "En cours"
                    : "Amorce"}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
