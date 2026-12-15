import Link from "next/link";

import { site } from "@/lib/site";

import { ButtonLink } from "./Button";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink/10 bg-cream">
      <Container className="flex h-28 items-center gap-3 lg:gap-8">
        <Logo placement="header" className="mr-auto" />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {site.nav.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="flex min-h-11 items-center rounded-full px-4 font-semibold underline decoration-transparent decoration-2 underline-offset-6 transition-fade hover:text-brand hover:decoration-brand"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <ButtonLink href="/donate" variant="donate" className="px-5 lg:px-7">
          Donate
        </ButtonLink>
        <MobileNav links={site.nav} />
      </Container>
    </header>
  );
}
