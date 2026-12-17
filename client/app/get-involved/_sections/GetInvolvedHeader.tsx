import { Container } from "@/components/Container";
import { Highlight } from "@/components/Highlight";
import { KeepK9 } from "@/components/OrgName";
import { site } from "@/lib/site";

// TODO(content): foundation to review the Get involved headline and intro
// (drafted 2026-12-16).
export const GET_INVOLVED_INTRO = `The ${site.name} is building a venue for local dog clubs. Here's how to help beyond a donation.`;

/** Text-only header: this page is short, and its one photo sits in the
    contact band at the bottom. The headline names the three ways to help. */
export function GetInvolvedHeader() {
  return (
    <section aria-labelledby="get-involved-title" className="pt-12 lg:pt-20">
      <Container>
        <h1 id="get-involved-title" className="max-w-4xl text-h1">
          Volunteer, sponsor, or <Highlight animate>bring your club</Highlight>.
        </h1>
        <p className="mt-5 max-w-prose text-body-lg">
          <KeepK9>{GET_INVOLVED_INTRO}</KeepK9>
        </p>
      </Container>
    </section>
  );
}
