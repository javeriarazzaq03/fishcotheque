import { createFileRoute } from "@tanstack/react-router";
import { Anchor, Music, Disc3, Users } from "lucide-react";
import { images, timeline } from "@/data/site";
import { PageHero } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/story")({
  head: () => ({
    meta: [
      { title: "Our Story · Fishcotheque" },
      { name: "description", content: "A retro chippy under the Waterloo railway bridge: nautical decor, disco and jazz, and famous visitors." },
      { property: "og:title", content: "Our Story · Fishcotheque" },
      { property: "og:description", content: "Nautical decor, disco and jazz, and The Jazz Butcher connection." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: StoryPage,
});

const vibes = [
  { icon: Anchor, title: "Nautical decor", text: "Portholes, rope and maritime keepsakes. Like supper on a 1970s ocean liner." },
  { icon: Disc3, title: "Disco on the stereo", text: "Classic disco keeps the room bouncing from lunch to late." },
  { icon: Music, title: "All that jazz", text: "A link to Pat Fish and his band The Jazz Butcher runs through the shop's story." },
  { icon: Users, title: "Famous faces", text: "Well-known visitors include comedian Lee Evans and politician John Prescott." },
];

function StoryPage() {
  return (
    <>
      <PageHero eyebrow="Our story" title="A chippy with rhythm">
        <p>Under the railway bridge on Waterloo Road, a little fish and chip shop has been frying, playing records and welcoming London for years.</p>
      </PageHero>
      <section className="mx-auto max-w-4xl px-4 py-16">
        <ol className="relative border-l-4 border-amber pl-8">
          {timeline.map((t) => (
            <li key={t.era} className="mb-12 last:mb-0">
              <Reveal>
                <span className="absolute -left-[14px] mt-1.5 h-6 w-6 rounded-full border-4 border-cream bg-red" aria-hidden="true" />
                <h2 className="text-2xl sm:text-3xl">{t.era}</h2>
                <p className="mt-2 text-muted-foreground">{t.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>
      <section className="bg-navy text-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 lg:grid-cols-2">
          <div className="relative">
            <img src={images.interior} alt="Retro nautical dining room" loading="lazy" className="rounded-3xl border-4 border-amber object-cover" />
            <span className="absolute left-4 top-4 rounded-full bg-navy/80 px-2 py-0.5 text-[10px] font-semibold uppercase">Sample image</span>
          </div>
          <div>
            <p className="font-script text-2xl text-amber">The atmosphere</p>
            <h2 className="mt-2 text-4xl">Retro, warm and a little bit loud</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {vibes.map((v) => (
                <div key={v.title} className="rounded-2xl border border-cream/15 bg-cream/5 p-5">
                  <v.icon className="h-7 w-7 text-amber" aria-hidden="true" />
                  <h3 className="mt-3 text-xl">{v.title}</h3>
                  <p className="mt-1 text-sm text-cream/75">{v.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
