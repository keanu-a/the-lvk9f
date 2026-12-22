import type { ReactNode } from "react";

type ExternalLinkProps = {
  /** Full URL on another site ("https://…"). */
  href: string;
  className?: string;
  children: ReactNode;
};

/** Every link to another website: opens in a new tab and tells screen-reader
    users so. For the site's blue action links use TextLink, which renders
    this for external URLs. */
export function ExternalLink({ href, className, children }: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
