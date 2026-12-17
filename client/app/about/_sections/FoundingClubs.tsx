import Image from "next/image";

import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { site } from "@/lib/site";

/** The clubs whose members came together to form the foundation (about ¶3).
    White cards on cream because the logos have white backgrounds. Logos are
    shown as supplied: no crop or pastel frame, since they're other
    organizations' marks. No links out: not every club site is HTTPS. */
export function FoundingClubs() {
  const founding = site.about[2];

  return (
    <Section aria-labelledby="clubs-title">
      <Container>
        <h2 id="clubs-title" className="text-h2">
          Formed by members of local clubs
        </h2>
        <p className="mt-4 max-w-prose text-body-lg">{founding}</p>

        <ul className="mt-10 grid gap-4 sm:grid-cols-3 lg:gap-8">
          {site.clubs.map((club) => (
            <li
              key={club.name}
              className="flex flex-col items-center gap-5 rounded-card bg-white p-6 text-center lg:p-8"
            >
              <div className="relative h-28 w-full lg:h-36">
                <Image
                  src={club.logo}
                  alt={club.logoAlt ?? ""}
                  fill
                  sizes="(min-width: 1024px) 320px, (min-width: 640px) 30vw, 90vw"
                  className="object-contain"
                />
              </div>
              <h3 className="text-h3">{club.name}</h3>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
