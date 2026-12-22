# DESIGN.md — Las Vegas K-9 Foundation

> Design source of truth. Claude Code: read this before writing any UI, together with
> the `frontend-design` skill. Use only the tokens defined here — no new colors,
> fonts or arbitrary values without asking.

## Direction

**"Community sports club."** The energy of a local athletics club with the warmth of
a dog park. Big action photos of dogs mid-run, bold confident headlines, numbers and
schedules you can scan in seconds.

- Mood: energetic, warm, trustworthy, local
- Not: corporate SaaS, cutesy pet store, cartoonish
- The logo's three pastel dogs are the brand's soul — use the pastels as **fields of
  color** (backgrounds, bands, photo frames, tags), never as text colors.

## Color

Sampled from the logo, plus two deep shades added so text and buttons pass WCAG AA.

| Token | Hex | Source | Use |
|---|---|---|---|
| `ink` | `#1C2A44` | added | Body text, headings, footer background |
| `brand` | `#2F5FC4` | deepened from logo ring | Links, secondary buttons, focus rings |
| `periwinkle` | `#6694F0` | logo ring + wordmark | Decorative only: rules, icons, large display shapes |
| `sky` | `#88D4F2` | blue dog | Section backgrounds, "Agility" tag |
| `butter` | `#F2D18F` | gold dog | **Donate CTA background** (with `ink` text), highlights |
| `salmon` | `#F4B5A3` | salmon dog | Section backgrounds, "Conformation" tag |
| `cream` | `#FBF7EF` | added | Page background (warmer than white) |
| `white` | `#FFFFFF` | — | Cards on cream |
| `iris` | `#B7C8F6` | added 2026-12-16, beside logo ring | **Sport tags only:** Rally |
| `rose` | `#F2B8CB` | added 2026-12-16, beside salmon | **Sport tags only:** Meet the Breeds |
| `mint` | `#9FDFC9` | added 2026-12-16, beside sky | **Sport tags only:** Canine Good Citizen |
| `sage` | `#C8DFA2` | added 2026-12-16, between butter and mint | **Sport tags only:** Barn Hunt |

**Contrast rules (checked):**
- `ink` on `cream`: 13.4:1 ✓ — default text
- `brand` on `cream`: 5.5:1 ✓ — links and small text OK
- `ink` on `butter`: 9.8:1 ✓ — the Donate button
- `ink` on `sky` / `salmon`: 8.6:1 / 8.2:1 ✓
- `ink` on `iris` / `rose` / `mint` / `sage`: 8.6:1 / 8.5:1 / 9.5:1 / 9.9:1 ✓ (tag pastels; never section backgrounds)
- `white` on `brand`: 5.9:1 ✓ — secondary buttons
- ✗ `periwinkle` on white is 2.9:1 — **never** use it for text (the current site's blue
  is this color, which is part of why it fails contrast)
- ✗ White text on any pastel fails — always `ink` on pastels

**Donate is the only `butter` button on the page.** Everything else is `brand` or outline.

## Typography

| Role | Font | Weight | Notes |
|---|---|---|---|
| Display & headings | Bricolage Grotesque | 700–800 | Sporty, characterful; tighten tracking -0.02em on h1/h2 |
| Body & UI | Public Sans | 400, 600 | Highly legible, neutral, pairs well |
| Numbers (stats, dates) | Bricolage Grotesque | 800 | `font-variant-numeric: tabular-nums` in tables and event dates |

Load both with `next/font/google` (self-hosted, `display: swap`). Never Lato, Inter, Roboto.

**Type scale (mobile → desktop):**

| Token | Mobile | Desktop | Use |
|---|---|---|---|
| `display` | 40px / 1.05 | 72px / 1.0 | Home hero only |
| `h1` | 34px / 1.1 | 56px / 1.05 | Page titles |
| `h2` | 28px / 1.15 | 40px / 1.1 | Section titles |
| `h3` | 20px / 1.3 | 24px / 1.3 | Card titles, event names |
| `body-lg` | 18px / 1.6 | 20px / 1.6 | Lead paragraphs |
| `body` | 16px / 1.6 | 17px / 1.6 | Default |
| `small` | 14px / 1.5 | 14px / 1.5 | Captions, meta (never smaller) |

Line length: 60–75 characters for body copy (`max-w-prose`).

## Space, shape, depth

- Spacing scale: Tailwind default (4px base). Section padding: `py-16` mobile, `py-24` desktop.
- Container: max 1200px, `px-5` mobile, `px-8` desktop.
- Radius: `12px` cards and images, `999px` buttons and tags. One radius system — don't mix in sharp corners.
- Shadows: almost none. Separate surfaces with color (`white` card on `cream`, pastel bands) instead of drop shadows.
- Borders: 2px `ink` at 10% opacity when needed.

## Imagery

- Real photos of the foundation's dogs and events only. No stock photos, no illustrations.
- Prefer action: dogs mid-jump, mid-tunnel, running. Faces and eye contact for About.
- Captions name the dog and event ("Kirby, Gamblers Agility trial, 2025").
- **Signature move: rounded photo on a pastel field.** Key photos are cropped into one large soft shape and placed on a `sky` / `butter` / `salmon` section background (see moodboard: Ronald McDonald House, Kinder Ground). This echoes the overlapping dogs in the logo.
  - One shape language only: a large circle crop, or a rectangle with one oversized corner radius (`rounded-[48px]` on one side, 12px on the others). No blobs, hearts or random organic shapes.
  - The photo may bleed off the section edge on desktop (right side), and sits full-width above the text on mobile.
  - Use it on the home hero, About intro and Donate header, plus at most one more per page. Other images are plain 12px-radius crops.
- All images through `next/image` with explicit `sizes`; hero `priority`; AVIF/WebP.
- Logo: `public/lvk9f-logo.svg`, cropped to a circle (its white background shows as a white disc). 96px in both header and footer, at every width. **Never ship the JPG logo.** Header shows the badge only, no name text beside it.

## Components

- **Button / primary (Donate):** `butter` bg, `ink` text, 600 weight, pill, 48px tall, subtle darken on hover.
- **Button / secondary:** `brand` bg, `white` text. **Outline:** 2px `ink` border, transparent.
- **Event card:** date block on the left (big day number in display font, month above), then event name (h3), host club, city, sport tag, "Details" link. Past events hidden automatically.
- **Event card, Events page** (added 2026-12-16): the card above plus time, "Foundation event" badge (`ink` pill, `cream` text: the one dark tag, so it never reads as a sport), description, and actions: "More info" (outbound, small ↗ icon), "Directions" (Google Maps, when there's an address), "Add to calendar" (native disclosure: Google Calendar with its icon, or .ics). Optional poster/photo as a 3:4 thumbnail on the right that opens full size. Past events: the same `white` card without Directions or Add to calendar (changed 2026-12-21). Home page cards stay short and link to `/events#<id>`.
- **Event calendar** (added 2026-12-16): one month per view on a `white` card, Sunday-first, round 44px+ day cells. A day with events is filled with its sport's tag color (split when two sports share a day) and links to the event; past days use the same color at 35%. Today has a 2px `ink` ring. On phones the card drops its side padding so seven 44px days fit at 360px.
- **Event tabs** (added 2026-12-21): "Upcoming" and "Past events" directly above the event list (beside the calendar on desktop, below it on phones). `h3` display type, no counts, on a 2px `ink`/10 rule; the open tab has a 4px `ink` bar. Text tabs, not pills, so they don't read as part of the host filter. The filter's counts follow the open tab.
- **Sport tag:** pill, pastel background, `ink` text, `small` size. One color per sport, never shared (changed 2026-12-16): Agility = `sky`, Conformation = `salmon`, Obedience = `butter`, Rally = `iris`, Meet the Breeds = `rose`, Canine Good Citizen = `mint`, Barn Hunt = `sage`. Any other sport = `white` with border.
- **Highlight:** `butter` bar behind 1–3 key words of a headline (`box-decoration-break: clone`, padding 0 0.15em, text stays `ink`). Max one highlighted phrase per page; never on body text. Example: "A home for **Las Vegas dog sports**."
- **Stat row (impact strip):** 3 stats side by side (stacked on mobile). Big number in display 800 at `h1` size, a one-line bold label, then one short sentence in `small`. No icons. Numbers come from `content/site.json`.
- **Goal CTA:** where the facility campaign is mentioned, the Donate button text names the goal ("Help build the events center"), not just "Donate". The nav button stays "Donate".
- **Facility progress bar:** `cream` track, `butter` fill, amount raised and goal in tabular numbers above it.
- **Nav:** logo left, links right, Donate button always visible (also on mobile, next to the menu button).
- **External links** (added 2026-12-21): every link to another website opens in a new tab and says so to screen readers. Use `TextLink` or `ExternalLink`, never a plain `<a>`. Email, phone and file links stay in the same tab, as does the redirect to Stripe Checkout.
- **Footer:** `ink` background, `cream` text. 3 columns: mission line + 501(c)(3)/EIN; Explore (page links); Contact (phone and email with text labels). No newsletter. Donate button repeated. Small copyright row below.

## Motion

- **One load moment per page, nothing on scroll** (changed 2026-12-15). On the home page,
  the hero headline's `butter` highlight bar draws in left → right (250ms ease-out,
  CSS only). Never animate the opacity or position of the hero photo or headline text
  (it delays LCP). No scroll-triggered reveals: a fade-and-rise on every section reads
  as templated and needs client JS.
- Buttons and links: 250ms ease-out fade on hover (`transition-fade` utility: color, background, border, underline color, filter). Underlines fade in rather than appear.
- Blue text links (`TextLink`) (added 2026-12-16): on hover and keyboard focus the underline sweeps: it closes to the right, then reopens from the left (`link-sweep`, **400ms** ease-in-out, once per hover; second approved exception to the 300ms limit, 2026-12-16). The underline is visible again while the pointer rests on the link.
- Mobile menu (**exception to the 300ms limit**, approved 2026-12-14): panel fades in from the top (200ms); links fade in while rising 12px into place (300ms each, 75ms stagger, ≈525ms total); the menu icon's two bars cross into an X (250ms). Closing fades everything out together, with no stagger (`transition-reveal` utility). Don't extend these exceptions to other components.
- Events calendar (added 2026-12-16): hovering or keyboard-focusing a day with an event lifts every day of that event together (a multi-day trial reads as one event): 110% scale and a 2px `ink` ring, 200ms ease-out.
- No parallax, no auto-rotating carousels.
- Everything off under `prefers-reduced-motion: reduce`.

## Don't

- No purple/blue gradients, glassmorphism, neon glows, emoji icons, paw-print clip art
- No "hero + three identical icon cards + CTA band" layout as the default
- No pastel text, no white text on pastels
- No filler copy — use `content/` or leave a `TODO(content):` marker

## Tailwind v4 theme

```css
@theme {
  --color-ink: #1C2A44;
  --color-brand: #2F5FC4;
  --color-periwinkle: #6694F0;
  --color-sky: #88D4F2;
  --color-butter: #F2D18F;
  --color-salmon: #F4B5A3;
  --color-cream: #FBF7EF;

  /* Sport tags only */
  --color-iris: #B7C8F6;
  --color-rose: #F2B8CB;
  --color-mint: #9FDFC9;
  --color-sage: #C8DFA2;

  --font-display: var(--font-bricolage), system-ui, sans-serif;
  --font-sans: var(--font-public-sans), system-ui, sans-serif;

  --radius-card: 12px;
  --radius-shape: 48px; /* signature photo's oversized corner: rounded-tl-shape */
}
```

## References (mood board)

Image: `docs/moodboard.png`. Take only what's listed for each — none of these sites'
fonts or colors.

| Reference | Take | Leave |
|---|---|---|
| Kinder Ground (home) | Warm cream background, large shaped photo beside the headline, goal-driven pill CTA | Their serif headline font, green palette |
| Ronald McDonald House (home) | Pastel section background, heavy rounded headline, photo cropped into a big curve that bleeds off the edge | Lavender/red palette |
| The Humane League (hero) | Highlight bars behind key headline words | Carousel, uppercase shouting, angry tone, diagonal photo edges |
| The Humane League (impact) | Row of 3 big stats with bold label + one sentence | Icons above the numbers, dark split panel |
| Westminster Kennel Club | Dog sport presented as an occasion: dog front and center, clear "Get tickets" action on events | Formal serif, purple and gold, luxury tone |
| Global Citizen (footer) | Grouped, well-labeled footer columns | Pure black, mega-menu size |

- TODO(mood board): add one sports / race / rec-league reference for event pages and schedules