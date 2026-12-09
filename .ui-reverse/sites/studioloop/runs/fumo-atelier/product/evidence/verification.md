# Verification — FUMO build

- Run: `studioloop / fumo-atelier`
- Date: 2026-12-09
- Build path: `product/build/`
- Served at `http://localhost:8123/` via `python -m http.server`
- Browser: Chromium via Playwright MCP
- Desktop: 1440×900 · Mobile: 390×844

## Result summary

| Check | Result |
|---|---|
| Console errors | 0 |
| Console warnings | 0 |
| Page-level horizontal overflow | None (scrollWidth 1425 at 1440; 390 at 390) |
| Network failures | 0; all local files and Google Fonts 200 |
| i18n keys | 112 / 112 present in both EN and ZH |
| Duplicate IDs | 0 |
| Form invalid state | pass (`aria-invalid="true"`, error message) |
| Form success state | pass (success message, input cleared) |
| Mobile menu | pass (opens, focus moves to close, Tab trap, Esc closes, focus returns) |
| Drag conveyor | pass (synthetic pointer drag changed offset; resumes auto) |
| Fieldwork rail click | pass (label 04 → card 04, copy updates) |
| Fieldwork mobile index | pass (active 06 reflects current card) |
| Header hide/show + inversion | pass (scroll up shows header; section theme sets paper/ink) |
| Reduced motion | pass (no auto conveyor, marquee static, fieldwork 6-card grid) |

## Evidence index

| File | State |
|---|---|
| `screenshots/desktop-01-hero-en.png` | Hero, auto conveyor, English |
| `screenshots/desktop-02-cabinet-en.png` | Cabinet spotlight, active 01 |
| `screenshots/desktop-03-manifesto-en.png` | Annotated manifesto + process |
| `screenshots/desktop-04-fieldwork-01-en.png` | Fieldwork active 01 |
| `screenshots/desktop-05-fieldwork-04-en.png` | Fieldwork active 04 (click) |
| `screenshots/desktop-06-cta-en.png` | CTA + newsletter, clean reveal |
| `screenshots/desktop-07-newsletter-success-en.png` | Newsletter success |
| `screenshots/desktop-08-footer-en.png` | Print fan footer, fixed reveal |
| `screenshots/desktop-09-hero-zh.png` | Hero Chinese |
| `screenshots/desktop-10-reduced-fieldwork.png` | Reduced motion static six-card grid |
| `screenshots/mobile-01-hero-zh.png` | Mobile hero Chinese |
| `screenshots/mobile-02-cabinet-zh.png` | Mobile cabinet, spotlight 02 |
| `screenshots/mobile-03-manifesto-zh.png` | Mobile manifesto + process |
| `screenshots/mobile-04-fieldwork-zh.png` | Mobile fieldwork + 01–06 index |
| `screenshots/mobile-05-cta-zh.png` | Mobile CTA |
| `screenshots/mobile-06-footer-zh.png` | Mobile footer + scallop + 3 prints |
| `screenshots/mobile-07-menu-zh.png` | Full-screen menu |

## Console / network

- `console.txt`: `Total messages: 0 (Errors: 0, Warnings: 0)`.
- `network.txt`: all HTML, CSS, JS, favicon and Google Fonts requests returned 200. No image/video requests because the build is CSS/SVG only.

## Interaction notes

- The hero conveyor uses 4 duplicate sets (32 SVG objects) and cycles one set width; drag horizontally to stir. This avoids the empty phase a 2-set rail would have at loop wrap.
- Fieldwork uses CSS sticky + scroll progress; the active project and rail highlight update on scroll; labels, mobile index, and prev/next map to scroll positions.
- Header colour inversion is driven by `data-theme` sections; fixed footer is dark and is included.
- Menu uses a focus trap and returns focus; body scroll locked.
- Form validation is local; success is demonstrative.

## Reduced motion verification

Emulated `prefers-reduced-motion: reduce` at 1440×900:
- `.fw` height collapses to 960px (static grid); all six `.specimen` elements are `position: relative`, `opacity: 1`.
- Conveyor transform stops; marquee animation off; CTA lines and scribble complete; dot field static.
- Footer stays in flow on mobile; desktop fixed footer still reveals because it is layout, not motion.

## Known gaps

- Real touch hardware not tested; synthetic pointer events used.
- Google Fonts network dependency; system fallbacks declared.
- Fictional contact details and demo form; no backend.
- No Safari/Firefox screenshot pass in this run.
