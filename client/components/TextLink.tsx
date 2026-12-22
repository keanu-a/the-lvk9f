import type { ReactNode } from "react";
import Link from "next/link";

import { ExternalLink } from "./ExternalLink";

type TextLinkProps = {
  /** Internal path ("/events") or full external URL ("https://…"),
      which opens in a new tab. */
  href: string;
  className?: string;
  /** A file to download (e.g. an .ics), served as a plain <a download>
      so the router doesn't try to navigate to it. */
  download?: boolean;
  /** Decorative icon before the label, outside the underline. */
  icon?: ReactNode;
  children: ReactNode;
};

const isExternal = (href: string) => /^https?:\/\//.test(href);

/** Inline action link on light surfaces: brand, bold, 44px tap height.
    The underline is drawn by `link-sweep` (globals.css) on the inner span so
    it can animate: on hover or keyboard focus it closes to the right, then
    reopens from the left (DESIGN.md › Motion). */
export function TextLink({
  href,
  className = "",
  download = false,
  icon,
  children,
}: TextLinkProps) {
  const classes = `group inline-flex min-h-11 items-center gap-2 font-semibold text-brand ${className}`;
  const label = (
    <>
      {icon}
      <span className="link-sweep group-hover:animate-link-sweep group-focus-visible:animate-link-sweep">
        {children}
      </span>
    </>
  );

  if (download) {
    return (
      <a href={href} className={classes} download>
        {label}
      </a>
    );
  }
  if (isExternal(href)) {
    return (
      <ExternalLink href={href} className={classes}>
        {label}
      </ExternalLink>
    );
  }
  return (
    <Link href={href} className={classes}>
      {label}
    </Link>
  );
}
