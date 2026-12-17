import type { Metadata } from "next";

import { lasVegasOffset } from "@/lib/event-calendar";
import { pastCutoff, upcomingEvents } from "@/lib/event-dates";
import { buildDate, events, type SiteEvent } from "@/lib/events";
import { siteUrl } from "@/lib/site-url";

import { DonateBand } from "./_sections/DonateBand";
import { EventsBrowser } from "./_sections/EventsBrowser";
import { EVENTS_INTRO, EventsHeader } from "./_sections/EventsHeader";

// TODO: Open Graph image (app/events/opengraph-image) — separate task.
export const metadata: Metadata = {
  title: "Events",
  description: EVENTS_INTRO,
};

/** "2027-01-16" + "07:30" → "2027-01-16T07:30:00-08:00"; date alone if untimed. */
function isoDateTime(date: string, time: string | undefined): string {
  return time ? `${date}T${time}:00${lasVegasOffset(date)}` : date;
}

/** schema.org Event, so search engines can list events from this page. */
function eventJsonLd(event: SiteEvent) {
  return {
    "@type": "Event",
    name: event.title,
    startDate: isoDateTime(event.startDate, event.startTime),
    endDate: isoDateTime(event.endDate, event.endTime ?? event.startTime),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: event.venue ?? event.city,
      address: event.address ?? {
        "@type": "PostalAddress",
        addressLocality: event.city,
        addressRegion: "NV",
        addressCountry: "US",
      },
    },
    organizer: { "@type": "Organization", name: event.hostClub },
    url: `${siteUrl}/events#${event.id}`,
    ...(event.description && { description: event.description }),
    ...(event.image && { image: `${siteUrl}${event.image}` }),
    ...(event.url && { sameAs: event.url }),
  };
}

export default function EventsPage() {
  const today = buildDate();
  // Upcoming plus the last 12 months; anything older never ships.
  const shipped = events.filter((event) => event.endDate >= pastCutoff(today));
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": upcomingEvents(events, today).map(eventJsonLd),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <EventsHeader />
      <EventsBrowser events={shipped} buildDate={today} />
      <DonateBand />
    </>
  );
}
