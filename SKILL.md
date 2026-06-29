---
name: yue-design
description: Use this skill to generate well-branded interfaces and assets for YÙE — a quiet merino-wool fashion label — for production or throwaway prototypes/mocks. Contains design guidelines, color + type tokens, fonts, logos, icons, imagery, and reusable UI kit components for an editorial, warm-neutral aesthetic.
user-invocable: true
---

Read the `readme.md` file within this skill first — it covers the brand voice, visual foundations, iconography, and a full file index. Then explore the other files:

- `styles.css` + `tokens/*.css` — the source of truth for colors, schemes, typography, spacing, radii, elevation, and motion. Reference these CSS custom properties; never hardcode hexes, sizes, or radii.
- `components/` — reusable React primitives (Button, Tag, Eyebrow, Logo, Input, Textarea, EditorialCard), each with a `.prompt.md` usage note.
- `ui_kits/website/` — a full interactive YÙE homepage recreation showing how the pieces compose.
- `assets/` — logos (SVG), navbar line icons (SVG), and editorial imagery.

If creating visual artifacts (slides, mocks, throwaway prototypes), copy assets out and produce static HTML files for the user to view. If working in production code, copy assets and apply the rules here to design as an expert in the YÙE brand.

Keep the brand's signature in mind: sentence-case copy, a Gambetta small-caps eyebrow above a large light-weight Josefin Sans headline, the lowercase yùe wordmark in Graced Script, very generous whitespace, hairline borders over shadows, a single warm-brown accent (`#6B4F3A`), and calm motion (no bounce; press = a 1px nudge). Never use emoji.

If the user invokes this skill without other guidance, ask what they want to build, ask a few focused questions, and then act as an expert YÙE designer who outputs HTML artifacts *or* production code, depending on the need.
