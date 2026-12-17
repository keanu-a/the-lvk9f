import { ButtonLink } from "@/components/Button";
import { Container } from "@/components/Container";
import { KeepK9 } from "@/components/OrgName";
import { Section } from "@/components/Section";
import { SportTag } from "@/components/SportTag";
import { site } from "@/lib/site";

/** Lease first, buy later: a real two-step sequence (objectiveStatement ¶2),
    so numbered steps are earned here. Step labels are short restatements of
    that paragraph, which is shown in full beneath them. */
const steps = ["Lease a venue", "Buy a property"] as const;

/** What the center is, what it will host, the lease → buy plan, how it's
    funded, and the page's one butter button (the Goal CTA). */
export function EventsCenterPlan() {
  const { facility } = site;
  const [purpose, leaseThenBuy, rentals] = site.objectiveStatement;
  const funding = site.about[3];

  return (
    <Section tone="white" aria-labelledby="plan-title">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-7">
            <h2 id="plan-title" className="text-h2">
              The plan: the <KeepK9>{facility.name}</KeepK9>
            </h2>
            <p className="mt-5 max-w-prose text-body-lg">{purpose}</p>

            <h3 className="sr-only">What the center will host</h3>
            <ul className="mt-6 flex flex-wrap gap-2">
              {facility.activities.map((activity) => (
                <li key={activity}>
                  <SportTag sport={activity} />
                </li>
              ))}
            </ul>

            <p className="mt-6 max-w-prose">{rentals}</p>
          </div>

          <div className="rounded-card bg-cream p-6 lg:col-span-5 lg:self-start lg:p-8">
            <h3 className="text-h3">Lease first, then buy</h3>
            <ol className="mt-5 space-y-4">
              {steps.map((step, i) => (
                <li key={step} className="flex items-center gap-4">
                  <span
                    aria-hidden="true"
                    className="flex size-12 shrink-0 items-center justify-center rounded-full bg-sky text-h3 font-extrabold tabular-nums"
                  >
                    {i + 1}
                  </span>
                  <span className="font-semibold">{step}</span>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-small">{leaseThenBuy}</p>
          </div>
        </div>

        <div className="mt-12 grid gap-6 border-t-2 border-ink/10 pt-10 lg:grid-cols-12 lg:items-center lg:gap-x-8">
          <div className="lg:col-span-7">
            <h3 className="text-h3">How the center is funded</h3>
            <p className="mt-3 max-w-prose">{funding}</p>
          </div>
          {/* Goal CTA names the goal (DESIGN.md › Components). */}
          <ButtonLink
            href="/donate"
            variant="donate"
            className="justify-self-start lg:col-span-5 lg:justify-self-end"
          >
            Help fund the events center
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
