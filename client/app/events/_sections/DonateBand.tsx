import { ButtonLink } from "@/components/Button";
import { Container } from "@/components/Container";
import { KeepK9 } from "@/components/OrgName";
import { Section } from "@/components/Section";
import { site } from "@/lib/site";

/** Ties the schedule back to the campaign: the clubs on this page are the
    ones the events center is for. Goal CTA per DESIGN.md › Components. */
export function DonateBand() {
  return (
    <Section tone="sky" aria-labelledby="donate-band-title">
      <Container className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-x-8">
        <div className="lg:col-span-8">
          {/* TODO(content): foundation to review this band's copy (drafted
              2026-12-16 from content/site.json "about"). */}
          <h2 id="donate-band-title" className="text-h2">
            These clubs need a home of their own.
          </h2>
          <p className="mt-4 max-w-prose text-body-lg">
            Local dog clubs are running short on places to hold their events.
            Your gift helps build the <KeepK9>{site.facility.name}</KeepK9>.
          </p>
        </div>
        <div className="lg:col-span-4 lg:justify-self-end">
          <ButtonLink href="/donate" variant="donate">
            Help fund the events center
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
