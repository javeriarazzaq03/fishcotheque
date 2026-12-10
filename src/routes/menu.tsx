import { createFileRoute } from "@tanstack/react-router";
import { Search, Leaf, AlertTriangle } from "lucide-react";
import { menu, site, ASK } from "@/data/site";
import { PageHero } from "@/components/site/Section";
import { TiltCard } from "@/components/site/TiltCard";
import { OrderButtons } from "@/components/site/OrderButtons";

type MenuSearch = { cat?: string; q?: string; veg?: boolean };

export const Route = createFileRoute("/menu")({
  validateSearch: (search: Record<string, unknown>): MenuSearch => {
    const out: MenuSearch = {};
    if (typeof search["cat"] === "string" && search["cat"]) out.cat = search["cat"];
    if (typeof search["q"] === "string" && search["q"]) out.q = search["q"];
    if (search["veg"] === true || search["veg"] === "true") out.veg = true;
    return out;
  },
  head: () => ({
    meta: [
      { title: "Menu · Fishcotheque" },
      { name: "description", content: "Fried and grilled fish, pies, burgers, sides, desserts and drinks at Fishcotheque, Waterloo." },
      { property: "og:title", content: "Menu · Fishcotheque" },
      { property: "og:description", content: "Cod, haddock, rock salmon, pies, sides and the deep-fried Mars Bar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const { cat = "all", q = "", veg = false } = Route.useSearch();
  const navigate = Route.useNavigate();
  const set = (patch: Partial<MenuSearch>) =>
    navigate({
      to: ".",
      search: (prev) => {
        const next = { ...prev, ...patch };
        if (!next.q) delete next.q;
        if (!next.veg) delete next.veg;
        if (!next.cat || next.cat === "all") delete next.cat;
        return next;
      },
      replace: true,
      resetScroll: false,
    });
  const needle = q.trim().toLowerCase();
  const cats = menu
    .filter((c) => cat === "all" || c.id === cat)
    .map((c) => ({
      ...c,
      items: c.items.filter((i) => (!veg || i.vegetarianTbc) && (!needle || i.name.toLowerCase().includes(needle) || c.title.toLowerCase().includes(needle))),
    }))
    .filter((c) => c.items.length > 0);

  return (
    <>
      <PageHero eyebrow="Fresh, never frozen" title="The Menu">
        <p>Prices as listed by the shop. Where we're not sure, it says "{ASK}".</p>
      </PageHero>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div role="note" className="flex gap-3 rounded-2xl border-2 border-red bg-card p-4 text-sm">
          <AlertTriangle className="h-5 w-5 shrink-0 text-red" aria-hidden="true" />
          <p><strong>Allergy & dietary notice:</strong> {site.dietaryNotice} Vegetarian tags are <em>to be confirmed</em> because fryers are shared.</p>
        </div>

        <div className="sticky top-[68px] z-30 -mx-4 mt-6 bg-cream/95 px-4 py-3 backdrop-blur">
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="relative flex-1">
              <span className="sr-only">Search the menu</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
              <input type="search" value={q} onChange={(e) => set({ q: e.target.value })} placeholder="Search cod, pie, milkshake…" className="w-full rounded-full border-2 border-navy bg-card py-2.5 pl-10 pr-4 outline-hidden focus-visible:ring-3 focus-visible:ring-ring" />
            </label>
            <button type="button" aria-pressed={veg} onClick={() => set({ veg: !veg })} className={`btn-retro py-2.5 text-sm ${veg ? "bg-amber text-navy" : "bg-card text-navy"}`}>
              <Leaf className="h-4 w-4" aria-hidden="true" /> Vegetarian (TBC)
            </button>
          </div>
          <div role="tablist" aria-label="Menu categories" className="mt-3 flex gap-2 overflow-x-auto pb-1">
            {[{ id: "all", title: "All" }, ...menu].map((c) => (
              <button key={c.id} role="tab" type="button" aria-selected={cat === c.id} onClick={() => set({ cat: c.id })} className={`shrink-0 rounded-full border-2 border-navy px-4 py-1.5 text-sm font-semibold transition-colors ${cat === c.id ? "bg-navy text-cream" : "bg-card text-navy hover:bg-muted"}`}>
                {c.title}
              </button>
            ))}
          </div>
        </div>

        {cats.length === 0 && <p className="py-16 text-center text-muted-foreground">Nothing matches that search. Try something else, or ask in store.</p>}

        <div className="mt-6 space-y-12">
          {cats.map((c) => (
            <section key={c.id} aria-labelledby={`h-${c.id}`}>
              <h2 id={`h-${c.id}`} className="text-3xl">{c.title}</h2>
              {c.subtitle && <p className="font-script text-lg text-red">{c.subtitle}</p>}
              <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                {c.items.map((i) => (
                  <li key={i.name}>
                    <TiltCard>
                      <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 rounded-2xl border-2 border-navy bg-card p-4 shadow-[var(--shadow-retro)]">
                        <div className="min-w-0">
                          <h3 className="font-sans text-base font-bold">{i.name}</h3>
                          {i.note && <p className="text-sm text-muted-foreground">{i.note}</p>}
                          {i.vegetarianTbc && <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-xs font-semibold"><Leaf className="h-3 w-3" aria-hidden="true" /> Vegetarian (to be confirmed)</span>}
                        </div>
                        <p className={`text-right text-sm font-bold ${i.price ? "text-red" : "text-muted-foreground"}`}>{i.price ?? ASK}</p>
                      </div>
                    </TiltCard>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <div className="chalkboard mt-16 rounded-2xl p-8 text-center text-cream">
          <h2 className="text-3xl text-amber">Fancy it at home?</h2>
          <p className="mt-2 text-cream/80">Order links are placeholders in this demo.</p>
          <OrderButtons className="mt-6 justify-center" />
        </div>
      </div>
    </>
  );
}
