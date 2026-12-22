import { EventCard } from "@/components/EventCard";
import { groupByMonth, monthLabel } from "@/lib/event-dates";
import type { SiteEvent } from "@/lib/events";

import { NoEvents } from "./EventAgenda";
import type { HostFilter } from "./EventFilter";

type PastEventsProps = {
  /** Past events for the current filter, newest first. */
  events: SiteEvent[];
  filter: HostFilter;
  onShowAll: () => void;
};

const EMPTY: Record<HostFilter, string> = {
  all: "No events in the last 12 months.",
  foundation: "No Foundation events in the last 12 months.",
  club: "No club events in the last 12 months.",
};

/** Events from the last 12 months grouped under month headings, newest first. */
export function PastEvents({ events, filter, onShowAll }: PastEventsProps) {
  if (events.length === 0) {
    return (
      <NoEvents
        message={EMPTY[filter]}
        onShowAll={filter === "all" ? undefined : onShowAll}
      />
    );
  }

  return (
    <>
      <p>Events from the last 12 months.</p>
      <div className="mt-8 flex flex-col gap-12">
        {groupByMonth(events).map(({ month, events: inMonth }) => (
          <section key={month} aria-labelledby={`past-${month}`}>
            <h2 id={`past-${month}`} className="scroll-mt-32 text-h2">
              {monthLabel(month)}
            </h2>
            <ul className="mt-5 flex flex-col gap-5">
              {inMonth.map((event) => (
                <li key={event.id}>
                  <EventCard event={event} variant="past" />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
