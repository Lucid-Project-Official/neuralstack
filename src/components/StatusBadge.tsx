import type { ClaimStatus } from "@/content/journal";
import { statusLabel } from "@/content/journal";

const colors: Record<ClaimStatus, string> = {
  measured: "text-[var(--ok)] border-[var(--ok)]/35 bg-[var(--ok)]/10",
  preprint: "text-[var(--warn)] border-[var(--warn)]/35 bg-[var(--warn)]/10",
  derived: "text-[var(--accent)] border-[var(--accent)]/35 bg-[var(--accent)]/10",
  rejected: "text-[var(--reject)] border-[var(--reject)]/35 bg-[var(--reject)]/10",
};

export function StatusBadge({ status }: { status: ClaimStatus }) {
  return (
    <span
      className={`inline-flex border px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.14em] ${colors[status]}`}
    >
      {statusLabel[status]}
    </span>
  );
}
