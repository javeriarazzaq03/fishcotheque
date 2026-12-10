import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu as MenuIcon, X, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { VinegarIcon } from "./Icons";
import { site } from "@/data/site";

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/story", label: "Our Story" },
  { to: "/gallery", label: "Gallery" },
  { to: "/visit", label: "Visit" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const phone = site.phones[0];
  return (
    <header className="sticky top-0 z-50 border-b-4 border-amber bg-navy/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" aria-label="Fishcotheque home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-full px-4 py-2 text-sm font-semibold text-cream/85 transition-colors hover:text-amber"
              activeProps={{ className: "text-amber" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={`tel:${phone?.tel}`} className="btn-retro vinegar-shake hidden bg-red text-sm text-cream sm:inline-flex">
            <VinegarIcon /> Call to Book / Order
          </a>
          <button
            type="button"
            className="rounded-full p-2 text-cream lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="border-t border-cream/10 bg-navy px-4 pb-5 lg:hidden">
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="block border-b border-cream/10 py-3 font-display text-lg text-cream" activeProps={{ className: "text-amber" }} activeOptions={{ exact: l.to === "/" }}>
              {l.label}
            </Link>
          ))}
          <a href={`tel:${phone?.tel}`} className="btn-retro mt-4 w-full bg-red text-cream">
            <Phone className="h-4 w-4" /> Call to Book / Order
          </a>
        </nav>
      )}
    </header>
  );
}
