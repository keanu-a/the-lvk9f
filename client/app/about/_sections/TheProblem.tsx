import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { site } from "@/lib/site";

/** Who the local clubs are and why they're struggling: about ¶1–2.
    Heading left, prose right on desktop. */
export function TheProblem() {
  const [clubs, scarcity] = site.about;

  return (
    <Section tone="white" aria-labelledby="problem-title">
      <Container className="grid gap-6 lg:grid-cols-12 lg:gap-x-8">
        <h2 id="problem-title" className="text-h2 lg:col-span-4">
          Too few places for local clubs to hold events
        </h2>
        <div className="max-w-prose space-y-5 lg:col-span-7 lg:col-start-6">
          <p>{clubs}</p>
          {/* The problem in one sentence: set larger so it's the line people remember. */}
          <p className="text-h3">{scarcity}</p>
        </div>
      </Container>
    </Section>
  );
}
