import type { ReactNode } from "react";
import Link from "next/link";

type TextLinkProps = {
  /** Internal path ("/events") or full external URL ("https://…"). */
  href: string;
  className?: string;
  children: ReactNode;
};

const isExternal = (href: string) => /^https?:\/\//.test(href);

/** Inline action link on light surfaces: brand, bold, 44px tap height.
    The underline is drawn by `link-sweep` (globals.css) on the inner span so
    it can animate: on hover or keyboard focus it closes to the right, then
    reopens from the left (DESIGN.md › Motion). */
export function TextLink({ href, className = "", children }: TextLinkProps) {
  const classes = `group inline-flex min-h-11 items-center font-semibold text-brand ${className}`;
  const label = (
    <span className="link-sweep group-hover:animate-link-sweep group-focus-visible:animate-link-sweep">
      {children}
    </span>
  );

  return isExternal(href) ? (
    <a href={href} className={classes}>
      {label}
    </a>
  ) : (
    <Link href={href} className={classes}>
      {label}
    </Link>
  );
}
