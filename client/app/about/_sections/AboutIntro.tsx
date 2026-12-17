import { Container } from "@/components/Container";
import { Highlight } from "@/components/Highlight";
import { Section } from "@/components/Section";
import { ShapedPhoto } from "@/components/ShapedPhoto";
import { site } from "@/lib/site";
import terryRally from "@/public/images/dogs/terry-vvodc.jpg";

/** Salmon field (home uses sky), h1 + longer mission left, the page's one
    signature photo right: bleeds off the edge on desktop, full-width above
    the text on mobile. A face and eye contact, per DESIGN.md › Imagery. */
export function AboutIntro() {
  return (
    <Section
      tone="salmon"
      aria-labelledby="about-title"
      className="relative overflow-hidden pt-5 lg:flex lg:min-h-140 lg:items-center"
    >
      <Container className="lg:grid lg:grid-cols-2">
        {/* TODO(content): caption for this photo (Terry, event, year). */}
        <ShapedPhoto
          src={terryRally}
          alt="Terry sits at heel on a rally course and looks up at the handler, waiting for the next cue"
          shape="corner"
          sizes="(min-width: 1024px) 50vw, 100vw"
          preload
          focus="object-right"
          className="aspect-4/3 lg:absolute lg:inset-y-12 lg:right-0 lg:left-1/2 lg:aspect-auto lg:rounded-r-none"
        />

        <div className="mt-8 lg:mt-0 lg:pr-12">
          <h1 id="about-title" className="text-h1">
            Built by Las Vegas dog people, for{" "}
            <Highlight animate>local dog clubs</Highlight>.
          </h1>
          <p className="mt-5 max-w-prose text-body-lg">
            {site.missionStatement}
          </p>
        </div>
      </Container>
    </Section>
  );
}
