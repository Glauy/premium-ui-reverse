# Mechanism Translation Map — FUMO

| # | Reference moment | FUMO moment | Where | User action | Feedback | Fallback |
|---|---|---|---|---|---|---|
| 1 | Diagonal still-life conveyor with orange loop | Diagonal scent-object conveyor + sap smoke ring | Hero | Watch; drag to stir | Objects drift; drag scrubs rail; release resumes | Reduced motion: static diagonal composition; drag still works |
| 2 | Scroll spotlight services | Cabinet: five scent directions lit by scroll | Cabinet | Scroll; hover/focus; tap | One row = paper/sap; others 38%; notes line appears; progress cue | Reduced: instant swap, no transitions |
| 3 | Annotated manifesto dots | Sap dot field + margin notes | Atelier | Read/scroll | Dots pop in staggered; 4 notes in margins; serif emphasis | Reduced: static dots; fewer on mobile |
| 4 | Pinned work filmstrip | Fieldwork: 6 commissioned scents on a rail | Fieldwork | Scroll; click label; arrow keys | Active label ink; blotter card crossfades; counter and caption update | Reduced: static six-card grid |
| 5 | CTA line reveal + scribble word + stickers | "worth lingering." + hand-drawn lingering + blotter/nose stickers | CTA | Scroll into view; submit email | Lines rise; underline and scribble draw; stickers float; form validates | Reduced: all visible; no float |
| 6 | Print fan footer + scallop | Five FUMO print artifacts fan + scalloped edge | Footer | Hover/focus a print | Print lifts and straightens; shadow deepens | Reduced: no rotate/translate; mobile: 3 prints, normal flow |
| 7 | Client logo marquee | Raw material names marquee | Between Fieldwork and CTA | Ambient; hover pause | Continuous low-opacity type | Reduced: static wrapped row, no animation |
| 8 | Full-screen type menu | Full-screen FUMO type menu | Mobile nav | Tap menu | Dark poster; alternating type/color; language toggle | Reduced: instant open |
| 9 | Header hide/show + invert | Same with EN/中 toggle | Global | Scroll; toggle language | Header hides down, shows up; colors invert; toggle updates | Reduced: no hide |

## Bilingual behavior

- Initial locale: `navigator.language` begins with `zh` → Chinese; otherwise English.
- Toggle in header + mobile menu; persisted in `localStorage` key `fumo-locale`.
- All meaningful copy carries `data-i18n`; `document.documentElement.lang` updates; page `<title>` and meta description update.
- Display typography: English uses Archivo/Instrument Serif; Chinese falls back to Noto Sans SC / Noto Serif SC with reduced tracking and slightly larger line-height.

## Accessibility contract

- One `<h1>`; sections labelled by headings.
- Skip link; visible focus rings; keyboard rail controls (left/right/Home/End); menu focus trap + Esc; form label + error + success live region.
- Decorative elements `aria-hidden="true"` (objects, dots, stickers, marquee duplicates).
- Motion: `prefers-reduced-motion` disables auto conveyor, marquee, float, draw, pin transitions; static fieldwork grid.
- Touch: drag only initiates on horizontal intent; vertical scroll remains native; rail labels are tappable.
