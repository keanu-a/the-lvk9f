import eventsJson from "@/content/events.json";

// TODO(content): content/events.json holds placeholder events only. Replace
// them with real events before launch (see docs/CONTENT-TODO.md).

export type EventType = "foundation" | "local";

/** One event, as stored in content/events.json (docs/BRIEF.md › Content model).
    Dates are calendar dates in Las Vegas, "YYYY-MM-DD"; times are 24-hour
    Las Vegas times, "HH:MM", and apply to every day of a multi-day event. */
export type SiteEvent = {
  id: string;
  title: string;
  hostClub: string;
  type: EventType;
  sport: string;
  startDate: string;
  endDate: string;
  startTime?: string;
  endTime?: string;
  city: string;
  venue?: string;
  /** Street address, for the Directions link. */
  address?: string;
  /** Host's page for the event (info or sign-up). https only. */
  url?: string;
  description?: string;
  /** Poster or photo under public/images/events/, e.g. "/images/events/rally.jpg". */
  image?: string;
  /** Required with `image`. For a poster: "Poster for <event>, <dates>". */
  imageAlt?: string;
};

const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

/** Validates one raw entry so a typo in events.json fails the build
    instead of rendering a broken card. */
function parseEvent(raw: unknown, index: number): SiteEvent {
  const where = `events.json entry ${index + 1}`;
  if (typeof raw !== "object" || raw === null) {
    throw new Error(`${where}: must be an object`);
  }
  const entry: Record<string, unknown> = { ...raw };

  const required = (key: string): string => {
    const value = entry[key];
    if (typeof value !== "string" || value.trim() === "") {
      throw new Error(`${where}: "${key}" is required`);
    }
    return value;
  };
  const optional = (key: string): string | undefined => {
    const value = entry[key];
    if (value === undefined) return undefined;
    if (typeof value !== "string" || value.trim() === "") {
      throw new Error(`${where}: "${key}" must be text (or left out)`);
    }
    return value;
  };

  const id = required("id");
  const fail = (message: string): never => {
    throw new Error(`events.json "${id}": ${message}`);
  };

  if (!ID.test(id)) fail("id must be lowercase-words-with-dashes");

  const type = required("type");
  if (type !== "foundation" && type !== "local") {
    fail(`type must be "foundation" or "local", not "${type}"`);
  }

  const startDate = required("startDate");
  const endDate = required("endDate");
  if (!DATE.test(startDate) || !DATE.test(endDate)) {
    fail("dates must be YYYY-MM-DD");
  }
  if (endDate < startDate) fail("endDate is before startDate");

  const startTime = optional("startTime");
  const endTime = optional("endTime");
  if (startTime !== undefined && !TIME.test(startTime)) {
    fail('startTime must be 24-hour "HH:MM", e.g. "08:00"');
  }
  if (endTime !== undefined) {
    if (!TIME.test(endTime))
      fail('endTime must be 24-hour "HH:MM", e.g. "16:30"');
    if (startTime === undefined) fail("endTime needs a startTime");
    if (startTime !== undefined && endTime <= startTime) {
      fail("endTime must be after startTime");
    }
  }

  // No outbound links to non-HTTPS sites (browsers flag them "Not secure").
  const url = optional("url");
  if (url !== undefined && !url.startsWith("https://")) {
    fail('url must start with "https://"');
  }

  const image = optional("image");
  const imageAlt = optional("imageAlt");
  if (image !== undefined) {
    if (!image.startsWith("/images/events/")) {
      fail(
        'image must be a file in public/images/events/, e.g. "/images/events/poster.jpg"',
      );
    }
    if (imageAlt === undefined) fail("image needs imageAlt");
  }

  return {
    id,
    title: required("title"),
    hostClub: required("hostClub"),
    type: type === "foundation" ? "foundation" : "local",
    sport: required("sport"),
    startDate,
    endDate,
    startTime,
    endTime,
    city: required("city"),
    venue: optional("venue"),
    address: optional("address"),
    url,
    description: optional("description"),
    image,
    imageAlt,
  };
}

function parseEvents(list: readonly unknown[]): SiteEvent[] {
  const parsed = list.map(parseEvent);
  const seen = new Set<string>();
  for (const event of parsed) {
    if (seen.has(event.id)) {
      throw new Error(`events.json: id "${event.id}" is used twice`);
    }
    seen.add(event.id);
  }
  // Soonest first; same day → earlier start time, untimed first.
  return parsed.sort(
    (a, b) =>
      a.startDate.localeCompare(b.startDate) ||
      (a.startTime ?? "").localeCompare(b.startTime ?? "") ||
      a.title.localeCompare(b.title),
  );
}

/** Every event, soonest first. */
export const events: SiteEvent[] = parseEvents(eventsJson);

/** Las Vegas date of the build, stamped by next.config.ts. Used to drop
    past events from the static HTML with no runtime cost; the browser
    re-checks against the viewer's current date. */
export function buildDate(): string {
  const stamp = process.env.BUILD_DATE;
  if (!stamp) throw new Error("BUILD_DATE is not set (see next.config.ts)");
  return stamp;
}
