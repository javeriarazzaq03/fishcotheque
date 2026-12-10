import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { gallery } from "@/data/site";
import { PageHero } from "@/components/site/Section";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery · Fishcotheque" },
      { name: "description", content: "Food, interior and the railway arch shop front. Sample images for this concept demo." },
      { property: "og:title", content: "Gallery · Fishcotheque" },
      { property: "og:description", content: "Fish, chips and retro charm under the arches." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GalleryPage,
});

const filters = ["All", "Food", "Interior", "Exterior"] as const;

function GalleryPage() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [open, setOpen] = useState<number | null>(null);
  const items = gallery.filter((g) => filter === "All" || g.category === filter);
  const current = open === null ? undefined : items[open];

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => (o === null ? o : (o + 1) % items.length));
      if (e.key === "ArrowLeft") setOpen((o) => (o === null ? o : (o - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, items.length]);

  return (
    <>
      <PageHero eyebrow="Gallery" title="Under the arches">
        <p>All photos here are labelled sample images until the shop's own photography is added.</p>
      </PageHero>
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter photos">
          {filters.map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className={`rounded-full border-2 border-navy px-4 py-1.5 text-sm font-semibold ${filter === f ? "bg-navy text-cream" : "bg-card"}`}>{f}</button>
          ))}
        </div>
        <div className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {items.map((g, i) => (
            <button key={g.src + g.alt} type="button" onClick={() => setOpen(i)} className="group relative mb-5 block w-full break-inside-avoid overflow-hidden rounded-3xl border-2 border-navy" aria-label={`Open ${g.alt}`}>
              <img src={g.src} alt={g.alt} loading="lazy" className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${g.tall ? "aspect-[3/4]" : "aspect-[4/3]"}`} />
              <span className="absolute left-3 top-3 rounded-full bg-navy/80 px-2 py-0.5 text-[10px] font-semibold uppercase text-cream">Sample image</span>
              <span className="absolute bottom-3 left-3 rounded-full bg-cream/90 px-3 py-1 text-xs font-semibold text-navy">{g.category}</span>
            </button>
          ))}
        </div>
      </div>
      {current && open !== null && (
        <div role="dialog" aria-modal="true" aria-label={current.alt} className="fixed inset-0 z-[90] flex items-center justify-center bg-navy-deep/95 p-4" onClick={() => setOpen(null)}>
          <figure className="relative max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <img src={current.src} alt={current.alt} className="max-h-[80vh] rounded-2xl object-contain" />
            <figcaption className="mt-3 text-center text-sm text-cream">{current.alt} · Sample image</figcaption>
          </figure>
          <button type="button" aria-label="Close" autoFocus onClick={() => setOpen(null)} className="absolute right-4 top-4 rounded-full bg-cream p-2 text-navy"><X className="h-5 w-5" /></button>
          <button type="button" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + items.length) % items.length); }} className="absolute left-3 top-1/2 rounded-full bg-cream p-2 text-navy"><ChevronLeft className="h-6 w-6" /></button>
          <button type="button" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % items.length); }} className="absolute right-3 top-1/2 rounded-full bg-cream p-2 text-navy"><ChevronRight className="h-6 w-6" /></button>
        </div>
      )}
    </>
  );
}
