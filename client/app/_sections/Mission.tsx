import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { site } from "@/lib/site";

/** The mission statement, set apart from the hero so the hero stays to a
    headline, a photo and two actions. Same label-left / text-right row as
    "Ways to help". */
export function Mission() {
  if (!site.missionLine) return null;

  return (
    <Section aria-labelledby="mission-title">
      <Container className="grid gap-3 lg:grid-cols-12 lg:gap-x-8">
        <h2
          id="mission-title"
          className="text-body-lg font-semibold lg:col-span-4 lg:pt-1"
        >
          Our mission
        </h2>
        <p className="max-w-prose text-h3 lg:col-span-8">{site.missionLine}</p>
      </Container>
    </Section>
  );
}
