import { Container } from "@/components/Container";
import { Highlight } from "@/components/Highlight";
import { KeepK9 } from "@/components/OrgName";
import { Section } from "@/components/Section";
import { ShapedPhoto } from "@/components/ShapedPhoto";
import { site } from "@/lib/site";
import ribbons from "@/public/images/dogs/dog-awards.jpg";

// TODO(content): foundation to review the Donate headline and intro (drafted
// 2026-12-16 from content/site.json "about" ¶4 and "facility").
const intro = `Donations support the foundation's work and its plan to open the ${site.facility.name}, where local clubs can hold conformation, obedience, agility, rally and other dog events.`;

/** Sky field with the page's one signature photo: a dog with the ribbons
    it has earned at local events. Short on purpose, so the amount buttons
    are close to the top on a phone. */
export function DonateHeader() {
  return (
    <Section
      tone="sky"
      aria-labelledby="donate-title"
      className="relative overflow-hidden pt-5 lg:flex lg:min-h-140 lg:items-center"
    >
      <Container className="lg:grid lg:grid-cols-2">
        {/* TODO(content): caption for this photo (dog's name, titles, year). */}
        <ShapedPhoto
          src={ribbons}
          alt="A smiling sheltie sits on the lawn behind a row of rosettes and title ribbons"
          shape="corner"
          sizes="(min-width: 1024px) 50vw, 100vw"
          preload
          className="aspect-3/2 lg:absolute lg:inset-y-12 lg:right-0 lg:left-1/2 lg:aspect-auto lg:rounded-r-none"
        />

        <div className="mt-8 lg:mt-0 lg:pr-12">
          <h1 id="donate-title" className="text-h1">
            Help build <Highlight animate>the events center</Highlight>.
          </h1>
          <p className="mt-5 max-w-prose text-body-lg">
            <KeepK9>{intro}</KeepK9>
          </p>
        </div>
      </Container>
    </Section>
  );
}
