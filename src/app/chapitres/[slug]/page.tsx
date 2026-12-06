import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { chapterBodies } from "@/content/chapterBodies";
import { chapters, getChapter } from "@/content/chapters";
import { journal } from "@/content/journal";
import { StatusBadge } from "@/components/StatusBadge";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return chapters.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const chapter = getChapter(slug);
  return { title: chapter?.title ?? "Chapitre" };
}

export default async function ChapterPage({ params }: Props) {
  const { slug } = await params;
  const chapter = getChapter(slug);
  const body = chapterBodies[slug];
  if (!chapter || !body) notFound();

  const relatedClaims = journal.flatMap((e) =>
    e.claims
      .filter((c) => c.chapter === slug)
      .map((c) => ({ ...c, entrySlug: e.slug, entryDate: e.date })),
  );

  return (
    <div className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
      <Link
        href="/chapitres"
        className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-[var(--muted)] hover:text-[var(--accent)]"
      >
        ← Chapitres
      </Link>
      <h1 className="mt-6 font-[family-name:var(--font-display)] text-4xl text-[var(--ink)] md:text-5xl">
        {chapter.title}
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-[var(--ink)]">{body.lead}</p>
      <div className="prose-ns mt-10">
        {body.paragraphs.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
        <h2>Questions ouvertes</h2>
        <ul>
          {body.openQuestions.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ul>
      </div>

      {relatedClaims.length > 0 && (
        <section className="mt-16 border-t border-[var(--line)] pt-10">
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-[var(--ink)]">
            Claims liés
          </h2>
          <ul className="mt-6 space-y-8">
            {relatedClaims.map((c) => (
              <li key={c.title} className="border-l border-[var(--accent)]/40 pl-4">
                <div className="mb-2 flex flex-wrap items-center gap-3">
                  <StatusBadge status={c.status} />
                  <Link
                    href={`/journal/${c.entrySlug}`}
                    className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--muted)] hover:text-[var(--accent)]"
                  >
                    {c.entryDate}
                  </Link>
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-xl text-[var(--ink)]">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{c.body}</p>
                {c.sourceUrl ? (
                  <a
                    href={c.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-block font-[family-name:var(--font-mono)] text-[11px] text-[var(--accent)] hover:underline"
                  >
                    {c.sourceLabel}
                  </a>
                ) : (
                  <p className="mt-2 font-[family-name:var(--font-mono)] text-[11px] text-[var(--muted)]">
                    {c.sourceLabel}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
