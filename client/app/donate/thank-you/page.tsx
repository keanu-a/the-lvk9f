import type { Metadata } from "next";
import Image from "next/image";

import { Container } from "@/components/Container";
import { ExternalIcon } from "@/components/ExternalIcon";
import { Highlight } from "@/components/Highlight";
import { OrgName } from "@/components/OrgName";
import { Section } from "@/components/Section";
import { TextLink } from "@/components/TextLink";
import { UpcomingEventList } from "@/components/UpcomingEventList";
import { upcomingEvents } from "@/lib/event-dates";
import { buildDate, events } from "@/lib/events";
import { site } from "@/lib/site";
import { siteUrl } from "@/lib/site-url";
import ballfieldWin from "@/public/images/dogs/pocket-pach.jpg";

export const metadata: Metadata = {
  title: "Thank you",
  description: `Thank you for supporting the ${site.facility.name}.`,
  // Only reached after checkout: keep it out of search results.
  robots: { index: false },
};

// TODO(content): foundation to review the share text (drafted 2026-12-16).
const shareUrl = `${siteUrl}/donate`;
const shareText = `I just gave to help build the ${site.facility.name}, a venue for local dog clubs. Join me:`;

const shareLinks = [
  {
    label: "Share on Facebook",
    href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
  },
  {
    label: "Share on X",
    href: `https://x.com/intent/post?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
  },
  {
    label: "Share by email",
    href: `mailto:?subject=${encodeURIComponent(`Help build the ${site.facility.name}`)}&body=${encodeURIComponent(`${shareText} ${shareUrl}`)}`,
  },
];

/** Where Stripe sends donors after paying. Static: it doesn't look the
    payment up, so it never shows an amount or any donor details. */
export default function ThankYouPage() {
  // Same refill approach as the home page's upcoming events.
  const candidates = upcomingEvents(events, buildDate()).slice(0, 4);

  return (
    <>
      <Section tone="sky" aria-labelledby="thanks-title">
        <Container className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-x-8">
          <div className="lg:col-span-7">
            <h1 id="thanks-title" className="text-h1">
              <Highlight animate>Thank you</Highlight> for your gift.
            </h1>
            <p className="mt-5 max-w-prose text-body-lg">
              Stripe has emailed your receipt. Keep it for your tax records:{" "}
              <OrgName /> is a 501(c)(3) nonprofit.
              {/* TODO(content): EIN → content/site.json "ein" */}
              {site.ein && <> Our EIN is {site.ein}.</>}
            </p>

            <h2 className="mt-10 text-h3">
              Tell a friend about the events center
            </h2>
            <ul className="mt-2 flex flex-wrap gap-x-6">
              {shareLinks.map((link) => (
                <li key={link.label}>
                  <TextLink href={link.href}>{link.label}</TextLink>
                </li>
              ))}
            </ul>

            <h2 className="mt-6 text-h3">Shop the store</h2>
            <TextLink href={site.storeHref} className="mt-2">
              Visit the store
              <ExternalIcon />
            </TextLink>
          </div>

          {/* TODO(content): caption for this photo (dog, handler, event, year). */}
          <Image
            src={ballfieldWin}
            alt="A handler kneels on a ballfield's grass beside a smiling dog, holding a rosette and an agility jump bar"
            sizes="(min-width: 1024px) 40vw, 100vw"
            preload
            className="aspect-4/3 w-full rounded-card object-cover lg:col-span-5 lg:aspect-4/5"
          />
        </Container>
      </Section>

      <Section aria-labelledby="next-event-title">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
            <h2 id="next-event-title" className="text-h2">
              Next event
            </h2>
            <TextLink href="/events">All events</TextLink>
          </div>
          <div className="mt-8">
            <UpcomingEventList events={candidates} limit={1} />
          </div>
        </Container>
      </Section>
    </>
  );
}
