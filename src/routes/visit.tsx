import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { MapPin, Phone, Train, Check } from "lucide-react";
import { site } from "@/data/site";
import { PageHero } from "@/components/site/Section";
import { HoursTable, OpenBadge } from "@/components/site/HoursCard";
import { MapEmbed } from "@/components/site/MapEmbed";

export const Route = createFileRoute("/visit")({
  head: () => ({
    meta: [
      { title: "Visit · Fishcotheque" },
      { name: "description", content: "79A Waterloo Rd, London SE1 8UD. Opening hours, phone numbers, transport and facilities." },
      { property: "og:title", content: "Visit Fishcotheque at Waterloo" },
      { property: "og:description", content: "Across from Waterloo Station, under the railway bridge." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: VisitPage,
});

function VisitPage() {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => { e.preventDefault(); setSent(true); };
  const field = "mt-1 w-full rounded-xl border-2 border-navy bg-card px-3 py-2.5 outline-hidden focus-visible:ring-3 focus-visible:ring-ring";
  return (
    <>
      <PageHero eyebrow="Come on down" title="Visit us">
        <p>{site.address.note}.</p>
      </PageHero>
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 lg:grid-cols-2">
        <div className="space-y-6">
          <section className="rounded-3xl border-2 border-navy bg-card p-6 shadow-[var(--shadow-retro)]">
            <h2 className="flex items-center gap-2 text-2xl"><MapPin className="h-6 w-6 text-red" aria-hidden="true" /> Address</h2>
            <address className="mt-3 not-italic">{site.address.line1}<br />{site.address.line2}</address>
            <h2 className="mt-6 flex items-center gap-2 text-2xl"><Phone className="h-6 w-6 text-red" aria-hidden="true" /> Call us</h2>
            <div className="mt-3 flex flex-wrap gap-3">
              {site.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="btn-retro bg-red py-2 text-sm text-cream">{p.label}</a>)}
            </div>
          </section>
          <section className="chalkboard rounded-2xl p-6 text-cream">
            <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-2xl text-amber">Hours</h2><OpenBadge /></div>
            <div className="mt-4 [&_tr]:border-cream/15 [&_.text-red]:text-amber"><HoursTable /></div>
            <p className="mt-3 text-xs text-cream/60">Times shown in London time.</p>
          </section>
          <section className="rounded-3xl border-2 border-navy bg-card p-6">
            <h2 className="flex items-center gap-2 text-2xl"><Train className="h-6 w-6 text-red" aria-hidden="true" /> Getting here</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">{site.transport.map((t) => <li key={t}>{t}</li>)}</ul>
            <h2 className="mt-6 text-2xl">Facilities</h2>
            <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">{site.facilities.map((f) => <li key={f} className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-red" aria-hidden="true" />{f}</li>)}</ul>
          </section>
        </div>
        <div className="space-y-6">
          <MapEmbed className="h-96" />
          <section className="rounded-3xl border-2 border-navy bg-card p-6 shadow-[var(--shadow-retro)]">
            <h2 className="text-2xl">Book a table</h2>
            <p className="mt-1 text-sm text-muted-foreground">Demo form: nothing is sent or stored. To book for real, please call.</p>
            {sent ? (
              <div role="status" className="mt-5 rounded-2xl bg-amber p-5 font-bold text-navy">Demo only, nothing was sent.</div>
            ) : (
              <form onSubmit={submit} className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-semibold sm:col-span-2">Name<input required className={field} autoComplete="off" /></label>
                <label className="text-sm font-semibold">Date<input required type="date" className={field} /></label>
                <label className="text-sm font-semibold">Time<input required type="time" min="12:00" max="22:30" className={field} /></label>
                <label className="text-sm font-semibold">Guests<input required type="number" min={1} max={30} defaultValue={2} className={field} /></label>
                <label className="text-sm font-semibold">Notes or allergies<input className={field} /></label>
                <button type="submit" className="btn-retro bg-red text-cream sm:col-span-2">Request booking (demo)</button>
              </form>
            )}
          </section>
        </div>
      </div>
    </>
  );
}
