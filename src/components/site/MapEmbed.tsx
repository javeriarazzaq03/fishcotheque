import { site } from "@/data/site";
export function MapEmbed({ className = "h-80" }: { className?: string }) {
  return (
    <iframe
      title="Map showing Fishcotheque on Waterloo Road"
      src={`https://www.google.com/maps?q=${encodeURIComponent(site.address.mapQuery)}&output=embed`}
      className={`w-full rounded-3xl border-4 border-navy ${className}`}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  );
}
