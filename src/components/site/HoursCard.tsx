import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { openStatus, londonNow } from "@/lib/hours";

export function OpenBadge() {
  const [status, setStatus] = useState<{ open: boolean; text: string } | null>(null);
  useEffect(() => {
    const tick = () => setStatus(openStatus(new Date()));
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);
  if (!status) return <span className="inline-block h-8 w-40 animate-pulse rounded-full bg-muted" />;
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-bold ${status.open ? "bg-amber text-navy" : "bg-red text-cream"}`}>
      <span className={`h-2.5 w-2.5 rounded-full ${status.open ? "bg-navy" : "bg-cream"}`} aria-hidden="true" />
      {status.text}
    </span>
  );
}

export function HoursTable() {
  const [today, setToday] = useState<number | null>(null);
  useEffect(() => setToday(londonNow(new Date()).day), []);
  return (
    <table className="w-full text-left text-sm">
      <caption className="sr-only">Opening hours (London time)</caption>
      <tbody>
        {site.hours.map((h) => (
          <tr key={h.label} className={`border-b border-border/70 ${today === h.day ? "font-bold text-red" : ""}`}>
            <th scope="row" className="py-2 font-medium">{h.label}</th>
            <td className="py-2 text-right tabular-nums">{h.open} – {h.close}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
