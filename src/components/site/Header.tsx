import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu as MenuIcon, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "./Logo";
import { site } from "@/data/site";

export const navLinks = [
  { to: "/", label: "Home" }, { to: "/menu", label: "Menu" },
  { to: "/story", label: "Our Story" }, { to: "/gallery", label: "Gallery" },
  { to: "/visit", label: "Visit" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <Link to="/" aria-label="Fishcotheque home" onClick={() => setOpen(false)}><Logo /></Link>
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">{navLinks.map((link) => <Link key={link.to} to={link.to} className="border-b border-transparent py-1 text-sm font-medium text-foreground hover:text-primary" activeProps={{ className: "border-primary text-primary" }} activeOptions={{ exact: link.to === "/" }}>{link.label}</Link>)}</nav>
        <div className="flex items-center gap-3"><a href={`tel:${site.phones[0]?.tel}`} className="hidden items-center gap-2 text-sm font-semibold text-primary sm:inline-flex"><Phone className="h-4 w-4" />{site.phones[0]?.label}</a><Button variant="ghost" size="icon" className="lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((value) => !value)}>{open ? <X /> : <MenuIcon />}</Button></div>
      </div>
      {open && <nav id="mobile-menu" aria-label="Mobile" className="border-t border-border px-5 pb-5 lg:hidden">{navLinks.map((link) => <Link key={link.to} to={link.to} onClick={() => setOpen(false)} className="block border-b border-border py-3 text-lg" activeProps={{ className: "text-primary" }} activeOptions={{ exact: link.to === "/" }}>{link.label}</Link>)}</nav>}
    </header>
  );
}
