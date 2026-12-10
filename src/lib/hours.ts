import { site } from "@/data/site";

type Hours = { day: number; open: string; close: string };

/** Day of week (0=Sun) and minutes since midnight in London time. */
export function londonNow(date: Date): { day: number; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return { day: days.indexOf(get("weekday")), minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

const toMin = (t: string) => {
  const [h, m] = t.split(":");
  return Number(h ?? 0) * 60 + Number(m ?? 0);
};

export function openStatus(date: Date, hours: Hours[] = site.hours) {
  const { day, minutes } = londonNow(date);
  const today = hours.find((h) => h.day === day);
  if (today && minutes >= toMin(today.open) && minutes < toMin(today.close)) {
    return { open: true, text: `Open now · closes ${today.close}` };
  }
  if (today && minutes < toMin(today.open)) return { open: false, text: `Closed · opens ${today.open}` };
  const next = hours.find((h) => h.day === (day + 1) % 7);
  return { open: false, text: next ? `Closed · opens ${next.open} tomorrow` : "Closed" };
}
