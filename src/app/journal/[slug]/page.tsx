import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StatusBadge } from "@/components/StatusBadge";
import { getJournalEntry, journal } from "@/content/journal";
import { getChapter } from "@/content/chapters";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return journal.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = getJournalEntry(slug);
  return { title: entry?.title ?? "Bilan" };
}

export default async function JournalEntryPage({ params }: Props) {
  const { slug } = await params;
  const entry = getJournalEntry(slug);
  if (!entry) notFound();

  return (
    <div className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
      <Link
        href="/journal"
        className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-[var(--muted)] hover:text-[var(--accent)]"
      >
        ← Journal
      </Link>
      <p className="mt-6 font-[family-name:var(--font-mono)] text-xs text-[var(--muted)]">
        {entry.date}
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl text-[var(--ink)] md:text-5xl">
        {entry.title}
      </h1>
      <p className="mt-5 text-[var(--muted)] leading-relaxed">{entry.excerpt}</p>
      <p className="mt-4 font-[family-name:var(--font-mono)] text-xs text-[var(--accent)]">
        {entry.stats.entries} entrées · {entry.stats.sources} sources
        {entry.stats.sections ? ` · ${entry.stats.sections} sections` : ""}
      </p>

      <section className="mt-12 space-y-10">
        {entry.claims.map((c) => {
          const chapter = getChapter(c.chapter);
          return (
            <article
              key={c.title}
              className="border-t border-[var(--line)] pt-8 first:border-t-0 first:pt-0"
            >
              <div className="mb-3 flex flex-wrap items-center gap-3">
                <StatusBadge status={c.status} />
                {chapter && (
                  <Link
                    href={`/chapitres/${chapter.slug}`}
                    className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.12em] text-[var(--muted)] hover:text-[var(--accent)]"
                  >
                    {chapter.title}
                  </Link>
                )}
              </div>
              <h2 className="font-[family-name:var(--font-display)] text-2xl text-[var(--ink)]">
                {c.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{c.body}</p>
              {c.sourceUrl ? (
                <a
                  href={c.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-block font-[family-name:var(--font-mono)] text-[11px] text-[var(--accent)] hover:underline"
                >
                  {c.sourceLabel} ↗
                </a>
              ) : (
                <p className="mt-3 font-[family-name:var(--font-mono)] text-[11px] text-[var(--muted)]">
                  {c.sourceLabel}
                </p>
              )}
            </article>
          );
        })}
      </section>

      <section className="mt-14 border-t border-[var(--line)] pt-8">
        <h2 className="font-[family-name:var(--font-display)] text-xl text-[var(--ink)]">
          Prochaines 24 h
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{entry.nextFocus}</p>
      </section>
    </div>
  );
}
