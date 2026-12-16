import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { ShapedPhoto } from "@/components/ShapedPhoto";
import { site } from "@/lib/site";

/** Salmon field with the page's second (and last) signature photo, a circle. */
export function FeaturedDog() {
  const dog = site.featuredDog;

  return (
    <Section tone="salmon" aria-labelledby="featured-title">
      <Container className="grid items-center gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-x-8">
        <figure className="w-full max-w-md lg:col-span-5">
          <ShapedPhoto
            src={dog.image}
            alt={dog.alt}
            shape="circle"
            sizes="(min-width: 1024px) 448px, (min-width: 768px) 45vw, 90vw"
          />
          {/* TODO(content): caption → content/site.json "featuredDog.caption". */}
          <figcaption className="mt-4 text-center text-small">
            {dog.caption ?? `${dog.name}, event and year to come`}
          </figcaption>
        </figure>

        <div className="lg:col-span-6 lg:col-start-7">
          <h2 id="featured-title" className="text-h2">
            Meet {dog.name}
          </h2>
          {/* TODO(content): story → content/site.json "featuredDog.story". */}
          <p className="mt-4 max-w-prose text-body-lg">
            {dog.story ??
              `${dog.name}'s story goes here: one or two sentences from the foundation.`}
          </p>
        </div>
      </Container>
    </Section>
  );
}
