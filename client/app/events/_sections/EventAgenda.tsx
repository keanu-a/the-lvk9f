import { EventCard } from "@/components/EventCard";
import { groupByMonth, monthLabel } from "@/lib/event-dates";
import type { SiteEvent } from "@/lib/events";

import type { HostFilter } from "./EventFilter";

type EventAgendaProps = {
  /** Upcoming events for the current filter, soonest first. */
  events: SiteEvent[];
  filter: HostFilter;
  onShowAll: () => void;
};

const EMPTY: Record<HostFilter, string> = {
  all: "No upcoming events are posted right now. Check back soon.",
  foundation: "No Foundation events are posted right now.",
  club: "No club events are posted right now.",
};

/** Empty list message. Pass `onShowAll` when a filter may be hiding events. */
export function NoEvents({
  message,
  onShowAll,
}: {
  message: string;
  onShowAll?: () => void;
}) {
  return (
    <div className="flex flex-col items-start gap-1 rounded-card bg-white p-6">
      <p>{message}</p>
      {onShowAll && (
        <button
          type="button"
          onClick={onShowAll}
          className="group inline-flex min-h-11 items-center font-semibold text-brand"
        >
          <span className="link-sweep group-hover:animate-link-sweep group-focus-visible:animate-link-sweep">
            See all events
          </span>
        </button>
      )}
    </div>
  );
}

/** Upcoming events grouped under month headings, soonest first. */
export function EventAgenda({ events, filter, onShowAll }: EventAgendaProps) {
  if (events.length === 0) {
    return (
      <NoEvents
        message={EMPTY[filter]}
        onShowAll={filter === "all" ? undefined : onShowAll}
      />
    );
  }

  return (
    <div className="flex flex-col gap-12">
      {groupByMonth(events).map(({ month, events: inMonth }) => (
        <section key={month} aria-labelledby={`month-${month}`}>
          <h2 id={`month-${month}`} className="scroll-mt-32 text-h2">
            {monthLabel(month)}
          </h2>
          <ul className="mt-5 flex flex-col gap-5">
            {inMonth.map((event) => (
              <li key={event.id}>
                <EventCard event={event} variant="full" />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
