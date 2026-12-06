import Link from "next/link";
import { chapters } from "@/content/chapters";
import { journal } from "@/content/journal";

export default function HomePage() {
  const latest = journal[0];

  return (
    <>
      <section className="relative min-h-[calc(100vh-4.25rem)] overflow-hidden">
        <div className="pointer-events-none absolute inset-0 grid-noise" aria-hidden />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[55%]"
          aria-hidden
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(61,214,198,0.18),transparent_55%)]" />
          <svg
            className="anim-pulse absolute inset-0 h-full w-full opacity-40"
            viewBox="0 0 800 900"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYMid slice"
          >
            <path
              d="M120 180C220 120 320 140 380 220C440 300 520 320 620 280"
              stroke="#3dd6c6"
              strokeWidth="1.2"
              opacity="0.5"
            />
            <path
              d="M80 340C200 300 280 380 360 420C480 480 560 440 720 500"
              stroke="#3dd6c6"
              strokeWidth="1"
              opacity="0.35"
            />
            <path
              d="M140 560C240 520 300 600 420 620C540 640 620 700 740 680"
              stroke="#e8b86d"
              strokeWidth="1"
              opacity="0.28"
            />
            {[
              [380, 220],
              [620, 280],
              [360, 420],
              [720, 500],
              [420, 620],
              [240, 520],
              [520, 320],
            ].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="3.5" fill="#3dd6c6" opacity="0.55" />
            ))}
          </svg>
        </div>

        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-4.25rem)] max-w-6xl flex-col justify-center px-5 py-16 md:px-8">
          <p className="anim-rise font-[family-name:var(--font-display)] text-5xl leading-[0.95] tracking-tight text-[var(--ink)] sm:text-6xl md:text-7xl lg:text-8xl">
            Neural Stack
          </p>
          <div className="anim-line mt-5 h-px w-40 bg-[var(--accent)] md:w-56" />
          <h1 className="anim-rise anim-rise-delay-1 mt-8 max-w-xl font-[family-name:var(--font-display)] text-2xl leading-snug text-[var(--ink)] md:text-3xl">
            État de l’art sourcé de la sauvegarde cérébrale
          </h1>
          <p className="anim-rise anim-rise-delay-2 mt-4 max-w-lg text-base leading-relaxed text-[var(--muted)] md:text-lg">
            Revue ouverte : capture, stockage, sync, écriture, limites et droit — sans
            promesse de pile, avec sources.
          </p>
          <div className="anim-rise anim-rise-delay-3 mt-10 flex flex-wrap gap-4">
            <Link
              href="/journal"
              className="bg-[var(--accent)] px-5 py-3 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-[#04110f] transition hover:bg-[#6ee6d8]"
            >
              Lire le journal
            </Link>
            <Link
              href="/chapitres"
              className="border border-[var(--line)] px-5 py-3 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              Voir les chapitres
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--line)]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
            Dernier bilan
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl text-[var(--ink)] md:text-4xl">
            {latest.title}
          </h2>
          <p className="mt-4 max-w-2xl text-[var(--muted)] leading-relaxed">
            {latest.excerpt}
          </p>
          <p className="mt-4 font-[family-name:var(--font-mono)] text-xs text-[var(--muted)]">
            {latest.stats.entries} entrées · {latest.stats.sources} sources
            {latest.stats.sections ? ` · ${latest.stats.sections} sections thèse` : ""}
          </p>
          <Link
            href={`/journal/${latest.slug}`}
            className="mt-8 inline-block font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-[var(--accent)] hover:underline"
          >
            Ouvrir le bilan →
          </Link>
        </div>
      </section>

      <section className="border-t border-[var(--line)]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
            Carte
          </p>
          <h2 className="mt-3 max-w-xl font-[family-name:var(--font-display)] text-3xl text-[var(--ink)] md:text-4xl">
            Dix chapitres pour un seul problème
          </h2>
          <p className="mt-4 max-w-xl text-[var(--muted)]">
            Chaque chapitre agrège les claims stables. Le journal apporte les mises à jour
            datées.
          </p>
          <ul className="mt-12 divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {chapters.map((c, i) => (
              <li key={c.slug}>
                <Link
                  href={`/chapitres/${c.slug}`}
                  className="group flex flex-col gap-2 py-5 transition md:flex-row md:items-baseline md:gap-8"
                >
                  <span className="font-[family-name:var(--font-mono)] text-xs text-[var(--muted)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-[12rem] font-[family-name:var(--font-display)] text-xl text-[var(--ink)] group-hover:text-[var(--accent)]">
                    {c.title}
                  </span>
                  <span className="flex-1 text-sm leading-relaxed text-[var(--muted)]">
                    {c.summary}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
