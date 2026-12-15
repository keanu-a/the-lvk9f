# CONTENT-TODO.md

Content the site needs from the foundation. Each item has a matching
`TODO(content):` marker in the code. Remove an item once it's filled in.

| Item | Where it's used | Status |
|---|---|---|
| One-line mission statement | Footer, home hero, `content/site.json` → `missionLine` | Needed |
| EIN | Footer, Donate page tax note, `content/site.json` → `ein` | Needed |
| Social media profile URLs | Footer, `content/site.json` → `social` | Needed |
| Logo: original vector file (optional) | Header, footer (`public/lvk9f-logo.svg`) | Using current file; see note |

## Notes

- **Logo:** the current `public/lvk9f-logo.svg` is an auto-trace of the JPG
  (≈650 KB, ≈160 KB gzipped). Kept as-is by decision (2026-12-14). If the home
  page misses its 1 MB / LCP budget, the original vector file (AI/EPS/SVG/PDF)
  from the foundation's designer is the first fix.
