/** Brick arch section divider. `fill` is the colour of the section below. */
export function ArchDivider({ fill = "var(--cream)", flip = false }: { fill?: string; flip?: boolean }) {
  return (
    <div aria-hidden="true" className={`relative -mb-px h-14 w-full overflow-hidden sm:h-20 ${flip ? "rotate-180" : ""}`}>
      <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="h-full w-full">
        <defs>
          <pattern id="bricks" width="40" height="20" patternUnits="userSpaceOnUse">
            <rect width="40" height="20" fill="var(--red)" />
            <path d="M0 10h40M20 0v10M0 10v10M40 10v10" stroke="oklch(0.35 0.1 30)" strokeWidth="2" />
          </pattern>
        </defs>
        <path d="M0 80V20h50a250 60 0 0 1 500 0h100a250 60 0 0 1 500 0h50v60z" fill="url(#bricks)" />
        <path d="M0 80V34h62a238 48 0 0 1 476 0h124a238 48 0 0 1 476 0h62v46z" fill={fill} />
      </svg>
    </div>
  );
}
