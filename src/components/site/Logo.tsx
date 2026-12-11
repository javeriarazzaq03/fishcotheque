export function FishMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="none" stroke="var(--amber)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 29c12-16 28-16 40-2l10-9v22l-10-9C35 45 19 45 7 29Z" />
      <path d="M26 18c-4 6-4 16 0 22M28 15l9-7 4 12" />
      <circle cx="17" cy="27" r="1.7" fill="var(--amber)" stroke="none" />
      <path d="M7 50c5-4 10 4 15 0s10 4 15 0 10 4 15 0" strokeWidth="2" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2">
      <FishMark className="h-9 w-9 shrink-0" />
      <span className="font-display text-xl leading-none text-cream sm:text-2xl">Fishcotheque</span>
    </span>
  );
}
