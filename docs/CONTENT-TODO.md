# CONTENT-TODO.md

Content the site needs from the foundation. Each item has a matching
`TODO(content):` marker in the code. Remove an item once it's filled in.

| Item | Where it's used | Status |
|---|---|---|
| EIN | Footer, Donate page tax note, `content/site.json` → `ein` | Needed |
| Social media profile URLs | Footer, `content/site.json` → `social` | Needed |
| Logo: original vector file (optional) | Header, footer (`public/lvk9f-logo.svg`) | Using current file; see note |
| Three impact stats (number, bold label, one sentence each) | Home stat row, `content/site.json` → `stats` | Needed; placeholders showing. **Raise with the board** |
| Facility fundraising goal and amount raised (whole dollars) | Home goal section progress bar, Donate page, `content/site.json` → `facility.goal` / `facility.raised` | Needed; placeholder note showing |
| Real upcoming events (title, host club, sport, dates, start/end times, city, venue, street address; optional: info link (https only), description, poster image + alt text) | Home upcoming events, Events page, `content/events.json` | Needed; **5 placeholder events (with placeholder times and address) must be removed before launch** |
| Confirm Events page headline and intro ("Local dog sport events, on one calendar." / "Trials, shows and classes from Las Vegas dog clubs and the Las Vegas K-9 Foundation, soonest first.") | Events header (`app/events/_sections/EventsHeader.tsx`) | Drafted 2026-12-16; needs foundation review |
| Confirm Events donation band copy ("These clubs need a home of their own." + one line drafted from `about` ¶2) | Events page (`app/events/_sections/DonateBand.tsx`) | Drafted 2026-12-16; needs foundation review |
| Events header photo caption: Stewie, event, year (`stewie-jump.jpg`) | Events header (`app/events/_sections/EventsHeader.tsx`) | Needed |
| Confirm production domain (`https://lasvegask9foundation.org`) | `client/lib/site-url.ts`: Google event data, calendar files | Confirm before cutover |
| Featured dog story (1–2 sentences) | Home "Meet Mango", `content/site.json` → `featuredDog.story` | Needed |
| Featured dog caption: event name and year | Home "Meet Mango", `content/site.json` → `featuredDog.caption` | Needed (photo watermark suggests 2018) |
| Photo credit + permission: "J Godwin Minto" (watermark on `mango-pole-jump.jpg`) | Home "Meet Mango" | Needed: confirm we may use it and how to credit |
| Hero photo caption: Kirby, event, year (`kirby-tunnel.jpg`) | Home hero (`app/_sections/Hero.tsx`) | Needed |
| About photo caption: Terry, event, year (`terry-vvodc.jpg`) | About intro (`app/about/_sections/AboutIntro.tsx`) | Needed |
| Team / board members (names, roles, optional photos) | About page (section not built yet; BRIEF › Pages) | Needed |
| Where the money goes (breakdown or plain-language uses of donations) | About page (section not built yet; BRIEF › Pages) | Needed: board / treasurer |
| Confirm About "Lease first, then buy" step labels (drafted from `objectiveStatement` ¶2) | About plan (`app/about/_sections/EventsCenterPlan.tsx`) | Needs foundation review |
| Confirm "Ways to help" lines (drafted from BRIEF and `objectiveStatement`) | Home ways to help (`app/_sections/WaysToHelp.tsx`) | Needs foundation review |
| Confirm home "Shop the store" row ("Order Las Vegas K-9 Foundation gear from our online store."): is "gear" right, and do sales raise money for the foundation? If so, say so in the row | Home ways to help (`app/_sections/WaysToHelp.tsx`) | Drafted 2026-12-21; needs foundation review |
| Confirm Get involved headline and intro ("Volunteer, sponsor, or bring your club." / "…is building a venue for local dog clubs. Here's how to help beyond a donation.") | Get involved header (`app/get-involved/_sections/GetInvolvedHeader.tsx`) | Drafted 2026-12-16; needs foundation review |
| Confirm Get involved rows (Volunteer / Sponsor / Bring your club lines, drafted from home "Ways to help" and `objectiveStatement` ¶3) | Get involved (`app/get-involved/_sections/WaysToHelp.tsx`) | Drafted 2026-12-16; needs foundation review |
| Volunteer roles and sponsorship options (replace the "We're putting together…" line) | Get involved (`app/get-involved/_sections/WaysToHelp.tsx`) | Needed |
| **Get involved form: keep it or not, and which email provider** (Resend or Formspree, a new dependency). Until then it runs in showcase mode: nothing is sent; previews show "Message sent", production shows "can't send messages yet" with phone/email | `app/get-involved/actions.ts` | **Board decision**, then developer hooks up delivery |
| Get involved photo caption: dog's name, event, year (`dog-poles.jpg`) | Get involved contact band (`app/get-involved/_sections/ContactBand.tsx`) | Needed |
| Privacy policy text (forms, Stripe donor data, Vercel Analytics) | Footer link → `/privacy` (page not built; link 404s) | Needed before launch: board / legal |
| Terms of use text | Footer link → `/terms` (page not built) | Needed before launch: board / legal |
| Donation and refund policy (mistaken gifts, tax receipts; cancelling monthly gifts if those are added) | Footer link → `/donation-policy`, Donate page (page not built) | Needed before launch: board / treasurer |
| Accessibility statement (WCAG 2.2 AA commitment + contact for issues) | Footer link → `/accessibility` (page not built) | Needed: foundation to confirm contact person |
| **Stripe key for the Donate form.** Whoever owns the foundation's Stripe account creates a *restricted* key with only "Checkout Sessions: Write" (test mode for previews, live mode at launch) and sets it as `STRIPE_SECRET_KEY` in Vercel. Until then the live site shows one button to the Payment Link | `lib/stripe.ts` | **Needed before launch:** Stripe account owner |
| Stripe Dashboard: turn on email receipts and add the EIN and a tax-deductible line to them (the Donate and thank-you pages say "Stripe emails you a receipt") | Stripe Dashboard → receipts | Needed before launch: Stripe account owner |
| **Monthly giving: add it or not.** Needs Stripe's customer portal turned on so donors can cancel, and a cancellation line in the donation policy. Code change is small (a one-time/monthly choice + subscription checkout) | Donate page (`app/donate/_sections/DonateForm.tsx`) | **Board decision** |
| Optional: ask Stripe whether the foundation qualifies for its nonprofit discount on card fees | Stripe support | Optional: Stripe account owner |
| Confirm Donate headline and intro ("Help build the events center." / "Donations support the foundation's work and its plan to open…") | Donate header (`app/donate/_sections/DonateHeader.tsx`) | Drafted 2026-12-16; needs foundation review |
| Confirm "Where your gift goes" lines (lease a venue, save to buy, buy equipment; drafted from `objectiveStatement`) | Donate page (`app/donate/_sections/GiveSection.tsx`) | Drafted 2026-12-16; needs foundation review |
| Donate header photo caption: dog's name, titles, year (`dog-awards.jpg`) | Donate header (`app/donate/_sections/DonateHeader.tsx`) | Needed |
| Thank-you page: confirm share text ("I just gave to help build…") and photo caption: dog, handler, event, year (`pocket-pach.jpg`) | `app/donate/thank-you/page.tsx` | Drafted 2026-12-16; needs foundation review |
| State charitable-solicitation requirements: Nevada registration and any disclosure wording needed near Donate buttons | Donate page, footer | Ask the foundation's accountant or lawyer |

## Notes

- **Logo:** the current `public/lvk9f-logo.svg` is an auto-trace of the JPG
  (≈650 KB, ≈160 KB gzipped). Kept as-is by decision (2026-12-14). If the home
  page misses its 1 MB / LCP budget, the original vector file (AI/EPS/SVG/PDF)
  from the foundation's designer is the first fix.
