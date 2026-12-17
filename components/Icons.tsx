export function ArrowDown({ className = '' }: { className?: string }) {
  return (
    <svg className={`arrow arrow--down ${className}`} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M7 1.5v11M2.5 8 7 12.5 11.5 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowRight({ className = '' }: { className?: string }) {
  return (
    <svg className={`arrow arrow--right ${className}`} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M1.5 7h11M8 2.5 12.5 7 8 11.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowNE() {
  return (
    <svg className="arrow-ne" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M3 9 9 3M4 3h5v5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
