import { dateParts, formatEventDates } from "@/lib/event-dates";
import type { SiteEvent } from "@/lib/events";

import { SportTag } from "./SportTag";
import { TextLink } from "./TextLink";

type EventCardProps = {
  event: SiteEvent;
  /** Heading level for the event name; the default suits a page section's h2. */
  headingLevel?: "h3" | "h4";
};

/** Date block left (month above a big day number), then name, host club,
    city, sport tag and a Details link (DESIGN.md › Components). */
export function EventCard({ event, headingLevel = "h3" }: EventCardProps) {
  const Heading = headingLevel;
  const start = dateParts(event.startDate);

  return (
    <article className="flex h-full gap-5 rounded-card bg-white p-5 lg:p-6">
      {/* Visual date; the full date is in the <time> below for screen readers. */}
      <div
        aria-hidden="true"
        className="flex w-14 shrink-0 flex-col items-center self-start rounded-card bg-cream py-2"
      >
        <span className="text-small font-semibold">{start.month}</span>
        <span className="text-h2 font-display font-extrabold tabular-nums">
          {start.day}
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
        <Heading className="text-h3">{event.title}</Heading>
        <p className="text-small">
          <time dateTime={event.startDate} className="tabular-nums">
            {formatEventDates(event)}
          </time>
          <br />
          {event.hostClub}
          <br />
          {event.venue ? `${event.venue}, ${event.city}` : event.city}
        </p>
        <SportTag sport={event.sport} />
        <div className="mt-auto">
          <TextLink href={event.url}>
            Details<span className="sr-only"> about {event.title}</span>
          </TextLink>
        </div>
      </div>
    </article>
  );
}
