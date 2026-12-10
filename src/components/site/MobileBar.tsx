import { Phone, ShoppingBag, MapPin } from "lucide-react";
import { site } from "@/data/site";

export function MobileBar() {
  const dir = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.address.mapQuery)}`;
  const item = "flex flex-1 flex-col items-center gap-1 py-2.5 text-xs font-bold active:translate-y-0.5";
  return (
    <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-50 flex border-t-4 border-amber bg-navy text-cream lg:hidden">
      <a href={`tel:${site.phones[0]?.tel}`} className={item}><Phone className="h-5 w-5 text-amber" />Call</a>
      <a href={site.ordering.uberEats} className={`${item} border-x border-cream/10`}><ShoppingBag className="h-5 w-5 text-amber" />Order</a>
      <a href={dir} target="_blank" rel="noreferrer" className={item}><MapPin className="h-5 w-5 text-amber" />Directions</a>
    </nav>
  );
}
