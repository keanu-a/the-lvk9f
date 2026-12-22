import Link from "next/link";

import { site, telHref } from "@/lib/site";

import { ButtonLink } from "./Button";
import { Container } from "./Container";
import { ExternalIcon } from "./ExternalIcon";
import { ExternalLink } from "./ExternalLink";
import { Logo } from "./Logo";
import { OrgName } from "./OrgName";

const linkClass =
  "inline-flex min-h-11 items-center underline decoration-cream/40 underline-offset-4 transition-fade hover:decoration-cream";

export function SiteFooter() {
  return (
    <footer className="surface-ink">
      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-x-6 lg:py-24">
        <div className="flex flex-col items-start gap-5 md:col-span-2 lg:col-span-5">
          <Logo placement="footer" />
          <p className="max-w-xs">{site.punchLine}</p>
          <p className="text-small">
            <OrgName /> is a 501(c)(3) nonprofit.
            {/* TODO(content): EIN → content/site.json "ein" */}
            {site.ein && <> EIN {site.ein}.</>}
          </p>
          <ButtonLink href="/donate" variant="donate">
            Donate
          </ButtonLink>
        </div>

        <nav aria-labelledby="footer-explore" className="lg:col-span-3">
          <h2 id="footer-explore" className="text-h3">
            Explore
          </h2>
          <ul className="mt-3">
            {site.nav.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
            {/* Footer only: it leaves the site, so it stays out of site.nav. */}
            <li>
              <ExternalLink href={site.storeHref} className={linkClass}>
                Store
                <ExternalIcon />
              </ExternalLink>
            </li>
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <h2 className="text-h3">Contact</h2>
          <dl className="mt-3 space-y-3">
            <div>
              <dt className="text-small font-semibold">Phone</dt>
              <dd>
                <a href={telHref(site.contact.phone)} className={linkClass}>
                  {site.contact.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-small font-semibold">Email</dt>
              <dd>
                <a
                  href={`mailto:${site.contact.email}`}
                  className={`${linkClass} break-words`}
                >
                  {site.contact.email}
                </a>
              </dd>
            </div>
          </dl>
          {/* TODO(content): social links → content/site.json "social" */}
          {site.social.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-x-5">
              {site.social.map((link) => (
                <li key={link.href}>
                  <ExternalLink href={link.href} className={linkClass}>
                    {link.label}
                  </ExternalLink>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Container>

      <div className="border-t-2 border-cream/10">
        <Container className="flex flex-col gap-2 py-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-small">
            © <CopyrightYear /> <OrgName />
          </p>
          {/* TODO(content): the policy pages aren't written yet, so these links
              404 until they are; see docs/CONTENT-TODO.md. */}
          <nav aria-label="Policies">
            <ul className="flex flex-wrap gap-x-5">
              {site.legal.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={`${linkClass} text-small`}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </div>
    </footer>
  );
}

/** Computed at build/revalidation time; Cache Components forbids an
    uncached `new Date()` during prerender. */
async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}
