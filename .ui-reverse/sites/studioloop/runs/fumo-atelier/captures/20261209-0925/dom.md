# DOM & Behavior Notes — Studio Loop homepage

Captured 2026-12-09 with Playwright (Chromium), desktop 1440×900, mobile 390×844.
Evidence levels: `observed` = read from DOM/computed style or screenshot; `inferred` = behavior hypothesis from patterns; `unknown` = not verified.

## Global

- `html.lenis`, body background `#F7F6F0`; body font `neoFormaSans` (custom Next.js font module).
- Header `fixed inset-x-0 top-0 z-50`, transform hides on scroll down (`translateY(-100%)`), 350ms ease-out; logo is an SVG wordmark, color driven by section (`data-header-invert`).
- Fixed grain overlay: `pointer-events-none fixed inset-0 z-40`, `background-image:url(FV20.webp)`, `bg-cover`, `opacity-.2`, `mix-blend-multiply`.
- Fixed custom loop doodle: `pointer-events-none fixed left-0 top-0 z-50` (120×50) containing a 558×233 hand-drawn "loop" SVG; scale(0) at rest in our capture. Role unknown; observed but not promoted to a signature moment.
- Main has `margin-bottom` equal to footer height (desktop) so the fixed footer is revealed at the end.
- Meta bars use 13–14.45px uppercase, tracking, `[ from brasil to everywhere ]` set in serif italic.

## 1. Hero

- `section` height `100dvh`, background `#2c180f`; overflow hidden.
- Background Lottie SVG 1920×1080 with a large orange (#FE3D06) looping scribble animation.
- 3D still-life objects are separate `object-contain` images (`hero/1.webp`, `4.webp`, `chair.webp`, `6.webp`, `5.webp`, `luminaria-on.png`, `shirt.webp`, `2.webp`) placed on a diagonal conveyor.
- Measured transforms at t0 and t+2.5s: each object advances ~858px along the strip (3 × 285px), constant speed; each object rotated further by ~28° per step; strip vector ≈ (285, 195)px per object. Continuous auto-marquee, no user input needed (observed).
- Floating type fragments at left/right (`[studio]`, `and culture.`) sit over the strip; exact DOM ownership unknown (likely part of artwork/Lottie).
- Header/meta: `CREATIVITY AS A SERVICE`, `[ FROM BRASIL TO EVERYWHERE ]`, `2026`.
- No visible CTA in the hero; nav is the exit.

## 2. Services index

- Dark section `#2c180f`; five rows with scratchy divider SVG (`services/divider-line.svg`, h=4px).
- Desktop rows are 12-col grid, 64px type / 106.2px line-height / -1.9px tracking. Each row alternates indentation: 01 left (col 2/13), 02 centre (col 5/13), 03 right (col 7/13), 04 left, 05 right.
- Number: 24px bold uppercase, right-aligned before title.
- Type mixing: sans + serif italic spans + underline inside a title (`Content`, `g`, `Motion`, `AI`, `Events`).
- Active row follows scroll position, not hover: at scrollY 950 → Design; 1300 → AI Video; 1600 → Live Events (observed). Active title `#F6F5EE`, active number `#BFBEF5`, inactive `#63544B`; transition-colors 500ms.
- Mobile rows: full-width stack, 32px titles, alternating indentation via grid-column-start; same scroll spotlight.

## 3. Who we are / annotated manifesto

- Paper section `#F7F6F0`; desktop statement 40px / 65px line-height; mobile 26px.
- First sentence dark `#2b190f`; second sentence `rgba(0,0,0,.33)`; serif italic emphasis (`creative needs`); one serif word in a sans sentence (`audiovisual`).
- 21 SVG circles (`data-hero-dot`) overlaid at scattered coordinates; fill `#FE3D06`, radius 10.09 in a 841.89×595.28 viewBox, with transparent hit circles radius 22.2. Dots scale via inline transform (JS), no CSS animation observed; likely entrance/scroll pop (inferred).
- Label `[ Who we are ]`, 14px; link `Meet the studio` with relay underline.

## 4. Work gallery (pinned filmstrip)

- Desktop `section` has `pin-spacer` height 5760px and a pinned container 900px; GSAP ScrollTrigger.
- Container is a horizontal flex track (`width:max-content`, padding 40px 32px 0, gap via margins). 9 projects.
- Each project: `min-width: clamp(80px,10.4vw,200px)` (150px at 1440), full height; label 500 1.4vw/1.8vw sans, rotated `-90deg`, anchored bottom-left; media `aspect-ratio:5/8`, height calc(100% - 16px), border-radius .6vw, margin `0 1.3vw 16px 3vw`.
- Only active project shows media (`:not(.on) .media {display:none}`); inactive color `rgba(43,25,15,.3)`; active `#2b190f`.
- Track translates horizontally as scroll progresses; active project becomes the one whose media appears. Labels visible across the page bottom, rotated.
- Mobile: separate pinned section 5194px; vertical stack; active project label 24px/70px + 5/8 media, inactive label dimmed and media hidden; previous/next labels visible above/below the stage.

## 5. Client logo marquee

- Five logos per set, duplicated set(s) in a track; CSS animation `ClientsMarquee-scroll 46s linear infinite`; opacity .38; logos 30–38px tall; gap 56px mobile / 100px desktop.

## 6. CTA + newsletter

- Desktop section aspect-ratio 1402/1156.45, internally scaled stage 1402×1270 (scale .813 at 1440).
- Headline at 102.5px / 1.02 / -2.6px: `Let's` (bold sans) `make` (sans with drawing underline) `something` (serif italic-ish) `worth` + a 1500×344 Lottie of a hand-scrawled orange word (read as "looping").
- Lines reveal via `data-cta-reveal-line` inside clip-path wrappers; underline scale on scroll; halftone circle `mask-group.svg` opacity .5 behind.
- Stop-motion stickers: notebook (video → canvas, `notebook-stacked.mp4`) and eye doodle (`cta-stopmotion-eye`), both animated/looping.
- Secondary link: `Your next project starts looping here`.
- Newsletter: torn-paper blob card (SVG bg), orange starburst `newsletter-spark.svg`, email field + arrow submit; desktop 24px copy / 15px mobile.
- Mobile CTA 47px text; same composition scaled.

## 7. Footer

- Desktop footer `fixed bottom-0 z-0`, height 900px; dark `#2b190f`; page content ends above it.
- Mobile footer normal flow with scarf/scallop top edge (paper-colored scallop cut).
- Five print/photo artifacts (425×311, radius 9px) rotated -29.85°, -16.42°, 0°, 16.26°, 32.52°, each with large shadow `-26px 44px 45px rgba(0,0,0,.49)`; scaled composition 1402×1060.
- Contact email + WhatsApp with icon labels; `Get first access...` + `Join the loop` button (opens a full-screen modal, z-1200); meta ruler `STUDIO LOOP / STORIES.SYSTEMS.INTERNET / [FROM BRASIL TO EVERYWHERE] / 2026`; privacy/cookies.
- A `Join the loop` modal exists (fixed z-1200) with newsletter/contact form; not analyzed in depth (out of scope for single-page recreation).

## Mobile navigation

- Hamburger button opens a full-screen dark menu (`#37383?`, observed dark grey) with oversized lowercase links alternating sans / serif italic and colors: work (lilac), about (cream serif italic), careers (orange), blog (lilac), contact (orange serif italic).
- Close button same circle; main content remains behind (accessibility/focus trap not verified).

## Accessibility observations / reference flaws

- No `prefers-reduced-motion` media queries found in accessible stylesheets.
- Hero images have empty alt and decorative-looking compositions; the orange loop Lottie has no accessible name.
- Work gallery interaction is scroll-driven; gallery labels are links but the media has no text alternative in view.
- Custom loop doodle element at z-50 has no clear trigger in our capture.
- Mobile menu and footer modal focus trapping not verified.
