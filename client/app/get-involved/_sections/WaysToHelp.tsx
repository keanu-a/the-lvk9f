import { Container } from "@/components/Container";
import { KeepK9 } from "@/components/OrgName";
import { Section } from "@/components/Section";
import { TextLink } from "@/components/TextLink";
import { FORM_ID, type HelpOption } from "@/lib/involvement";
import { site } from "@/lib/site";

// TODO(content): foundation to confirm these lines. Volunteer and club rows
// are drafted from the home page's "Ways to help"; the club row also draws on
// content/site.json "objectiveStatement" ¶3.
const ways: {
  help: HelpOption;
  title: string;
  text: string;
  action: string;
}[] = [
  {
    help: "volunteer",
    title: "Volunteer",
    text: "Help out at events run by the foundation and local dog clubs.",
    action: "Ask about volunteering",
  },
  {
    help: "sponsor",
    title: "Sponsor",
    text: `Support the ${site.facility.name} as a sponsor.`,
    action: "Ask about sponsoring",
  },
  {
    help: "club",
    title: "Bring your club",
    text: "The center will be open to local clubs at affordable rates, with equipment to rent. Ask about holding your club's events there.",
    action: "Ask about the venue",
  },
];

/** Same ruled rows as the home page's "Ways to help" (not icon cards). Each
    link jumps to the form with its option already chosen. */
export function WaysToHelp() {
  return (
    <Section aria-labelledby="ways-title">
      <Container>
        <h2 id="ways-title" className="text-h2">
          Three ways to get involved
        </h2>
        <ul className="mt-8 border-b-2 border-ink/10">
          {ways.map((way) => (
            <li
              key={way.help}
              className="grid gap-2 border-t-2 border-ink/10 py-6 lg:grid-cols-12 lg:items-center lg:gap-x-8"
            >
              <h3 className="text-h3 lg:col-span-4">{way.title}</h3>
              <p className="max-w-prose lg:col-span-5">
                <KeepK9>{way.text}</KeepK9>
              </p>
              <TextLink
                href={`/get-involved?help=${way.help}#${FORM_ID}`}
                className="lg:col-span-3 lg:justify-self-end"
              >
                {way.action}
              </TextLink>
            </li>
          ))}
        </ul>
        {/* TODO(content): replace with real volunteer roles and sponsorship
            options when the foundation has them. */}
        <p className="mt-6 max-w-prose">
          More exciting news is coming soon! Details will be posted here.
        </p>
      </Container>
    </Section>
  );
}
