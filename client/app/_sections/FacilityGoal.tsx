import { ButtonLink } from "@/components/Button";
import { Container } from "@/components/Container";
import { KeepK9 } from "@/components/OrgName";
import { ProgressBar } from "@/components/ProgressBar";
import { Section } from "@/components/Section";
import { StatRow } from "@/components/StatRow";
import { TextLink } from "@/components/TextLink";
import { site } from "@/lib/site";

/** The facility campaign: what it is, progress, the goal CTA, and the impact
    strip underneath. White band so the progress bar's cream track shows. */
export function FacilityGoal() {
  const { facility } = site;

  return (
    <Section tone="white" aria-labelledby="goal-title">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-8">
          <div className="flex flex-col items-start lg:col-span-7">
            <h2 id="goal-title" className="text-h2">
              <KeepK9>{facility.name}</KeepK9>
            </h2>
            <p className="mt-4 max-w-prose text-body-lg">{site.vision}</p>
            <TextLink href="/about" className="mt-4">
              Why Las Vegas needs this venue
            </TextLink>
          </div>

          <div className="flex flex-col items-start gap-6 lg:col-span-5 lg:self-end">
            {facility.goal !== null && facility.raised !== null ? (
              <div className="w-full">
                <ProgressBar
                  raised={facility.raised}
                  goal={facility.goal}
                  label="Events center fundraising"
                />
              </div>
            ) : (
              // TODO(content): facility goal and amount raised → content/site.json "facility".
              <p className="w-full rounded-card border-2 border-dashed border-ink/10 p-4 text-small">
                Fundraising progress will show here once the goal and amount
                raised are added.
              </p>
            )}
            {/* Goal CTA names the goal (DESIGN.md › Components). */}
            <ButtonLink href="/donate" variant="donate">
              Help build the events center
            </ButtonLink>
          </div>
        </div>

        <div className="mt-16 border-t-2 border-ink/10 pt-12">
          <StatRow stats={site.stats} />
        </div>
      </Container>
    </Section>
  );
}
