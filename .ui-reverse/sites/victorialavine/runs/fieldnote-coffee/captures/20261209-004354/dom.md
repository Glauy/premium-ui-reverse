# DOM / Page Structure — Victoria Lavine

Captured from the live page at 929 × 869 CSS pixels.

## Main sections

| Section | Top | Height | Role |
|---|---:|---:|---|
| Hero | 80 | 686 | Author identity, central polaroid, name, tagline, draggable stickers |
| `#books` | 766 | 1489 | Book catalog with marquee ribbon and two book cards |
| `#about` | 2255 | 2148 | Author story, polaroid stack, fun-fact torn paper, likes marquee |
| `#events` | 4403 | 1456 | Upcoming events as torn-paper cards |
| `#contact` | 5859 | 832 | Literary representation and social contact cards |
| `#newsletter` | 6691 | 786 | Newsletter pitch with external Substack CTA |

## Controls

- Navigation anchors: Books, About, Newsletter, Events, Book Clubs, Contact.
- Book cards link to `/books/any-trope-but-you` and `/books/not-that-kind-of-proposal`.
- Event card link: Love Lit Con.
- Contact: Instagram, literary agent email.
- Newsletter CTA: external Substack link.
- No `<form>`, modal, FAQ, or scroll-progress UI was present.

## Signature DOM hooks

- `.react-draggable` × 6 — draggable hero stickers.
- `.sticker-peel` — sticker hover physics.
- `.animate-sticker-rotate` — 0.6 s entrance rotation.
- `.marquee-container` / `.marquee-content` — repeated marquee ribbons.
- `.polaroid` — scrapbook photo frames with hover straighten.
- `.torn-paper` — torn-edge cards with hover lift.
- `.book-cover` — layered cover shadow and hover transform.
- `.nav-link` — underline growth.

## Evidence

- Accessibility snapshot: `accessibility-snapshot.yml`
- Full-page screenshot: `screenshots/full-page-desktop.png`
- Hero screenshot: `screenshots/hero-desktop.png`
