# 03 Signature Experience Inventory — Victoria Lavine

| ID | Pattern | Location | Trigger | Feedback / Behavior | Timing / Easing | Purpose | Implementation hint | Decision |
|---|---|---|---|---|---|---|---|---|
| S1 | Draggable sticker field | Hero | Pointer drag | 6 stickers move freely; grab/grabbing; position persists after drop | Drag follows pointer; hover 0.3s spring | Makes the author page feel like a playable scrapbook; gives the visitor something to touch | `react-draggable` or pointer events; constrain play field | Preserve |
| S2 | Sticker peel hover | Hero stickers | Hover | Deeper shadow, rotate 6°, translateY(-8px), scale 1.05 | 0.3s cubic-bezier(.34,1.56,.64,1) | Physical paper feel; rewards exploration | CSS hover transform + drop-shadow | Preserve |
| S3 | Sticker entrance rotation | Hero stickers | Page load | Each sticker rotates from 0 to its own angle | 0.6s ease-out forwards | Creates a hand-placed, imperfect collage feel | CSS keyframe with per-item custom property | Preserve |
| S4 | Marquee ribbon | Books / About / Events / Contact | Continuous | Repeated text scrolls horizontally; duplicated content for loop | Long linear infinite; durations vary by content length | Section divider, social proof, rhythm | Duplicate track; `translateX(-50%)` keyframe | Preserve |
| S5 | Polaroid hover | Hero / About | Hover | Frame straightens and scales slightly; shadow deepens | 0.3s ease-in-out | Makes the photo feel picked up from the desk | CSS transform + shadow | Preserve |
| S6 | Torn-paper card hover | Events / Contact / Newsletter | Hover | Card lifts, tilts 1°, scales 1.05; shadow deepens | 0.3s ease-in-out | Paper artifact affordance | CSS filter/rotate/scale | Preserve |
| S7 | Book cover hover | Books | Hover | Cover rotates 2°, scales 1.05; inner cover stays tilted; layered shadow | 0.3s | Makes the book object feel tangible | Group hover + layered box-shadow | Preserve |
| S8 | Nav underline | Header | Hover | Pink underline grows from 0 to 100% | 0.3s | Lightweight orientation feedback | Pseudo-element width transition | Adapt |
| S9 | Lined-paper + collage system | Whole page | Static | Ruled paper, tape, torn edges, stickers, swash type | — | Unifies the scrapbook world | Background gradients + decorative assets | Preserve system logic; replace artwork |

## Notes

- The 8 dimensions do not naturally capture S1–S3; this inventory is the reason the draggable hero must not be lost.
- The site has no modal, FAQ, or scroll-progress UI. Do not add them unless the new product genuinely needs them.
- The reference lacks `prefers-reduced-motion`, touch handling, and keyboard access for the draggable stickers. Preserve the intent, not those flaws.
