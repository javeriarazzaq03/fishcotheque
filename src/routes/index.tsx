import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { OpenBadge } from "@/components/site/HoursCard";
import { images, signatureDishes, site } from "@/data/site";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Fishcotheque · Fish & chips, Waterloo" },
    { name: "description", content: "Fresh fish and chips under the railway bridge at 79A Waterloo Road. Explore the menu and visit Fishcotheque. Concept demo." },
    { property: "og:title", content: "Fishcotheque · Fish & chips, Waterloo" },
    { property: "og:description", content: "A little chippy with a lot of character. Fresh fish, golden chips, right across from Waterloo Station." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Home,
});

function Home() {
  return (
    <>
      <section className="shop-hero relative isolate overflow-hidden bg-navy text-cream">
        <img src={images.hero} alt="Golden battered cod and chips, with lemon and a bottle of vinegar" className="absolute inset-0 -z-20 h-full w-full object-cover" fetchPriority="high" />
        <div className="shop-photo-shade absolute inset-0 -z-10" />
        <div className="shop-hero-inner mx-auto flex h-full max-w-7xl flex-col justify-between px-5 py-8 sm:px-8 sm:py-10">
          <div className="text-center">
            <p className="mb-3 text-xs font-semibold uppercase">Fish & chips · Waterloo, London</p>
            <h1 className="shop-title">{site.name}</h1>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className="text-3xl leading-tight sm:text-4xl">Proper fish. Proper chips.</h2>
              <p className="mt-3 max-w-sm text-base text-cream/90">Freshly battered. Fried golden. A splash of vinegar.<br className="hidden sm:block" /> Right across from Waterloo Station.</p>
              <Button asChild size="lg" className="mt-6 rounded-none"><Link to="/menu">Take a look at the menu <ArrowRight /></Link></Button>
            </div>
            <p className="text-[10px] uppercase text-cream/80">Sample image · concept demo</p>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-5 py-5 text-sm sm:px-8">
          <Link to="/visit" className="flex items-center gap-2 hover:text-primary"><MapPin className="h-4 w-4 text-primary" /> {site.address.line1}, Waterloo <ArrowUpRight className="h-4 w-4" /></Link>
          <span className="hidden text-muted-foreground sm:block">Eat in · Take away · Seven days a week</span>
          <OpenBadge />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-5 border-b border-border pb-6">
          <div><p className="mb-3 text-xs font-semibold uppercase text-primary">From the fryer</p><h2 className="text-3xl sm:text-4xl">The usual favourites.</h2></div>
          <Button asChild variant="link" className="px-0"><Link to="/menu">See the full menu <ArrowRight /></Link></Button>
        </div>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {signatureDishes.filter((_, i) => i === 0 || i === 2 || i === 3).map((dish) => (
            <Link key={dish.name} to="/menu" className="group block">
              <div className="relative overflow-hidden"><img src={dish.image} alt={dish.name} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]" /><span className="absolute bottom-2 left-2 bg-navy/80 px-2 py-1 text-[10px] text-cream">Sample image</span></div>
              <div className="mt-5 flex items-start justify-between gap-3"><h3 className="text-xl">{dish.name}</h3><ArrowUpRight className="h-5 w-5 shrink-0 text-primary" /></div>
              <p className="mt-2 text-sm text-muted-foreground">{dish.price}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <figure className="relative"><img src={images.interior} alt="The nautical dining room, with portholes and retro fittings" className="aspect-[4/3] w-full object-cover" loading="lazy" /><figcaption className="absolute bottom-2 left-2 bg-navy/80 px-2 py-1 text-[10px] text-cream">Sample image</figcaption></figure>
          <div><p className="mb-4 text-xs font-semibold uppercase text-primary">Not your average chippy</p><h2 className="text-3xl leading-tight sm:text-4xl">Under the bridge.<br />Out of the ordinary.</h2><p className="mt-6 max-w-md leading-relaxed text-muted-foreground">Portholes on the walls. Disco and jazz on the stereo. Fresh fish in the fryer. Our little spot on Waterloo Road has a character all its own.</p><p className="mt-4 max-w-md leading-relaxed text-muted-foreground">Drop in before the theatre, after the train, or just because you fancy fish and chips.</p><Button asChild variant="link" className="mt-5 px-0"><Link to="/story">A little more about us <ArrowRight /></Link></Button></div>
        </div>
      </section>

      <section className="bg-red text-cream">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-2 md:gap-20">
          <div><p className="mb-4 text-xs font-semibold uppercase">Pull up a chair</p><h2 className="text-3xl sm:text-4xl">See you at Waterloo.</h2><address className="mt-6 text-lg not-italic">{site.address.line1}<br />{site.address.line2}</address><Button asChild variant="secondary" size="lg" className="mt-7 rounded-none"><Link to="/visit">Find us <ArrowUpRight /></Link></Button></div>
          <div className="md:pt-8"><h3 className="text-xl">The fryer's on</h3><div className="mt-4 space-y-3 border-y border-cream/30 py-5">{site.hoursSummary.map((hours) => <p key={hours}>{hours}</p>)}</div><a href={`tel:${site.phones[0]?.tel}`} className="mt-5 inline-flex items-center gap-2 underline underline-offset-4"><Phone className="h-4 w-4" />{site.phones[0]?.label}</a><p className="mt-6 max-w-md text-sm leading-relaxed text-cream/85">{site.dietaryNotice}</p></div>
        </div>
      </section>
    </>
  );
}
