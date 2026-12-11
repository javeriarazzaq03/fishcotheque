export function FishMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="var(--red)" stroke="var(--cream)" strokeWidth="3" />
      <path d="M14 32c6-9 18-12 28-6l8-6v24l-8-6c-10 6-22 3-28-6z" fill="var(--amber)" stroke="var(--navy-deep)" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="22" cy="30" r="2.4" fill="var(--navy-deep)" />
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
