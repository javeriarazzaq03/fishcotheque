import { Link } from "@tanstack/react-router";
import { Facebook, Instagram } from "lucide-react";
import { site } from "@/data/site";
import { Logo } from "./Logo";
import { navLinks } from "./Header";
import { ArchDivider } from "./ArchDivider";

export function Footer() {
  return (
    <footer className="bg-navy pb-28 text-cream lg:pb-10">
      <ArchDivider fill="var(--navy)" flip />
      <div className="pattern-maritime">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-4 text-sm text-cream/75">{site.tagline}.</p>
            <div className="mt-5 flex gap-3">
              <a href={site.social.facebook} aria-label="Facebook (placeholder)" className="rounded-full border border-cream/30 p-2 hover:text-amber"><Facebook className="h-5 w-5" /></a>
              <a href={site.social.instagram} aria-label="Instagram (placeholder)" className="rounded-full border border-cream/30 p-2 hover:text-amber"><Instagram className="h-5 w-5" /></a>
            </div>
            <p className="mt-2 text-xs text-cream/50">Social links are placeholders.</p>
          </div>
          <div>
            <h2 className="text-lg text-amber">Contact</h2>
            <address className="mt-3 space-y-1 text-sm not-italic text-cream/85">
              <p>{site.address.line1}</p>
              <p>{site.address.line2}</p>
              <p className="text-cream/60">{site.address.note}</p>
              {site.phones.map((p) => (
                <p key={p.tel}><a className="underline-offset-4 hover:text-amber hover:underline" href={`tel:${p.tel}`}>{p.label}</a></p>
              ))}
            </address>
          </div>
          <div>
            <h2 className="text-lg text-amber">Hours</h2>
            <ul className="mt-3 space-y-1 text-sm text-cream/85">
              {site.hoursSummary.map((h) => <li key={h}>{h}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-lg text-amber">Quick links</h2>
            <ul className="mt-3 space-y-1 text-sm">
              {navLinks.map((l) => (
                <li key={l.to}><Link to={l.to} className="text-cream/85 hover:text-amber">{l.label}</Link></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-cream/10 px-4 py-5 text-center text-xs text-cream/60">
          <p className="font-semibold text-amber">{site.demoLabel}</p>
          <p className="mt-1">Restaurant photos supplied by the user; labelled sample images remain illustrative. Prices may change, please check in store.</p>
        </div>
      </div>
    </footer>
  );
}
