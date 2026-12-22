"use client";

import { useEffect, useSyncExternalStore } from "react";

import { Container } from "@/components/Container";
import {
  lasVegasToday,
  recentPastEvents,
  upcomingEvents,
} from "@/lib/event-dates";
import type { SiteEvent } from "@/lib/events";

import { EventAgenda } from "./EventAgenda";
import { EventFilter, type HostFilter } from "./EventFilter";
import { EventTabs, PANEL_ID, tabId, type EventView } from "./EventTabs";
import { MonthCalendar } from "./MonthCalendar";
import { PastEvents } from "./PastEvents";

type EventsBrowserProps = {
  /** Upcoming and recent past events at build time, soonest first. */
  events: SiteEvent[];
  /** Las Vegas date of the build: today until the browser says otherwise. */
  buildDate: string;
};

// The filter and open tab live in the URL (?host=foundation | club,
// ?view=past) so a view can be shared. Read with useSyncExternalStore: the
// prerendered HTML shows all upcoming events, and the browser switches to the
// URL's view right after hydration. (useSearchParams would push the whole
// list out of the static HTML.)
const URL_EVENT = "events-url-change";

function subscribeToUrl(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(URL_EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(URL_EVENT, onChange);
  };
}

function replaceUrl(url: URL) {
  window.history.replaceState(window.history.state, "", url);
  window.dispatchEvent(new Event(URL_EVENT));
}

function readFilter(): HostFilter {
  const host = new URLSearchParams(window.location.search).get("host");
  return host === "foundation" || host === "club" ? host : "all";
}

function writeFilter(filter: HostFilter) {
  const url = new URL(window.location.href);
  if (filter === "all") url.searchParams.delete("host");
  else url.searchParams.set("host", filter);
  replaceUrl(url);
}

function readView(): EventView {
  const view = new URLSearchParams(window.location.search).get("view");
  return view === "past" ? "past" : "upcoming";
}

function writeView(view: EventView, { keepHash = false } = {}) {
  const url = new URL(window.location.href);
  if (view === "past") url.searchParams.set("view", "past");
  else url.searchParams.delete("view");
  // A leftover #event from the other tab would reopen that tab on reload.
  if (!keepHash) url.hash = "";
  replaceUrl(url);
}

// The date doesn't change while the page is open in any way worth
// re-rendering for, so there's nothing to subscribe to.
const subscribeToNothing = () => () => {};

const matches = (filter: HostFilter) => (event: SiteEvent) =>
  filter === "all" ||
  (filter === "foundation"
    ? event.type === "foundation"
    : event.type === "local");

/** Opens the tab that holds the element with this id. Both lists stay in
    the page (one hidden), so the id can be looked up in either. */
function openTabFor(id: string) {
  const panel = document.getElementById(id)?.closest('[role="tabpanel"]');
  if (!panel) return;
  const view = panel.id === PANEL_ID.past ? "past" : "upcoming";
  if (view !== readView()) writeView(view, { keepHash: true });
}

/** A link to an event (/events#id) can land on the hidden tab, where the
    browser has nothing to scroll to: open the tab, then scroll. */
function revealFromHash() {
  const id = decodeURIComponent(window.location.hash.slice(1));
  const target = id ? document.getElementById(id) : null;
  if (!target?.closest('[role="tabpanel"][hidden]')) return;
  openTabFor(id);
  // Next frame: the tab has rendered by then.
  requestAnimationFrame(() => target.scrollIntoView());
}

/** Filter, calendar and the Upcoming / Past tabs. Re-checks dates in the browser, so events
    that ended since the last deploy move to Past without a rebuild. */
export function EventsBrowser({ events, buildDate }: EventsBrowserProps) {
  const filter = useSyncExternalStore(
    subscribeToUrl,
    readFilter,
    () => "all" as const,
  );
  const view = useSyncExternalStore(
    subscribeToUrl,
    readView,
    () => "upcoming" as const,
  );
  const today =
    useSyncExternalStore(
      subscribeToNothing,
      () => lasVegasToday(),
      () => null,
    ) ?? buildDate;

  const upcoming = upcomingEvents(events, today);
  const past = recentPastEvents(events, today);
  const inView = view === "past" ? past : upcoming;
  const counts: Record<HostFilter, number> = {
    all: inView.length,
    foundation: inView.filter(matches("foundation")).length,
    club: inView.filter(matches("club")).length,
  };

  const shownUpcoming = upcoming.filter(matches(filter));
  const shownPast = past.filter(matches(filter));

  useEffect(() => {
    revealFromHash();
    window.addEventListener("hashchange", revealFromHash);
    return () => window.removeEventListener("hashchange", revealFromHash);
  }, []);

  return (
    <section
      aria-label="Event schedule"
      className="pt-8 pb-16 lg:pt-12 lg:pb-24"
    >
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-x-8">
        <div className="flex flex-col gap-6 lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
          <EventFilter
            value={filter}
            view={view}
            counts={counts}
            onChange={writeFilter}
          />
          <MonthCalendar
            events={[...shownPast, ...shownUpcoming]}
            today={today}
            onPickEvent={openTabFor}
          />
        </div>

        <div className="flex flex-col gap-8 lg:col-span-7">
          <EventTabs value={view} onChange={writeView} />
          {/* scroll-mt-56: a link to a panel keeps the tabs in view, clear
              of the sticky header. */}
          <div
            role="tabpanel"
            id={PANEL_ID.upcoming}
            aria-labelledby={tabId("upcoming")}
            tabIndex={0}
            hidden={view !== "upcoming"}
            className="scroll-mt-56"
          >
            <EventAgenda
              events={shownUpcoming}
              filter={filter}
              onShowAll={() => writeFilter("all")}
            />
          </div>
          <div
            role="tabpanel"
            id={PANEL_ID.past}
            aria-labelledby={tabId("past")}
            tabIndex={0}
            hidden={view !== "past"}
            className="scroll-mt-56"
          >
            <PastEvents
              events={shownPast}
              filter={filter}
              onShowAll={() => writeFilter("all")}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
