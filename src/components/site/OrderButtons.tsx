import { site } from "@/data/site";
import { VinegarIcon } from "./Icons";

export function OrderButtons({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <a href={site.ordering.uberEats} className="btn-retro vinegar-shake bg-amber text-navy" title="Placeholder link: add the real Uber Eats URL in site.ts">
        <VinegarIcon /> Order on Uber Eats
      </a>
      <a href={site.ordering.deliveroo} className="btn-retro vinegar-shake bg-cream text-navy" title="Placeholder link: add the real Deliveroo URL in site.ts">
        <VinegarIcon /> Order on Deliveroo
      </a>
    </div>
  );
}
