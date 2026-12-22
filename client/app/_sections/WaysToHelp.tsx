import { Container } from "@/components/Container";
import { ExternalIcon } from "@/components/ExternalIcon";
import { Section } from "@/components/Section";
import { TextLink } from "@/components/TextLink";
import { site } from "@/lib/site";

// TODO(content): foundation to confirm these four lines (drafted from
// docs/BRIEF.md and content/site.json "objectiveStatement").
const ways: {
  title: string;
  text: string;
  href: string;
  action: string;
  /** Leaves this site: adds the ↗ icon. */
  external?: boolean;
}[] = [
  {
    title: "Give",
    text: "Gifts fund the lease, and later the purchase, of the events center.",
    href: "/donate",
    action: "Give to the events center",
  },
  {
    title: "Come to an event",
    text: "Watch or compete at agility, conformation, obedience and rally events run by local clubs.",
    href: "/events",
    action: "Find an event",
  },
  {
    title: "Shop the store",
    text: "Order Las Vegas K-9 Foundation gear from our online store.",
    href: site.storeHref,
    action: "Visit the store",
    external: true,
  },
  {
    title: "Volunteer, sponsor or bring your club",
    text: "Help out at events, sponsor the center, or ask about holding your club's next event at the venue.",
    href: "/get-involved",
    action: "Get involved",
  },
];

/** A ruled list of rows, not a row of icon cards. */
export function WaysToHelp() {
  return (
    <Section aria-labelledby="help-title">
      <Container>
        <h2 id="help-title" className="text-h2">
          Ways to help
        </h2>
        <ul className="mt-8 border-b-2 border-ink/10">
          {ways.map((way) => (
            <li
              key={way.href}
              className="grid gap-2 border-t-2 border-ink/10 py-6 lg:grid-cols-12 lg:items-center lg:gap-x-8"
            >
              <h3 className="text-h3 lg:col-span-4">{way.title}</h3>
              <p className="max-w-prose lg:col-span-5">{way.text}</p>
              <TextLink
                href={way.href}
                className="lg:col-span-3 lg:justify-self-end"
              >
                {way.action}
                {way.external && <ExternalIcon />}
              </TextLink>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
