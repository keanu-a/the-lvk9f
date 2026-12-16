import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { TextLink } from "@/components/TextLink";
import { UpcomingEventList } from "@/components/UpcomingEventList";
import { upcomingEvents } from "@/lib/event-dates";
import { buildDate, events } from "@/lib/events";

const LIMIT = 3;

export function UpcomingEvents() {
  // Drop events that ended before the build; send a few spares so the
  // browser-side filter can refill the list between deploys.
  const candidates = upcomingEvents(events, buildDate()).slice(0, LIMIT + 3);

  return (
    <Section aria-labelledby="events-title">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <h2 id="events-title" className="text-h2">
            Upcoming events
          </h2>
          <TextLink href="/events">All events</TextLink>
        </div>
        <div className="mt-8">
          <UpcomingEventList events={candidates} limit={LIMIT} />
        </div>
      </Container>
    </Section>
  );
}
