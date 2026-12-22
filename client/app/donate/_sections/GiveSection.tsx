import { buttonClasses } from "@/components/Button";
import { Container } from "@/components/Container";
import { ExternalLink } from "@/components/ExternalLink";
import { OrgName } from "@/components/OrgName";
import { ProgressBar } from "@/components/ProgressBar";
import { Section } from "@/components/Section";
import { TextLink } from "@/components/TextLink";
import { site, telHref } from "@/lib/site";

import { DonateForm } from "./DonateForm";

// TODO(content): foundation to review these lines (drafted 2026-12-16 from
// content/site.json "objectiveStatement" ¶2–3; same plan as About's "Lease
// first, then buy"). Replace with the board's "where the money goes" once
// written (docs/CONTENT-TODO.md).
const uses = [
  "Lease a venue first, so local clubs have a place to hold their events.",
  "Save toward buying a permanent property.",
  "Buy the equipment and furnishings clubs rent for their trials, shows and classes.",
];

type GiveSectionProps = {
  /** false: no Stripe key on the live site, so the form is replaced by a
      link to the foundation's Stripe Payment Link. */
  showForm: boolean;
};

/** The page's job: the form on a white card (left, first on phones), and
    what a gift pays for, progress and the tax note beside it. */
export function GiveSection({ showForm }: GiveSectionProps) {
  const { facility } = site;

  return (
    <Section aria-labelledby="give-title">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-x-8">
        <div className="rounded-card bg-white p-6 sm:p-8 lg:col-span-7 lg:p-10">
          <h2 id="give-title" className="sr-only">
            Make a one-time gift
          </h2>
          {showForm ? (
            <DonateForm
              settings={site.donation}
              fallbackHref={site.donationHref}
              email={site.contact.email}
            />
          ) : (
            // Live site without a Stripe key: one honest button instead of
            // presets the donor would have to type again on Stripe's page.
            <div className="flex flex-col items-start gap-4">
              <p className="text-h3">Give any amount</p>
              <p className="max-w-prose">
                You&rsquo;ll choose your amount and pay on Stripe&rsquo;s secure
                donation page. Your card details go to Stripe, not to this
                website.
              </p>
              <ExternalLink
                href={site.donationHref}
                className={buttonClasses("donate", "px-10 text-body-lg")}
              >
                Donate
              </ExternalLink>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-10 lg:col-span-5">
          <div>
            <h2 className="text-h2">Where your gift goes</h2>
            <ul className="mt-5 border-t-2 border-ink/10">
              {uses.map((use) => (
                <li key={use} className="border-b-2 border-ink/10 py-4">
                  {use}
                </li>
              ))}
            </ul>
            <TextLink href="/about" className="mt-2">
              Read the full plan
            </TextLink>
          </div>

          {facility.goal !== null && facility.raised !== null ? (
            <div className="rounded-card bg-white p-6">
              <ProgressBar
                raised={facility.raised}
                goal={facility.goal}
                label="Events center fundraising"
              />
            </div>
          ) : (
            // TODO(content): facility goal and amount raised → content/site.json "facility".
            <p className="rounded-card border-2 border-dashed border-ink/10 p-4 text-small">
              Fundraising progress will show here once the goal and amount
              raised are added.
            </p>
          )}

          <div className="text-small">
            <p>
              <OrgName /> is a 501(c)(3) nonprofit, so your gift is
              tax-deductible as allowed by law.
              {/* TODO(content): EIN → content/site.json "ein" */}
              {site.ein && <> EIN {site.ein}.</>} Stripe emails you a receipt
              for your records.
            </p>
            <p className="mt-3">
              Questions about giving? Email{" "}
              <a
                href={`mailto:${site.contact.email}`}
                className="font-semibold text-brand underline underline-offset-4"
              >
                {site.contact.email}
              </a>{" "}
              or call{" "}
              <a
                href={telHref(site.contact.phone)}
                className="font-semibold whitespace-nowrap text-brand underline underline-offset-4"
              >
                {site.contact.phone}
              </a>
              .
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
