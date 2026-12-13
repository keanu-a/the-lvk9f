# CLAUDE.md — Las Vegas K-9 Foundation website

Rebuild of lasvegask9foundation.org as a Next.js site. Read this every session.
Details live in `docs/` — read those files when a task needs them, not all at once.

## PROJECT

- **Client:** Las Vegas K-9 Foundation, a 501(c)(3) building a venue where local dog clubs hold sporting events, exhibitions and classes
- **Primary goal:** donations toward the Las Vegas K-9 Educational and Events Center
- **Primary CTA:** "Donate" → `/donate` (always visible in the header, mobile too)
- **Audience:** first-time donors on phones, dog owners and competitors looking for events, local dog clubs
- **Aesthetic direction:** "community sports club" — energetic, warm, trustworthy, local
- **App location:** the Next.js app is in `client/`. Run all commands from there.
- **Docs:**
  - `docs/BRIEF.md` — pages, sections, content model, definition of done
  - `docs/DESIGN.md` — colors, fonts, components, photo style (source of truth for all UI)
  - `docs/moodboard.png` — visual references, explained in DESIGN.md
- **Content:** `client/content/` (JSON/MDX) and `client/public/images/`. Never invent copy,
  stats, names, dates or testimonials. If something is missing, add a `TODO(content): <what>`
  marker in the code and list it in `docs/CONTENT-TODO.md`.

## STACK

- Next.js (App Router) + TypeScript (strict) + Tailwind CSS v4
- Static generation by default; server routes only for forms and Stripe Checkout
- Images via `next/image` from `public/images/`; fonts via `next/font` (Bricolage Grotesque + Public Sans only)
- Hosting: Vercel (this branch builds as a preview; `main` is the live old site)
- Package manager: npm

## COMMANDS (from `client/`)

- `npm run dev` — local dev at localhost:3000
- `npm run build` — must pass with zero errors before any task is "done"
- `npm run lint` / `npm run typecheck`

## FILE STRUCTURE (inside `client/`)

- `app/` — routes; page-specific sections in `app/<route>/_sections/`
- `components/` — shared, reusable components (Button, EventCard, StatRow, Highlight, etc.)
- `content/` — `site.json`, `events.json`, `pages/*.mdx`
- `lib/` — helpers (event date filtering, Stripe server code)
- `public/images/` — `dogs/`, `events/`, `brand/`

## HOW TO WORK WITH ME

1. **Design first.** Before writing any UI code, use the `frontend-design` skill and read
   `docs/DESIGN.md` (and look at `docs/moodboard.png`). State the aesthetic direction in
   one sentence before you start. `docs/DESIGN.md` overrides any design skill's defaults:
   if a skill suggests a font, color or pattern that conflicts with it, follow DESIGN.md
   and mention the conflict.
2. **Plan, then build.** For anything bigger than one component, propose a short plan
   (files to touch, components to create) and wait for my OK.
3. **One page or piece at a time.** Finish it, then stop so I can review it in the browser.
4. **Use the tokens.** Colors, spacing, radii and type sizes come from the Tailwind theme.
   No hard-coded hex values or arbitrary `[13px]` values in components.
5. **Reuse before creating.** Check `components/` before making a new component.
6. **When done with a task:** run build + lint + typecheck, then summarize what changed
   and anything I should check visually. If Playwright is available, screenshot the page
   at 390px and 1440px and compare it against DESIGN.md before reporting.

## DESIGN RULES (anti-generic)

- No purple/blue gradients, glassmorphism, neon glows, emoji icons or paw-print clip art
- No Inter, Roboto, Arial or Lato
- Don't default to "hero + three identical icon cards + testimonial carousel + CTA band"
- No carousels or auto-rotating sliders
- No filler copy ("Empowering X through Y"). Headlines must be specific to this foundation.
- Pastel colors are backgrounds only — never text, never white text on pastels
- Donate is the only `butter` button on a page
- Motion is subtle (≤ 300 ms) and respects `prefers-reduced-motion`

## QUALITY BAR (every page)

- Mobile first; check 360, 768, 1280, 1440 px
- Lighthouse mobile: 95+ in all four categories; LCP < 2.0 s; CLS < 0.1; home page < 1 MB
- WCAG 2.2 AA: contrast per DESIGN.md, visible focus rings, 44 px tap targets,
  `header`/`nav`/`main`/`footer` landmarks, one `h1` per page, no skipped heading levels,
  alt text describing the action on every meaningful image, labels on every input,
  phone/email links with visible text (not icon-only)
- Every page has a unique `<title>`, meta description and Open Graph image
- `sitemap.ts`, `robots.ts`, Organization JSON-LD

## DON'T

- Never push, force-push, rebase, merge or reset. Commit only when I ask.
- Don't add dependencies without asking (each one is something I maintain on a care plan)
- Don't touch `.env*` files or commit secrets; Stripe keys are server-side only, test mode until launch
- Don't use `any`, `// @ts-ignore`, or disable lint rules to make errors go away
- Don't delete or rewrite content in `content/` unless asked
- The old Vite site lives on the `main` branch. Only read from it when I ask
  (e.g. `git show main:client/<path>`).