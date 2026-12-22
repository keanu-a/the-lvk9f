import Image from "next/image";

import { googleCalendarUrl } from "@/lib/event-calendar";
import {
  dateParts,
  formatEventDates,
  formatEventTimes,
} from "@/lib/event-dates";
import type { SiteEvent } from "@/lib/events";
import { siteUrl } from "@/lib/site-url";
import googleCalendarIcon from "@/public/images/brand/google-calendar.svg";

import { SportTag } from "./SportTag";
import { TextLink } from "./TextLink";

type EventCardProps = {
  event: SiteEvent;
  /** Heading level for the event name; the default suits a page section's h2. */
  headingLevel?: "h3" | "h4";
  /**
   * - `summary` (home page): the essentials and a link to the event on /events.
   * - `full` (events page): everything, with Directions, More info and Add to
   *   calendar. The card is a link target (`#<id>`) for the calendar.
   * - `past` (events page archive): `full` without Directions and Add to
   *   calendar, which are no use once an event is over.
   */
  variant?: "summary" | "full" | "past";
};

const mapsUrl = (address: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

/** Date block left (month above a big day number), then name, host club,
    time and place, sport tag and actions (DESIGN.md › Components). */
export function EventCard({
  event,
  headingLevel = "h3",
  variant = "summary",
}: EventCardProps) {
  const Heading = headingLevel;
  const start = dateParts(event.startDate);
  const times = formatEventTimes(event);
  const isFull = variant !== "summary";
  const isPast = variant === "past";
  const place = event.venue ? `${event.venue}, ${event.city}` : event.city;

  return (
    <article
      id={isFull ? event.id : undefined}
      className="flex h-full scroll-mt-32 gap-5 rounded-card bg-white p-5 target:outline-2 target:outline-offset-4 target:outline-brand lg:p-6"
    >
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

      <div className="flex min-w-0 flex-1 flex-col gap-5 sm:flex-row">
        <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
          <Heading className="text-h3">{event.title}</Heading>

          <p className="text-small">
            <time dateTime={event.startDate} className="tabular-nums">
              {formatEventDates(event)}
            </time>
            {times && (
              <>
                <br />
                <span className="tabular-nums">{times}</span>
              </>
            )}
            <br />
            {event.hostClub}
            <br />
            {place}
          </p>

          <div className="flex flex-wrap gap-2">
            {isFull && event.type === "foundation" && (
              <span className="inline-flex items-center rounded-full bg-ink px-3 py-0.5 text-small font-semibold text-cream">
                Foundation event
              </span>
            )}
            <SportTag sport={event.sport} />
          </div>

          {isFull && event.description && (
            <p className="max-w-prose">{event.description}</p>
          )}

          {variant === "summary" ? (
            <div className="mt-auto">
              <TextLink href={`/events#${event.id}`}>
                Details<span className="sr-only"> about {event.title}</span>
              </TextLink>
            </div>
          ) : (
            <EventActions event={event} isPast={isPast} />
          )}
        </div>

        {isFull && event.image && event.imageAlt && (
          <EventImage src={event.image} alt={event.imageAlt} />
        )}
      </div>
    </article>
  );
}

function EventActions({
  event,
  isPast,
}: {
  event: SiteEvent;
  isPast: boolean;
}) {
  // A past event's only action is the host's page, when there is one.
  if (isPast && !event.url) return null;

  return (
    <div className="mt-auto flex flex-wrap items-start gap-x-6">
      {event.url && (
        <TextLink href={event.url}>
          More info
          <ExternalIcon />
          <span className="sr-only">
            {" "}
            about {event.title}, on the host&rsquo;s website
          </span>
        </TextLink>
      )}

      {!isPast && event.address && (
        <TextLink href={mapsUrl(event.address)}>
          Directions
          <span className="sr-only"> to {event.title}, in Google Maps</span>
        </TextLink>
      )}

      {!isPast && (
        // Native disclosure: no JavaScript, keyboard and screen-reader ready.
        <details className="group/cal">
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1.5 font-semibold text-brand transition-fade hover:text-ink">
            Add to calendar
            <span className="sr-only"> for {event.title}</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 12 12"
              className="size-3 transition-transform duration-200 group-open/cal:rotate-180"
            >
              <path
                d="M2 4l4 4 4-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
          </summary>
          <ul className="pb-1">
            <li>
              <TextLink
                href={googleCalendarUrl(event, `${siteUrl}/events#${event.id}`)}
                icon={
                  // Decorative: the link text already says Google Calendar.
                  <Image
                    src={googleCalendarIcon}
                    alt=""
                    width={20}
                    height={20}
                    className="size-5"
                  />
                }
              >
                Google Calendar
              </TextLink>
            </li>
            <li>
              <TextLink href={`/events/${event.id}/event.ics`} download>
                Apple, Outlook and others (.ics)
              </TextLink>
            </li>
          </ul>
        </details>
      )}
    </div>
  );
}

/** Poster or photo thumbnail that opens the full-size image. */
function EventImage({ src, alt }: { src: string; alt: string }) {
  return (
    <a
      href={src}
      className="relative block aspect-3/4 w-24 shrink-0 self-start overflow-hidden rounded-card bg-cream sm:w-28"
    >
      <Image src={src} alt={alt} fill sizes="112px" className="object-cover" />
      <span className="sr-only"> (opens full size)</span>
    </a>
  );
}

/** "Leaves this site" marker for outbound links. */
function ExternalIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      className="ml-1 inline size-3 align-baseline"
    >
      <path
        d="M4 2h6v6M10 2L3 9"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
      />
    </svg>
  );
}
