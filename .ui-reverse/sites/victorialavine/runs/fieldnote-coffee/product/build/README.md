# Fieldnote Coffee — build

Standalone single-page build. Open `index.html` directly, or serve this folder:

```bash
python -m http.server 8123 --directory .
```

## Files

- `index.html` — semantic structure, inline SVG illustrations, bilingual copy hooks
- `tokens.css` — design tokens (canonical copy in `../design/tokens.css`)
- `tailwind.css` — built Tailwind v4 CSS (preflight + theme + used utilities)
- `styles.css` — paper world, layout, signature moments, responsive + reduced-motion
- `main.js` — i18n, drag, tabs, form states, mobile navigation
- `src/tailwind.css` — Tailwind source used to rebuild `tailwind.css`
- `favicon.svg` / `favicon.ico` — brand mark

## Rebuild Tailwind

```bash
npm init -y
npm install tailwindcss @tailwindcss/cli --no-audit --no-fund
npx @tailwindcss/cli -i ./src/tailwind.css -o ./tailwind.css --minify
```

## Dependencies

- Google Fonts: Fraunces, Work Sans, IBM Plex Mono, Caveat, Noto Sans/Serif SC
- No JS framework, no drag library, no build step required to view the page.
- The subscription form is a demo: it validates locally and simulates a short loading state, but sends no request.
