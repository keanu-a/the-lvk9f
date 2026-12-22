import siteJson from "@/content/site.json";

import type { DonationSettings } from "./donation";

export type NavLink = { label: string; href: string };
export type SocialLink = { label: string; href: string };

/** A local club whose members formed the foundation. No link out (see
    About page: some club sites aren't HTTPS). */
export type Club = {
  name: string;
  /** Path under public/, e.g. "/images/orgs/sskc.png". */
  logo: string;
  /** Text in the logo when it differs from `name` (e.g. LV DICE). null =
      the logo just repeats the visible name, so it's decorative (alt=""). */
  logoAlt: string | null;
};

/** One impact stat. All three fields null = placeholder until the
    foundation supplies real numbers. */
export type Stat = {
  /** Display string, e.g. "12" or "3,400+". */
  value: string | null;
  label: string | null;
  detail: string | null;
};

export type Site = {
  name: string;
  missionLine: string | null;
  /** TODO(content): the foundation's EIN. */
  ein: string | null;
  punchLine: string;
  vision: string;
  /** About page intro: the longer mission statement. */
  missionStatement: string;
  /** About page copy, one string per paragraph. */
  about: string[];
  /** The events center plan, one string per paragraph. */
  objectiveStatement: string[];
  objectives: string[];
  clubs: Club[];
  facility: {
    name: string;
    /** TODO(content): fundraising goal in whole US dollars. */
    goal: number | null;
    /** TODO(content): amount raised so far in whole US dollars. */
    raised: number | null;
    /** Sports and activities the center will host (from objectiveStatement). */
    activities: string[];
  };
  /** TODO(content): three impact stats. */
  stats: Stat[];
  featuredDog: {
    name: string;
    image: string;
    alt: string;
    /** TODO(content): "Mango, <event>, 2018". */
    caption: string | null;
    /** TODO(content): one or two sentences about the dog. */
    story: string | null;
  };
  contact: { phone: string; email: string };
  nav: NavLink[];
  /** Footer bottom-row "Policies" links. TODO(content): the pages behind them don't exist
      yet (see docs/CONTENT-TODO.md); until they do, these links 404. */
  legal: NavLink[];
  /** TODO(content): social profile URLs. */
  social: SocialLink[];
  /** The foundation's Stripe Payment Link. The Donate page falls back to it
      when Stripe Checkout isn't connected or fails. */
  donationHref: string;
  /** The foundation's online store, on another site. Must be https. */
  storeHref: string;
  /** Donate form presets and limits. */
  donation: DonationSettings;
};

export const site: Site = siteJson;

/** "702-608-7178" → "tel:+17026087178" */
export function telHref(phone: string): string {
  return `tel:+1${phone.replace(/\D/g, "")}`;
}
