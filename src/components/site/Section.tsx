import type { ReactNode } from "react";
export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="font-script text-xl text-red">{children}</p>;
}
export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-navy text-cream">
      <div className="pattern-maritime">
        <div className="mx-auto max-w-5xl px-4 py-16 text-center sm:py-24">
          <p className="font-script text-2xl text-amber">{eyebrow}</p>
          <h1 className="mt-2 text-4xl sm:text-6xl">{title}</h1>
          {children && <div className="mx-auto mt-5 max-w-2xl text-cream/80">{children}</div>}
        </div>
      </div>
      <div className="pattern-checks h-3 w-full" aria-hidden="true" />
    </section>
  );
}
