"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

import { Container } from "@/components/Container";
import {
  lasVegasToday,
  recentPastEvents,
  upcomingEvents,
} from "@/lib/event-dates";
import type { SiteEvent } from "@/lib/events";

import { EventAgenda } from "./EventAgenda";
import { EventFilter, type HostFilter } from "./EventFilter";
import { MonthCalendar } from "./MonthCalendar";
import { PAST_EVENTS_ID, PastEvents } from "./PastEvents";

type EventsBrowserProps = {
  /** Upcoming and recent past events at build time, soonest first. */
  events: SiteEvent[];
  /** Las Vegas date of the build: today until the browser says otherwise. */
  buildDate: string;
};

// The filter lives in the URL (?host=foundation | club) so a filtered view
// can be shared. Read with useSyncExternalStore: the prerendered HTML shows
// "All", and the browser switches to the URL's filter right after hydration.
// (useSearchParams would push the whole list out of the static HTML.)
const FILTER_EVENT = "events-filter-change";

function subscribeToFilter(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(FILTER_EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(FILTER_EVENT, onChange);
  };
}

function readFilter(): HostFilter {
  const host = new URLSearchParams(window.location.search).get("host");
  return host === "foundation" || host === "club" ? host : "all";
}

function writeFilter(filter: HostFilter) {
  const url = new URL(window.location.href);
  if (filter === "all") url.searchParams.delete("host");
  else url.searchParams.set("host", filter);
  window.history.replaceState(window.history.state, "", url);
  window.dispatchEvent(new Event(FILTER_EVENT));
}

// The date doesn't change while the page is open in any way worth
// re-rendering for, so there's nothing to subscribe to.
const subscribeToNothing = () => () => {};

const matches = (filter: HostFilter) => (event: SiteEvent) =>
  filter === "all" ||
  (filter === "foundation"
    ? event.type === "foundation"
    : event.type === "local");

/** If `id` is inside the closed past-events list, open it so the browser
    can scroll to it. */
function revealEvent(id: string) {
  const target = document.getElementById(id);
  const details = target?.closest("details");
  if (details && !details.open) details.open = true;
}

/** Filter, calendar and lists. Re-checks dates in the browser, so events
    that ended since the last deploy move to Past without a rebuild. */
export function EventsBrowser({ events, buildDate }: EventsBrowserProps) {
  const filter = useSyncExternalStore(
    subscribeToFilter,
    readFilter,
    () => "all" as const,
  );
  const today =
    useSyncExternalStore(
      subscribeToNothing,
      () => lasVegasToday(),
      () => null,
    ) ?? buildDate;

  const upcoming = upcomingEvents(events, today);
  const past = recentPastEvents(events, today);
  const counts: Record<HostFilter, number> = {
    all: upcoming.length,
    foundation: upcoming.filter(matches("foundation")).length,
    club: upcoming.filter(matches("club")).length,
  };

  const shownUpcoming = upcoming.filter(matches(filter));
  const shownPast = past.filter(matches(filter));

  // A shared link to a past event (/events#id) lands on a closed list:
  // open it, then scroll, on load and on later hash changes.
  const revealFromHash = useCallback(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id || id === PAST_EVENTS_ID) return;
    const target = document.getElementById(id);
    if (!target?.closest("details")) return;
    revealEvent(id);
    target.scrollIntoView();
  }, []);

  useEffect(() => {
    revealFromHash();
    window.addEventListener("hashchange", revealFromHash);
    return () => window.removeEventListener("hashchange", revealFromHash);
  }, [revealFromHash]);

  return (
    <section
      aria-label="Event schedule"
      className="pt-8 pb-16 lg:pt-12 lg:pb-24"
    >
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-x-8">
        <div className="flex flex-col gap-6 lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
          <EventFilter value={filter} counts={counts} onChange={writeFilter} />
          <MonthCalendar
            events={[...shownPast, ...shownUpcoming]}
            today={today}
            onPickEvent={revealEvent}
          />
        </div>

        <div className="flex flex-col gap-16 lg:col-span-7">
          <EventAgenda
            events={shownUpcoming}
            filter={filter}
            onShowAll={() => writeFilter("all")}
          />
          <PastEvents events={shownPast} />
        </div>
      </Container>
    </section>
  );
}
