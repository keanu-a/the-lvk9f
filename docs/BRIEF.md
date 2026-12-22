# BRIEF.md — Las Vegas K-9 Foundation

> What the site is and what it must do. How it looks lives in `docs/DESIGN.md`.
> Rebuild of an existing Vite React SPA as a Next.js site. Real content only —
> anything missing is tracked in `docs/CONTENT-TODO.md`.

## The organization

The Las Vegas K-9 Foundation is a 501(c)(3) nonprofit (founded 2024). It provides a
venue, equipment and services where local canine clubs hold sporting events,
exhibitions and educational activities: conformation, obedience, agility, rally,
Meet the Breeds, Canine Good Citizen, Barn Hunt and more. Its goal is the
**Las Vegas K-9 Educational and Events Center**, leased at first and owned later,
funded by donations, venue and equipment rentals, event services and fundraising.

## Goal of the site

Turn dog lovers into **donors for the facility**, and help the local dog community
find events. One job per page; Donate reachable in one tap from every page.

- **Primary action:** Donate (one-time or monthly) toward the facility
- **Secondary:** attend or compete in an event, volunteer, sponsor, club venue inquiry

## Audiences (design mobile-first for the first one)

1. **First-time donor on a phone** — needs: what this is in one line, that it's legit (501(c)(3)), what the money builds, Donate above the fold
2. **Dog owner / competitor** — needs: upcoming events with date, host club, place, sport, sign-up link
3. **Local dog club** — needs: venue plans and timeline, a way to inquire about using it
4. **Volunteer / sponsor** — needs: roles or sponsorship info and one short form
5. **Foundation team** — needs: add and edit events without touching code

## Pages

| Route | Purpose | Sections |
|---|---|---|
| `/` | Full pitch on one scroll | Hero (one-line mission, one action photo, Donate + "See events"); facility goal + progress; 3 impact stats; next 3 upcoming events; featured dog/story; ways to help (includes the online store); footer |
| `/about` | Trust | Mission; the problem (scarce venues for local clubs); the events center plan and objectives; team/board; partner clubs; where money goes |
| `/events` | Find events | Filter: All / Foundation / Club events; month-by-month calendar (12 months back to the last posted event); Upcoming / Past events tabs above the list: upcoming cards grouped by month, soonest first; ended events move automatically to the Past events tab (last 12 months, newest first; shareable as `/events?view=past`); picking a calendar day opens the tab that holds its event; donation band. No page per event: each card is linkable as `/events#<id>` |
| `/get-involved` | Help beyond money | Volunteer roles, sponsorship, club venue inquiry; one form with a "How do you want to help?" select |
| `/donate` | Convert | Facility goal + progress; presets $10 / $25 / $50 / $100 / $250 / $500 + custom ($5–$10,000); one-time gifts only (monthly is a board decision, see CONTENT-TODO); "what your gift does" lines; Stripe Checkout; tax-deductible note with EIN |
| `/donate/thank-you` | Confirm | Thank-you message, share links, online store link, next upcoming event |

The old `/gallery` becomes captioned photos inside About and event images — redirect to `/events#past-events`.

## Global elements

- **Header:** SVG logo left; About, Events, Get involved; Donate button always visible (mobile too)
- **Footer:** short mission line, 501(c)(3) + EIN, phone and email (with text labels, not icon-only), nav links, online store link, social links, copyright.
  The store is an external site (`site.json` → `storeHref`), so it stays out of the header nav, and off the Donate page so it never competes with a gift.
  There is no Contact page: the footer is where people find contact details. No newsletter.

## Content model

- `content/events.json` — `{ id, title, hostClub, type: "foundation" | "local", sport, startDate, endDate, startTime?, endTime?, city, venue?, address?, url?, description?, image?, imageAlt? }`. Dates `YYYY-MM-DD`, times 24-hour `HH:MM` Las Vegas time (the same hours on each day of a multi-day event). `url` is optional and must be `https://`. `image` is a poster or photo in `public/images/events/` and needs `imageAlt`. `type: "local"` shows as "Club events". The build validates every field. Filter past events by `endDate` at build time and again in the browser.
- `content/site.json` — mission line, stats, facility goal and amount raised, contact info, EIN
- `content/pages/*.mdx` — long-form copy for About and Get involved
- Images in `public/images/`, named `dog-<name>-<event>.jpg`, every one with alt text describing the action

## Technical

- Next.js App Router, TypeScript strict, Tailwind v4; statically generated pages
- Stripe Checkout (Stripe's hosted page; card details never touch this site) created in a server action (`app/donate/actions.ts` → `lib/stripe.ts`). `STRIPE_SECRET_KEY` is server-side only: a restricted key that can only write Checkout Sessions; test mode until launch. Without a key, previews show the form and explain on submit; production shows one button to the Stripe Payment Link (`site.json` → `donationHref`)
- Forms via a server route that emails the foundation (provider TBD: Resend or Formspree)
- Per-page `metadata` (title, description, OG image), `sitemap.ts`, `robots.ts`, Organization JSON-LD
- Analytics: Vercel Analytics
- Deployed on Vercel as a new project; old site stays live until cutover

## Definition of done (per page)

- Lighthouse mobile ≥ 95 in all four categories, LCP < 2.0 s, CLS < 0.1
- Home page under 1 MB on first load
- Zero axe violations; keyboard-only navigation works; one `h1`, no skipped heading levels
- Looks right at 360, 768, 1280, 1440 px
- No placeholder copy left except tracked `TODO(content):` markers