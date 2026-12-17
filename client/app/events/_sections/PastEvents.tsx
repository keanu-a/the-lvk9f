import { EventCard } from "@/components/EventCard";
import { groupByMonth, monthLabel } from "@/lib/event-dates";
import type { SiteEvent } from "@/lib/events";

export const PAST_EVENTS_ID = "past-events";

/** Events from the last 12 months, newest first, in a closed disclosure so
    they don't crowd the schedule. The calendar's past days open it. */
export function PastEvents({ events }: { events: SiteEvent[] }) {
  if (events.length === 0) return null;

  return (
    <section
      aria-labelledby="past-title"
      className="border-t-2 border-ink/10 pt-12"
    >
      <h2 id="past-title" className="text-h2">
        Past events
      </h2>
      <p className="mt-2">Events from the last 12 months.</p>

      <details id={PAST_EVENTS_ID} className="group/past mt-4">
        <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-2 rounded-full border-2 border-ink px-5 font-semibold transition-fade hover:bg-ink hover:text-cream">
          <span>
            <span className="group-open/past:hidden">Show</span>
            <span className="hidden group-open/past:inline">Hide</span>{" "}
            {events.length} past {events.length === 1 ? "event" : "events"}
          </span>
          <svg
            aria-hidden="true"
            viewBox="0 0 12 12"
            className="size-3 transition-transform duration-200 group-open/past:rotate-180"
          >
            <path
              d="M2 4l4 4 4-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
        </summary>

        <div className="mt-8 flex flex-col gap-10">
          {groupByMonth(events).map(({ month, events: inMonth }) => (
            <section key={month} aria-labelledby={`past-${month}`}>
              <h3 id={`past-${month}`} className="text-h3">
                {monthLabel(month)}
              </h3>
              <ul className="mt-4 flex flex-col gap-4">
                {inMonth.map((event) => (
                  <li key={event.id}>
                    <EventCard event={event} variant="past" headingLevel="h4" />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </details>
    </section>
  );
}
