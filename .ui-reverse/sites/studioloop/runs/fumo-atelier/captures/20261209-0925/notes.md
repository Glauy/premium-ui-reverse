# Capture notes — Studio Loop

## What was observed directly

- Hero: diagonal still-life conveyor with ~285px/s constant movement; orange Lottie loop behind; floating fragments of type; dark brown field; no CTA.
- Services: five huge alternating rows; single active row follows scroll position; scratch dividers; serif/italic/underline inside sans headlines.
- Manifesto: black statement + 33% grey continuation + scattered orange dots; one serif italic emphasis; "Meet the studio" link.
- Work: pinned horizontal filmstrip; rotated project names; only active project shows a tall 5:8 media card; media changes with vertical scroll; 9 projects.
- Logo marquee: low-opacity client logos, 46s linear loop.
- CTA: oversized line-revealed headline with a hand-scrawled orange word, halftone halo, stop-motion stickers, torn-paper newsletter card.
- Footer: fixed reveal on desktop, scalloped top on mobile, five rotated printed artifacts fanned like a portfolio spread.
- Mobile: menu becomes a full-screen typographic poster; services/work keep the same mechanics but stacked; the CTA and newsletter compress.

## Inferred (not verified)

- Scroll spotlight uses a viewport-center trigger rather than pointer hover; hovering a service row in Playwright did not change active colors (observed), while scrolling did (observed). Implementation could be IntersectionObserver or scroll progress.
- Dot field is likely animated on entrance/scroll (inline transform scale changes are present; no CSS animation found).
- The fixed hand-drawn loop element (120×50) may be an intro/micro-interaction; its scale was 0 in all our tests. Not treated as a signature moment.
- Footer modal focus management and mobile menu focus trap are unknown.

## Reference flaws we should not copy

- No reduced-motion handling anywhere.
- Hero artwork has no accessible names; labels like "and culture." are baked into artwork.
- Work gallery hides inactive media entirely; there is no text alternative/summary for each project's media.
- Mobile viewport meta disables user scaling (`maximum-scale=1, user-scalable=no`).
- Custom cursor-ish element has no obvious trigger/instruction.

## Timings / performance notes

- Very heavy media: multiple large WebP frames, Lottie JSON, MP4-to-canvas stop-motion, GSAP + Lenis + React/Next. Our recreation deliberately uses CSS/SVG-only objects and a single rAF loop to keep the same feel at a fraction of the weight.
- Google Fonts is not used on the reference (self-hosted custom fonts). Our build uses Google Fonts as the practical equivalent.
