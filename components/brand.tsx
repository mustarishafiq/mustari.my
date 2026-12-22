// The mustari.my mark: an M built as a bridge. Two towers, the main cable
// between them, and the deck running through.
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 56 44" className={className} fill="none" aria-hidden="true">
      <path className="mark-deck" d="M0 33.5H56" stroke="var(--color-signal)" strokeWidth="3" />
      <path className="mark-stay" d="M13 5 2 33M43 5l11 28" stroke="var(--color-signal)" strokeWidth="2" />
      <path d="M13 2v40M43 2v40" stroke="currentColor" strokeWidth="6" />
      <path d="M13 5l15 20L43 5" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" />
    </svg>
  );
}

export function Wordmark() {
  return <>mustari<span className="text-signal">.my</span></>;
}
