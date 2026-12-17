import type { SiteEvent } from "./events";

// Pure date helpers, safe to import from Client Components (this module
// doesn't pull content/events.json into the browser bundle).
//
// Every date here is a Las Vegas calendar date as "YYYY-MM-DD" and every
// month is "YYYY-MM". Arithmetic runs on UTC midnights, which have no
// daylight-saving jumps, so a date never drifts to the day before or after
// whatever the viewer's time zone is.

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

/** How far back the calendar and the past-events list go. */
export const PAST_MONTHS = 12;

const toUtc = (date: string) => new Date(`${date}T00:00:00Z`);
const fromUtc = (d: Date) => d.toISOString().slice(0, 10);

function format(date: string, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    ...options,
  }).format(toUtc(date));
}

export function addDays(date: string, days: number): string {
  const d = toUtc(date);
  d.setUTCDate(d.getUTCDate() + days);
  return fromUtc(d);
}

/** "2027-01-16" → "2027-01". */
export const monthOf = (date: string) => date.slice(0, 7);

/** "2027-01" + 2 → "2027-03"; crosses years both ways. */
export function addMonths(month: string, count: number): string {
  const [year, m] = month.split("-").map(Number);
  const index = year * 12 + (m - 1) + count;
  const y = Math.floor(index / 12);
  return `${String(y).padStart(4, "0")}-${String((index % 12) + 1).padStart(2, "0")}`;
}

/** "2027-01" → "January 2027". */
export const monthLabel = (month: string) =>
  format(`${month}-01`, { month: "long", year: "numeric" });

/** Days in a month, Sunday-first weeks (US convention). Each week has 7
    slots; slots outside the month are null. 4–6 weeks depending on the month. */
export function monthGrid(month: string): (string | null)[][] {
  const first = toUtc(`${month}-01`);
  const lead = first.getUTCDay(); // 0 = Sunday
  // Day 0 of the next month is the last day of this one.
  const daysInMonth = new Date(
    Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0),
  ).getUTCDate();

  const slots: (string | null)[] = Array.from({ length: lead }, () => null);
  for (let day = 1; day <= daysInMonth; day++) {
    slots.push(`${month}-${String(day).padStart(2, "0")}`);
  }
  while (slots.length % 7 !== 0) slots.push(null);

  const weeks: (string | null)[][] = [];
  for (let i = 0; i < slots.length; i += 7) weeks.push(slots.slice(i, i + 7));
  return weeks;
}

/** Does the event run on this date (multi-day events count every day)? */
export const isOnDate = (event: SiteEvent, date: string) =>
  event.startDate <= date && date <= event.endDate;

/** Events that haven't ended on `today`, soonest first. */
export function upcomingEvents(list: SiteEvent[], today: string): SiteEvent[] {
  return list.filter((event) => event.endDate >= today);
}

/** First day of the past-events window: the 1st of the month 12 months
    back, so the list covers exactly the months the calendar can show. */
export function pastCutoff(today: string): string {
  return `${addMonths(monthOf(today), -PAST_MONTHS)}-01`;
}

/** Events that ended since `pastCutoff`, newest first. */
export function recentPastEvents(
  list: SiteEvent[],
  today: string,
): SiteEvent[] {
  const cutoff = pastCutoff(today);
  return list
    .filter((event) => event.endDate < today && event.endDate >= cutoff)
    .reverse();
}

/** Groups events by the month they start in, keeping the list's order. */
export function groupByMonth(
  list: SiteEvent[],
): { month: string; events: SiteEvent[] }[] {
  const groups: { month: string; events: SiteEvent[] }[] = [];
  for (const event of list) {
    const month = monthOf(event.startDate);
    const last = groups.at(-1);
    if (last?.month === month) last.events.push(event);
    else groups.push({ month, events: [event] });
  }
  return groups;
}

/** "2027-01-16" → parts for display. */
export function dateParts(date: string) {
  return {
    month: format(date, { month: "short" }),
    day: format(date, { day: "numeric" }),
    long: format(date, { weekday: "short", month: "short", day: "numeric" }),
    /** "Saturday, January 16, 2027": screen-reader labels. */
    full: format(date, {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    }),
  };
}

/** "Sat, Jan 16" or "Sat, Jan 16 – Sun, Jan 17". */
export function formatEventDates(event: SiteEvent): string {
  const start = dateParts(event.startDate).long;
  if (event.startDate === event.endDate) return start;
  return `${start} – ${dateParts(event.endDate).long}`;
}

/** "07:30" → "7:30 AM"; "12:00" → "12:00 PM". */
export function formatTime(time: string): string {
  const [h, m] = time.split(":").map(Number);
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

/** "7:30 AM – 5:00 PM", "Starts 8:00 AM", or null when no time is posted. */
export function formatEventTimes(event: SiteEvent): string | null {
  if (!event.startTime) return null;
  if (!event.endTime) return `Starts ${formatTime(event.startTime)}`;
  return `${formatTime(event.startTime)} – ${formatTime(event.endTime)}`;
}
