import { Link } from "@tanstack/react-router";
import { site } from "@/data/site";
import { navLinks } from "./Header";

export function Footer() {
  return (
    <footer className="bg-background px-5 pb-32 pt-12 text-foreground sm:px-8 lg:pb-16">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-start justify-between gap-8"><div><p className="font-display text-2xl text-primary">{site.name}</p><p className="mt-3 text-sm text-muted-foreground">Fish & chips under the Waterloo railway bridge.</p></div><nav aria-label="Footer" className="flex flex-wrap gap-6 text-sm">{navLinks.map((link) => <Link key={link.to} to={link.to} className="hover:text-primary">{link.label}</Link>)}</nav></div>
        <div className="mt-10 flex flex-wrap justify-between gap-3 border-t border-border pt-5 text-xs text-muted-foreground"><p>{site.demoLabel}</p><p>Sample images. Prices may change; please check in store.</p></div>
      </div>
    </footer>
  );
}
