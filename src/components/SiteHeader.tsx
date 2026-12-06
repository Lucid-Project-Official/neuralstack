import Link from "next/link";

const links = [
  { href: "/chapitres", label: "Chapitres" },
  { href: "/journal", label: "Journal" },
  { href: "/methode", label: "Méthode" },
];

export function SiteHeader() {
  return (
    <header className="relative z-20 border-b border-[var(--line)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4 md:px-8">
        <Link href="/" className="group flex items-baseline gap-2">
          <span className="font-[family-name:var(--font-display)] text-xl tracking-tight text-[var(--ink)] md:text-2xl">
            Neural Stack
          </span>
          <span className="hidden font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-[var(--muted)] sm:inline">
            revue
          </span>
        </Link>
        <nav className="flex items-center gap-4 md:gap-6">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
