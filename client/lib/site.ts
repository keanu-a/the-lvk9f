import siteJson from "@/content/site.json";

export type NavLink = { label: string; href: string };
export type SocialLink = { label: string; href: string };

export type Site = {
  name: string;
  /** TODO(content): one-line mission statement from the foundation. */
  missionLine: string | null;
  /** TODO(content): the foundation's EIN. */
  ein: string | null;
  contact: { phone: string; email: string };
  nav: NavLink[];
  /** TODO(content): social profile URLs. */
  social: SocialLink[];
};

export const site: Site = siteJson;

/** "702-608-7178" → "tel:+17026087178" */
export function telHref(phone: string): string {
  return `tel:+1${phone.replace(/\D/g, "")}`;
}
