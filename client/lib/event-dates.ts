import type { SiteEvent } from "./events";

// Pure date helpers, safe to import from Client Components (this module
// doesn't pull content/events.json into the browser bundle).

const lasVegasDate = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Los_Angeles",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/** Calendar date in Las Vegas as "YYYY-MM-DD". Events are local, so
    "has it ended?" is judged on Las Vegas time for every viewer. */
export function lasVegasToday(now: Date = new Date()): string {
  return lasVegasDate.format(now);
}

/** Events that haven't ended on `today` ("YYYY-MM-DD"), soonest first. */
export function upcomingEvents(list: SiteEvent[], today: string): SiteEvent[] {
  return list.filter((event) => event.endDate >= today);
}

/** "2027-01-16" → parts for display, without time-zone drift. */
export function dateParts(date: string) {
  const d = new Date(`${date}T00:00:00Z`);
  const format = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-US", { timeZone: "UTC", ...options }).format(d);
  return {
    month: format({ month: "short" }),
    day: format({ day: "numeric" }),
    long: format({ weekday: "short", month: "short", day: "numeric" }),
  };
}

/** "Sat, Jan 16" or "Sat, Jan 16 – Sun, Jan 17". */
export function formatEventDates(event: SiteEvent): string {
  const start = dateParts(event.startDate).long;
  if (event.startDate === event.endDate) return start;
  return `${start} – ${dateParts(event.endDate).long}`;
}
