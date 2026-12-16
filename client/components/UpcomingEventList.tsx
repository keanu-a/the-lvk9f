"use client";

import { useSyncExternalStore } from "react";

import { lasVegasToday, upcomingEvents } from "@/lib/event-dates";
import type { SiteEvent } from "@/lib/events";

import { EventCard } from "./EventCard";
import { TextLink } from "./TextLink";

type UpcomingEventListProps = {
  /** Events that hadn't ended at build time, soonest first. Pass a few more
      than `limit` so the list refills if some end before the next deploy. */
  events: SiteEvent[];
  limit: number;
};

// The date doesn't change while the page is open in any way worth
// re-rendering for, so there's nothing to subscribe to.
const subscribe = () => () => {};

/** Renders the next `limit` events. The static HTML uses the build-time list;
    in the browser it re-filters against today's date in Las Vegas, so ended
    events disappear without a server render or revalidation. */
export function UpcomingEventList({ events, limit }: UpcomingEventListProps) {
  const today = useSyncExternalStore(
    subscribe,
    () => lasVegasToday(),
    () => null, // Prerender: keep the build-time list.
  );
  const shown = (today ? upcomingEvents(events, today) : events).slice(
    0,
    limit,
  );

  if (shown.length === 0) {
    return (
      <p className="rounded-card bg-white p-6">
        No upcoming events are posted right now.{" "}
        <TextLink href="/events/past">See past events and recaps</TextLink>
      </p>
    );
  }

  return (
    <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {shown.map((event) => (
        <li key={event.id}>
          <EventCard event={event} />
        </li>
      ))}
    </ul>
  );
}
