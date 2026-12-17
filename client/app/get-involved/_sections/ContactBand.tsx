import Image from "next/image";

import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { site, telHref } from "@/lib/site";
import dogPoles from "@/public/images/dogs/dog-poles.jpg";

const linkClass =
  "inline-flex min-h-11 items-center text-h3 wrap-anywhere text-ink underline decoration-ink/40 underline-offset-4 transition-fade hover:decoration-ink";

/** The page's one photo, beside the phone and email for people who'd
    rather not use the form. Plain 12px crop (the signature shape is for
    Home, About and Donate). Ink text on sky. */
export function ContactBand() {
  return (
    <Section tone="sky" aria-labelledby="contact-title">
      <Container className="grid items-center gap-8 md:grid-cols-12 md:gap-x-8">
        {/* TODO(content): caption for this photo (dog's name, event, year). */}
        <div className="relative aspect-4/3 overflow-hidden rounded-card md:col-span-5 md:aspect-4/5">
          <Image
            src={dogPoles}
            alt="A brown-and-white dog weaves through blue-and-white agility poles, tongue out and tail up"
            fill
            sizes="(min-width: 1280px) 460px, (min-width: 768px) 40vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="md:col-span-7 lg:col-span-6 lg:col-start-7">
          <h2 id="contact-title" className="text-h2">
            Prefer to call or email?
          </h2>
          <dl className="mt-6 space-y-5">
            <div>
              <dt className="font-semibold">Phone</dt>
              <dd>
                <a href={telHref(site.contact.phone)} className={linkClass}>
                  {site.contact.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-semibold">Email</dt>
              <dd>
                <a href={`mailto:${site.contact.email}`} className={linkClass}>
                  {site.contact.email}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </Container>
    </Section>
  );
}
