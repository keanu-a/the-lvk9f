import Image from "next/image";

import { Container } from "@/components/Container";
import { Highlight } from "@/components/Highlight";
import { KeepK9 } from "@/components/OrgName";
import stewieJump from "@/public/images/dogs/stewie-jump.jpg";

// TODO(content): foundation to review the Events intro (drafted 2026-12-16).
export const EVENTS_INTRO =
  "Trials, shows and classes from the Las Vegas K-9 Foundation and local dog clubs.";

/** Headline and intro left, one action photo right (plain 12px crop: the
    signature shape is for Home, About and Donate). Text comes first on
    phones so the schedule starts sooner. */
export function EventsHeader() {
  return (
    <section aria-labelledby="events-title" className="pt-12 lg:pt-20">
      <Container className="grid items-center gap-8 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-7">
          <h1 id="events-title" className="text-h1">
            Local dog sport events,{" "}
            <Highlight animate>on one calendar</Highlight>.
          </h1>
          <p className="mt-5 max-w-prose text-body-lg">
            <KeepK9>{EVENTS_INTRO}</KeepK9>
          </p>
        </div>

        {/* TODO(content): caption for this photo (Stewie, event, year). */}
        <div className="relative aspect-video overflow-hidden rounded-card lg:col-span-5 lg:aspect-4/3">
          <Image
            src={stewieJump}
            alt="Stewie, a small fawn Chihuahua, flies over an agility jump ears up and front paws reaching forward"
            fill
            sizes="(min-width: 1280px) 460px, (min-width: 1024px) 38vw, 100vw"
            className="object-cover"
            preload
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </Container>
    </section>
  );
}
