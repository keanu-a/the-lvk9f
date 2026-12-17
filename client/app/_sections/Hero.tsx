import { ButtonLink } from "@/components/Button";
import { Container } from "@/components/Container";
import { Highlight } from "@/components/Highlight";
import { Section } from "@/components/Section";
import { ShapedPhoto } from "@/components/ShapedPhoto";
import { site } from "@/lib/site";
import kirbyTunnel from "@/public/images/dogs/kirby-tunnel.jpg";

/** Sky field, headline + mission + actions left, signature photo right that
    bleeds off the edge on desktop and sits full-width above the text on mobile. */
export function Hero() {
  return (
    <Section
      tone="sky"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pt-5 lg:flex lg:min-h-160 lg:items-center"
    >
      <Container className="lg:grid lg:grid-cols-2">
        {/* TODO(content): caption for this photo (dog, event, year). */}
        <ShapedPhoto
          src={kirbyTunnel}
          alt="Kirby runs out of an agility tunnel, mouth open and eyes on the next obstacle"
          shape="corner"
          sizes="(min-width: 1024px) 50vw, 100vw"
          preload
          className="aspect-4/3 lg:absolute lg:inset-y-12 lg:right-0 lg:left-1/2 lg:aspect-auto lg:rounded-r-none"
        />

        <div className="mt-8 flex flex-col items-start lg:mt-0 lg:pr-12">
          <h1 id="hero-title" className="text-display">
            A home for <Highlight animate>Las Vegas dog sports</Highlight>.
          </h1>
          {site.missionLine && (
            <p className="mt-5 max-w-prose text-body-lg">{site.missionLine}</p>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/donate" variant="donate">
              Donate
            </ButtonLink>
            <ButtonLink href="/events" variant="outline">
              See events
            </ButtonLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}
