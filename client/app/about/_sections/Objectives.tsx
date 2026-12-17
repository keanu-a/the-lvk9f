import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { site } from "@/lib/site";

/** The five objectives as written in the organization's document, one per
    ruled row. Not numbered: they aren't a sequence. */
export function Objectives() {
  return (
    <Section tone="sky" aria-labelledby="objectives-title">
      <Container className="grid gap-8 lg:grid-cols-12 lg:gap-x-8">
        <h2 id="objectives-title" className="text-h2 lg:col-span-4">
          Our objectives
        </h2>
        <ul className="border-b-2 border-ink/10 lg:col-span-8">
          {site.objectives.map((objective) => (
            <li
              key={objective}
              className="border-t-2 border-ink/10 py-5 text-h3 lg:py-6"
            >
              {objective}
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
