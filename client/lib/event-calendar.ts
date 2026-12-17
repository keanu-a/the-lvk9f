import { addDays, formatEventTimes } from "./event-dates";
import type { SiteEvent } from "./events";

// "Add to calendar" helpers: a Google Calendar link (safe in the browser)
// and an .ics file body (built at build time by app/events/[id]/event.ics).
//
// A multi-day event with posted times runs those hours on each day, so it's
// written as one day's block repeated daily (RRULE), not one block that runs
// overnight. Without an end time it's added as an all-day event.

export const TIME_ZONE = "America/Los_Angeles";

const compactDate = (date: string) => date.replaceAll("-", "");
const compactTime = (time: string) => `${time.replace(":", "")}00`;

/** Number of calendar days the event covers (1 for a one-day event). */
function dayCount(event: SiteEvent): number {
  const ms =
    Date.parse(`${event.endDate}T00:00:00Z`) -
    Date.parse(`${event.startDate}T00:00:00Z`);
  return Math.round(ms / 86_400_000) + 1;
}

const isTimed = (
  event: SiteEvent,
): event is SiteEvent & { startTime: string; endTime: string } =>
  event.startTime !== undefined && event.endTime !== undefined;

export function eventLocation(event: SiteEvent): string {
  return [event.venue, event.address ?? event.city].filter(Boolean).join(", ");
}

function eventDetails(event: SiteEvent, pageUrl: string): string {
  const times = formatEventTimes(event);
  return [
    event.description,
    `Hosted by ${event.hostClub}.`,
    // All-day entries lose a start-only time; keep it in the notes.
    times && !isTimed(event) ? `${times}.` : undefined,
    event.url ?? pageUrl,
  ]
    .filter(Boolean)
    .join("\n\n");
}

/** Google Calendar "create event" link with everything filled in. */
export function googleCalendarUrl(event: SiteEvent, pageUrl: string): string {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    details: eventDetails(event, pageUrl),
    location: eventLocation(event),
  });

  if (isTimed(event)) {
    const day = compactDate(event.startDate);
    params.set(
      "dates",
      `${day}T${compactTime(event.startTime)}/${day}T${compactTime(event.endTime)}`,
    );
    params.set("ctz", TIME_ZONE);
    const days = dayCount(event);
    if (days > 1) params.set("recur", `RRULE:FREQ=DAILY;COUNT=${days}`);
  } else {
    // All-day: the end date is exclusive.
    params.set(
      "dates",
      `${compactDate(event.startDate)}/${compactDate(addDays(event.endDate, 1))}`,
    );
  }

  return `https://calendar.google.com/calendar/render?${params}`;
}

/** RFC 5545 text escaping. */
const escapeText = (text: string) =>
  text
    .replaceAll("\\", "\\\\")
    .replaceAll(";", "\\;")
    .replaceAll(",", "\\,")
    .replace(/\r?\n/g, "\\n");

/** Folds a content line at 75 bytes, as RFC 5545 requires. */
function fold(line: string): string {
  const encoder = new TextEncoder();
  const parts: string[] = [];
  let current = "";
  let bytes = 0;
  for (const char of line) {
    const size = encoder.encode(char).length;
    // Continuation lines start with a space, which counts toward the 75.
    const limit = parts.length === 0 ? 75 : 74;
    if (bytes + size > limit) {
      parts.push(current);
      current = "";
      bytes = 0;
    }
    current += char;
    bytes += size;
  }
  parts.push(current);
  return parts.join("\r\n ");
}

// US Pacific rules since 2007: DST from the 2nd Sunday of March to the
// 1st Sunday of November. Included so Outlook resolves TZID correctly.
const PACIFIC_VTIMEZONE = [
  "BEGIN:VTIMEZONE",
  `TZID:${TIME_ZONE}`,
  "BEGIN:DAYLIGHT",
  "TZOFFSETFROM:-0800",
  "TZOFFSETTO:-0700",
  "TZNAME:PDT",
  "DTSTART:20070311T020000",
  "RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=2SU",
  "END:DAYLIGHT",
  "BEGIN:STANDARD",
  "TZOFFSETFROM:-0700",
  "TZOFFSETTO:-0800",
  "TZNAME:PST",
  "DTSTART:20071104T020000",
  "RRULE:FREQ=YEARLY;BYMONTH=11;BYDAY=1SU",
  "END:STANDARD",
  "END:VTIMEZONE",
];

/** A one-event .ics file. `stamp` is the build date ("YYYY-MM-DD"). */
export function icsFile(
  event: SiteEvent,
  options: { pageUrl: string; uidDomain: string; stamp: string },
): string {
  const timing = isTimed(event)
    ? [
        `DTSTART;TZID=${TIME_ZONE}:${compactDate(event.startDate)}T${compactTime(event.startTime)}`,
        `DTEND;TZID=${TIME_ZONE}:${compactDate(event.startDate)}T${compactTime(event.endTime)}`,
        ...(dayCount(event) > 1
          ? [`RRULE:FREQ=DAILY;COUNT=${dayCount(event)}`]
          : []),
      ]
    : [
        `DTSTART;VALUE=DATE:${compactDate(event.startDate)}`,
        `DTEND;VALUE=DATE:${compactDate(addDays(event.endDate, 1))}`,
      ];

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Las Vegas K-9 Foundation//Events//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    ...(isTimed(event) ? PACIFIC_VTIMEZONE : []),
    "BEGIN:VEVENT",
    `UID:${event.id}@${options.uidDomain}`,
    `DTSTAMP:${compactDate(options.stamp)}T000000Z`,
    ...timing,
    `SUMMARY:${escapeText(event.title)}`,
    `LOCATION:${escapeText(eventLocation(event))}`,
    `DESCRIPTION:${escapeText(eventDetails(event, options.pageUrl))}`,
    `URL:${event.url ?? options.pageUrl}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  return lines.map(fold).join("\r\n") + "\r\n";
}

/** UTC offset in Las Vegas on a date, e.g. "-08:00" (PST) or "-07:00" (PDT).
    Read at 20:00 UTC (midday local), well clear of the 2 AM switch. */
export function lasVegasOffset(date: string): string {
  const name = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    timeZoneName: "longOffset",
  })
    .formatToParts(new Date(`${date}T20:00:00Z`))
    .find((part) => part.type === "timeZoneName")?.value;
  // "GMT-08:00" → "-08:00"
  return name?.replace("GMT", "") || "-08:00";
}
