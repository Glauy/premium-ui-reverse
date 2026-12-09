# FUMO — Olfactory Atelier

A bilingual single-page build for the FUMO scent atelier, created as the diverged product of the `studioloop / fumo-atelier` run.

## Open

Serve this folder over HTTP (Google Fonts and local assets need normal origin):

```bash
python -m http.server 8123
# http://localhost:8123
```

Opening `index.html` directly also works in most browsers; if fonts do not load, use the local server.

## Files

- `index.html` — semantic structure, all copy, inline SVG objects and artwork
- `tokens.css` — color, type, spacing, motion and interaction tokens
- `styles.css` — layout, components, responsive behavior, reduced-motion fallback
- `main.js` — i18n, header, menu, conveyor drag, spotlight, fieldwork rail, CTA, newsletter
- `tailwind.css` — reset/utilities base (from the project's existing Tailwind v4 output)
- `favicon.svg` — loop mark

No external images or videos. All visual matter is CSS/SVG. Google Fonts is the only network dependency: Archivo, Instrument Serif, IBM Plex Mono, Noto Sans SC, Noto Serif SC.

## Interaction map

| Where | What |
|---|---|
| Header | Hide on scroll down / show on scroll up; color inversion by section; EN/中 switch persisted in `localStorage` |
| Hero | Auto-scrolling diagonal object rail; drag horizontally to stir; no vertical scroll capture; reduced motion stops auto movement |
| Cabinet | Scroll-driven spotlight; hover/focus/tap also selects a direction; enquiry links |
| Atelier | Annotated manifesto with staggered dots; three process notes |
| Fieldwork | Sticky six-project rail; click, tap or keyboard (arrows/Home/End) to move; mobile 01–06 index |
| CTA | Line reveal, drawn “lingering” scribble, halftone aura, newsletter validation and success state |
| Footer | Fixed reveal on desktop; print fan with hover straighten; journal button focuses the newsletter |

## Accessibility / fallbacks

- Skip link, semantic landmarks, visible focus rings, `aria-live` form status.
- Menu uses `role="dialog"`, focus trap, Esc and focus return.
- `prefers-reduced-motion`: conveyor stops, marquee stops, fieldwork becomes a static six-card grid, CTA and dots render complete, pins removed.
- Mobile: no fixed footer; fieldwork card stays sticky with a numeric index; no hover-only behavior.

## Known gaps

- Forms are client-side demos; no backend.
- Email, phone and address are fictional.
- Google Fonts is required for the intended typography; system CJK fallbacks are declared.
- Tested in Chromium at 1440×900 and 390×844. Touch drag was tested with synthetic pointer events; real-device feel should be re-checked.

## Provenance

- Source site: https://www.studioloop.com.br/ (Studio Loop)
- Run: `.ui-reverse/sites/studioloop/runs/fumo-atelier/`
- Model / agent: deepseek-v4.1-flash / opencode
- Variant: A · Prompt version: v1
- Analysis date: 2026-12-09
