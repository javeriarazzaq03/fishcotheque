import type { ReactNode } from "react";
export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="font-script text-xl text-red">{children}</p>;
}
export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-background text-foreground">
      <div>
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
          <p className="text-xs font-semibold uppercase text-primary">{eyebrow}</p>
          <h1 className="mt-4 text-4xl sm:text-5xl">{title}</h1>
          {children && <div className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">{children}</div>}
        </div>
      </div>
    </section>
  );
}
