import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef } from "react";
import { Star, Fish, Flame, Music, TrainFront, Phone } from "lucide-react";
import { SceneMount } from "@/components/three/SceneMount";
import { ArchDivider } from "@/components/site/ArchDivider";
import { OrderButtons } from "@/components/site/OrderButtons";
import { TiltCard } from "@/components/site/TiltCard";
import { Reveal } from "@/components/site/Reveal";
import { Eyebrow } from "@/components/site/Section";
import { HoursTable, OpenBadge } from "@/components/site/HoursCard";
import { MapEmbed } from "@/components/site/MapEmbed";
import { VinegarIcon } from "@/components/site/Icons";
import { useScrollProgress } from "@/hooks/use-scroll-progress";
import { images, settings, signatureDishes, site, storySteps } from "@/data/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fishcotheque · London's iconic retro fish & chip shop" },
      { name: "description", content: "Fresh fish fried in nut oil under the railway bridge opposite Waterloo Station. Concept demo." },
      { property: "og:title", content: "Fishcotheque · Retro fish & chips at Waterloo" },
      { property: "og:description", content: "Fresh, never frozen, fried in nut oil, steps from Waterloo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const loadHero = () => import("@/components/three/HeroScene");
const loadStory = () => import("@/components/three/StoryScene");
const loadCrunch = () => import("@/components/three/CrunchScene");
const loadArch = () => import("@/components/three/ArchScene");
const loadDessert = () => import("@/components/three/DessertScene");
const icons = [Fish, Flame, Music, TrainFront];

function Home() {
  return (
    <>
      <Hero />
      <Highlights />
      <ScrollStory />
      <Crunch />
      <Signatures />
      <Dessert />
      <ArchSection />
      <Ratings />
      <HoursMap />
      <FinalCta />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy text-cream">
      <div className="pattern-maritime absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-4 pb-10 pt-8 lg:grid-cols-2 lg:pb-20 lg:pt-16">
        <div className="order-2 lg:order-1">
          <p className="font-script text-2xl text-amber">Since the disco days</p>
          <h1 className="mt-3 text-4xl leading-[1.05] sm:text-5xl xl:text-6xl">{site.tagline}</h1>
          <p className="mt-5 max-w-lg text-lg text-cream/80">Fresh fish, battered to order and fried golden in nut oil. Right across from Waterloo Station.</p>
          {settings.showAward && <p className="mt-4 inline-block rounded-full border border-amber px-4 py-1 text-sm text-amber">{site.award}</p>}
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/menu" className="btn-retro bg-red text-cream">View Menu</Link>
            <a href={site.ordering.uberEats} className="btn-retro vinegar-shake bg-amber text-navy"><VinegarIcon /> Order Online</a>
          </div>
          <div className="mt-6"><OpenBadge /></div>
        </div>
        <SceneMount load={loadHero} fallback={images.hero} alt="Golden battered cod and chips in a paper-lined tray with lemon and vinegar" className="order-1 aspect-square w-full lg:order-2" priority />
      </div>
      <ArchDivider fill="var(--cream)" />
    </section>
  );
}

function Highlights() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {site.highlights.map((h, i) => {
          const Icon = icons[i] ?? Fish;
          return (
            <Reveal key={h.title}>
              <div className="h-full rounded-3xl border-2 border-navy bg-card p-6 shadow-[var(--shadow-retro)]">
                <Icon className="h-8 w-8 text-red" aria-hidden="true" />
                <h2 className="mt-4 text-xl">{h.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{h.text}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function ScrollStory() {
  const ref = useRef<HTMLElement>(null);
  const { progress, step } = useScrollProgress(ref, storySteps.length);
  return (
    <section ref={ref} className="relative h-[400vh] bg-navy text-cream" aria-label="From sea to plate">
      <div className="sticky top-16 flex h-[calc(100svh-4rem)] flex-col overflow-hidden lg:flex-row">
        <div className="relative z-10 flex flex-col justify-center px-6 pt-8 lg:w-2/5 lg:px-12">
          <p className="font-script text-2xl text-amber">From sea to plate</p>
          <ol className="mt-4 space-y-3">
            {storySteps.map((s, i) => (
              <li key={s.title} className={`transition-all duration-500 ${i === step ? "opacity-100" : "hidden opacity-30 lg:block"}`}>
                <p className="text-sm font-bold text-amber">Step {i + 1} of 4</p>
                <h2 className="text-3xl sm:text-4xl">{s.title}</h2>
                <p className={`mt-1 max-w-sm text-cream/80 ${i === step ? "" : "lg:hidden"}`}>{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex gap-2" aria-hidden="true">
            {storySteps.map((s, i) => <span key={s.title} className={`h-1.5 flex-1 rounded-full ${i <= step ? "bg-amber" : "bg-cream/20"}`} />)}
          </div>
        </div>
        <SceneMount load={loadStory} progress={progress} fallback={storySteps[step]?.image ?? images.step1} alt={storySteps[step]?.title ?? "From sea to plate"} className="min-h-0 flex-1" />
      </div>
    </section>
  );
}

function Crunch() {
  const ref = useRef<HTMLElement>(null);
  const { progress } = useScrollProgress(ref, 1, "top 80%", "center 40%");
  return (
    <section ref={ref} className="bg-cream">
      <ArchDivider fill="var(--cream)" />
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 lg:grid-cols-2">
        <SceneMount load={loadCrunch} progress={progress} fallback={images.crunch} alt="Battered fish breaking open to show flaky white flesh and steam" className="aspect-[4/3] w-full" />
        <Reveal>
          <Eyebrow>The crunch moment</Eyebrow>
          <h2 className="mt-2 text-4xl sm:text-5xl">Crisp outside. Flaky, steaming inside.</h2>
          <p className="mt-4 max-w-md text-muted-foreground">Scroll to break it open. A light, golden batter seals in fresh white fish so every bite flakes apart.</p>
        </Reveal>
      </div>
    </section>
  );
}

function Signatures() {
  return (
    <section className="bg-cream pb-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><Eyebrow>Chalked up today</Eyebrow><h2 className="text-4xl sm:text-5xl">Signature dishes</h2></div>
          <Link to="/menu" className="btn-retro bg-navy text-cream">Full menu</Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {signatureDishes.map((d) => (
            <TiltCard key={d.name}>
              <article className="overflow-hidden rounded-3xl border-2 border-navy bg-card shadow-[var(--shadow-card)]">
                <div className="relative">
                  <img src={d.image} alt={d.name} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                  <span className="absolute left-3 top-3 rounded-full bg-navy/80 px-2 py-0.5 text-[10px] font-semibold uppercase text-cream">Sample image</span>
                </div>
                <div className="pattern-checks h-2" aria-hidden="true" />
                <div className="flex items-center justify-between gap-3 p-5">
                  <h3 className="text-xl">{d.name}</h3>
                  <p className="shrink-0 font-bold text-red">{d.price}</p>
                </div>
              </article>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function Dessert() {
  const ref = useRef<HTMLElement>(null);
  const { progress } = useScrollProgress(ref, 1, "top 80%", "center 40%");
  return (
    <section ref={ref} className="bg-navy text-cream">
      <ArchDivider fill="var(--navy)" />
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 lg:grid-cols-2">
        <Reveal className="order-2 lg:order-1">
          <p className="font-script text-2xl text-amber">Dessert spotlight</p>
          <h2 className="mt-2 text-4xl sm:text-5xl">The deep-fried battered Mars Bar</h2>
          <p className="mt-4 max-w-md text-cream/80">Battered, fried, broken open and oozing caramel, served with ice cream. A chippy legend.</p>
          <p className="mt-4 font-display text-2xl text-amber">About £5.95</p>
        </Reveal>
        <SceneMount load={loadDessert} progress={progress} fallback={images.mars} alt="Battered Mars Bar breaking open with melting caramel and ice cream" className="order-1 aspect-[4/3] w-full lg:order-2" />
      </div>
    </section>
  );
}

function ArchSection() {
  return (
    <section className="relative bg-navy-deep text-cream">
      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="text-center">
          <p className="font-script text-2xl text-amber">Under the arches</p>
          <h2 className="mt-2 text-4xl sm:text-5xl">Find the neon under the railway bridge</h2>
        </div>
        <div className="relative mt-10">
          <SceneMount load={loadArch} fallback={images.arch} alt="The shop front under a brick and steel railway arch at dusk, warm window light" className="aspect-[4/3] w-full sm:aspect-[16/9]" />
          <p className="text-neon pointer-events-none absolute inset-x-0 bottom-[18%] text-center font-script text-4xl sm:text-6xl" aria-hidden="true">Fishcotheque</p>
        </div>
        <p className="mt-4 text-center text-sm text-cream/60">{site.address.line1}, {site.address.line2}. {site.address.note}.</p>
      </div>
    </section>
  );
}

function Ratings() {
  const { google, tripadvisor } = site.ratings;
  return (
    <section className="bg-cream">
      <div className="mx-auto grid max-w-5xl gap-6 px-4 py-20 sm:grid-cols-2">
        <div className="rounded-3xl border-2 border-navy bg-card p-8 text-center shadow-[var(--shadow-retro)]">
          <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Google</p>
          <p className="mt-2 font-display text-6xl">{google.score}<span className="text-2xl text-muted-foreground">/{google.outOf}</span></p>
          <div className="mt-2 flex justify-center gap-1 text-amber" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-5 w-5 fill-current" />)}</div>
          <p className="mt-2 text-muted-foreground">from {google.count} reviews</p>
          <a href={google.url} target="_blank" rel="noreferrer" className="btn-retro mt-6 bg-navy text-cream">Read reviews</a>
        </div>
        <div className="rounded-3xl border-2 border-navy bg-card p-8 text-center shadow-[var(--shadow-retro)]">
          <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">TripAdvisor</p>
          <p className="mt-2 font-display text-6xl">{tripadvisor.count}</p>
          <p className="mt-2 text-muted-foreground">reviews</p>
          <a href={tripadvisor.url} target="_blank" rel="noreferrer" className="btn-retro mt-6 bg-navy text-cream">Read reviews</a>
        </div>
      </div>
    </section>
  );
}

function HoursMap() {
  return (
    <section className="bg-cream pb-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 lg:grid-cols-[1fr_1.4fr]">
        <div className="chalkboard rounded-2xl p-7 text-cream">
          <h2 className="text-3xl text-amber">Opening hours</h2>
          <div className="mt-3"><OpenBadge /></div>
          <div className="mt-5 [&_tr]:border-cream/15 [&_.text-red]:text-amber"><HoursTable /></div>
          <p className="mt-5 text-sm text-cream/75">{site.address.line1}, {site.address.line2}</p>
        </div>
        <MapEmbed className="h-80 lg:h-full" />
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="bg-red text-cream">
      <div className="pattern-maritime">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center">
          <h2 className="text-4xl sm:text-5xl">Hungry? The fryer's on.</h2>
          <p className="mx-auto mt-4 max-w-xl text-cream/85">{site.dietaryNotice}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={`tel:${site.phones[0]?.tel}`} className="btn-retro bg-navy text-cream"><Phone className="h-4 w-4" /> Call {site.phones[0]?.label}</a>
            <OrderButtons className="justify-center" />
          </div>
        </div>
      </div>
    </section>
  );
}
