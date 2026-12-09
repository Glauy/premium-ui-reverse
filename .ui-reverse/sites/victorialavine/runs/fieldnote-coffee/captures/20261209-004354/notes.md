# Capture Notes — Victoria Lavine

- URL: https://www.victorialavine.com/
- Captured: 2026-12-09 00:43 +08:00
- Viewport: 929 × 869 (desktop, DPR 1)
- Page height: 7845 px
- Tool: Playwright MCP

## Site character

A romance / romcom author brand site built as a playful scrapbook desk:
lined paper, pink and cream surfaces, hand-drawn display type, script
accents, polaroids, washi tape, torn-paper cards, stickers, and long
marquee ribbons.

## Signature moments observed

1. **Draggable hero sticker field** — 6 stickers around the central polaroid
   and name. Free drag, `grab` / `grabbing` cursors, no visible bounds,
   position persists after drop. Each sticker enters with a 0.6 s rotation
   to its own angle. Hover peels it: deeper shadow, rotate 6°, translateY(-8px),
   scale 1.05, springy cubic-bezier(.34, 1.56, .64, 1).
2. **Marquee ribbons** — repeated text, long-duration linear infinite motion,
   rotated ribbons used as section dividers and social proof.
3. **Scrapbook artifact hover** — polaroids straighten and scale, book covers
   rotate and scale, torn-paper cards lift and tilt.
4. **Layered paper composition** — lined-paper background, tape, torn edges,
   polaroid stacks, sticker collage, swash / script typography.
5. **Book cover presentation** — angled covers with a deep layered shadow;
   hover rotates and scales while the inner cover stays slightly tilted.

## Preserve / adapt / replace (initial hypothesis)

- **Preserve:** direct manipulation, grab / peel / spring feel, marquee pacing,
  layered paper logic, artifact hover physics.
- **Adapt:** section order and content roles for the new product.
- **Replace:** author / books / romance copy, pink-purple palette, sticker artwork.

## Reference flaws not to copy

- No `prefers-reduced-motion` fallback.
- No `touch-action` handling for the draggable stickers.
- Draggable stickers are not keyboard accessible.
- Free drag can cover the central name or copy; the new implementation should
  constrain or reset the play field.

## Next step

Run Phase 0 product context, then the full 8-dimension dissection and the
signature experience inventory. Do not mark the case `analyzed` until the
Chinese report exists.
