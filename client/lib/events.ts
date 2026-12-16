import eventsJson from "@/content/events.json";

// TODO(content): content/events.json holds placeholder events only. Replace
// them with real events before launch (see docs/CONTENT-TODO.md).

export type EventType = "foundation" | "local";

/** One event, as stored in content/events.json (docs/BRIEF.md › Content model).
    Dates are calendar dates in Las Vegas, "YYYY-MM-DD". */
export type SiteEvent = {
  id: string;
  title: string;
  hostClub: string;
  type: EventType;
  sport: string;
  startDate: string;
  endDate: string;
  city: string;
  venue?: string;
  url: string;
  description?: string;
};

const DATE = /^\d{4}-\d{2}-\d{2}$/;

function isEventType(value: string): value is EventType {
  return value === "foundation" || value === "local";
}

/** Validates one raw entry so a typo in events.json fails the build
    instead of rendering a broken card. */
function parseEvent(raw: (typeof eventsJson)[number]): SiteEvent {
  if (!isEventType(raw.type)) {
    throw new Error(`events.json "${raw.id}": unknown type "${raw.type}"`);
  }
  if (!DATE.test(raw.startDate) || !DATE.test(raw.endDate)) {
    throw new Error(`events.json "${raw.id}": dates must be YYYY-MM-DD`);
  }
  if (raw.endDate < raw.startDate) {
    throw new Error(`events.json "${raw.id}": endDate is before startDate`);
  }
  return { ...raw, type: raw.type };
}

/** Every event, soonest first. */
export const events: SiteEvent[] = eventsJson
  .map(parseEvent)
  .sort((a, b) => a.startDate.localeCompare(b.startDate));

/** Las Vegas date of the build, stamped by next.config.ts. Used to drop
    past events from the static HTML with no runtime cost; the browser
    re-checks against the viewer's current date. */
export function buildDate(): string {
  const stamp = process.env.BUILD_DATE;
  if (!stamp) throw new Error("BUILD_DATE is not set (see next.config.ts)");
  return stamp;
}
