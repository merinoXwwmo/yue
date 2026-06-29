# YÙE — Design System

A design system for **YÙE**, a quiet merino-wool fashion label. The brand makes a small wardrobe of considered essentials — "fewer, better things" — designed to be worn for years, not seasons. The aesthetic is calm, editorial, and warm-neutral: generous whitespace, an optical serif paired with a neutral sans, and earthy brown/taupe/slate palettes drawn from natural fibre.

This project **is** the design system. The compiler reads these sources and ships a token index + component bundle (`_ds_bundle.js`) to consuming projects.

---

## Sources

This system was reconstructed from a **Relume** export (exported 2026-06-25) provided as four spec files (now in `uploads/`):

- `uploads/DESIGN.md` — machine-readable design tokens (colors, type scale, radii, schemes).
- `uploads/sitemap.md` — page structure, section order, per-section scheme assignments.
- `uploads/assets.md` — logo / image / SVG placement.
- `uploads/README.md` — the original Relume agent instructions.

The original export also bundled `react/` component source, local `fonts/` woff2 files, `logo/` SVGs, `images/` JPGs, and `svgs/` navbar icons inside a local folder named `yùe-design/`. **Those binaries could not be carried across**, so every asset in this system (logos, navbar icons, imagery, the React primitives, `globals.css`) was **recreated natively** from the specs. See *Caveats* at the bottom.

---

## Content fundamentals — how YÙE writes

The voice is **understated, editorial, and unhurried**. It sells restraint, not urgency.

- **Tone:** calm, confident, quietly premium. Never promotional, never shouty. "We'd rather make less." "Quiet updates, now and then."
- **Person:** mostly **"we"** for the studio ("We make a small number of pieces") and a soft **"you"** for the reader. Collective, not corporate.
- **Casing:** **sentence case** everywhere — headlines, buttons, nav. The only uppercase is the letter-spaced **eyebrow / kicker** label and tiny meta labels.
- **Headlines:** short, declarative, often a fragment with a period. "Fewer, better things." "Merino, first." "Intentional by design."
- **Body:** one idea per block, 2–3 sentences max. Plain words over jargon ("a single honest fibre," not "premium technical yarn").
- **CTAs:** invitational and exploratory rather than transactional — "Explore collections," "Enter," "Read our philosophy," "Join" — over "Buy now" / "Shop sale."
- **Numbers:** sparse and concrete (piece counts like "12 pieces"), never inflated stats.
- **Emoji:** never. No emoji, no exclamation-heavy copy.
- **The wordmark** is always **YÙE** (capitalised, macron over the U). The sub-brand is **YÙE + U**.

---

## Visual foundations

**Palette.** A light theme built on one neutral greyscale (`#FFFFFF` → near-black `#020303`) plus three earthy chromatics: **Shingle Fawn** (warm brown, the primary — accent `#6B4F3A`), **Sandrift** (muted taupe), and **Outer Space** (cool slate, used sparingly for contrast). Color is restrained; large fields are near-white, with brown as the single accent for links, CTAs, and eyebrows.

**Schemes.** Sections don't pick colors freely — they wear one of three **light schemes** (`.scheme-1` white, `.scheme-2` shingle-fawn `#F0EDEB`, `.scheme-3` neutral `#F2F2F2`). Each scheme sets `--scheme-bg/-fg/-text/-accent/-border` and children inherit. Rhythm comes from alternating these three near-tones, **not** from dark/light contrast. All schemes use the **light** logo.

**Type.** A three-voice system (self-hosted webfonts):
- **Graced Script** — the **wordmark only**, set **lowercase** (“yùe”, the `<Logo>`). A signature script; never used for headings or body. (Personal-use license — see caveats.)
- **Josefin Sans** — carries **headings *and* body**. Headings run **light (300)** at large editorial sizes (H1 84px desktop) for an airy, fashion-editorial feel; body is 400. *(From the Merino & Co. design system.)*
- **Gambetta** — the **label register**: eyebrows, nav, tags, meta, footer headers — set as **small-caps** (`font-variant-caps: small-caps`, Gambetta ships true small-caps), the quiet serif counterpoint to the geometric sans. *(From the Merino & Co. design system.)*

The signature pairing is *Gambetta small-caps eyebrow → large light Josefin Sans headline → Josefin Sans lede*.

**Spacing.** 8px base rhythm with **very generous** section padding (`--section-padding-y` = 128px desktop). Whitespace is the primary compositional tool. Editorial text is held to a ~720px measure.

**Backgrounds.** Flat near-white scheme fills. **No gradients, no patterns, no textures** in the UI itself. Imagery carries all the warmth.

**Layout (website).** The site layout takes cues from heritage e-commerce (Sunspel): a thin near-black **announcement bar**, a **full-bleed hero** with centered overlay text + dual CTAs over edge-to-edge imagery, a horizontal **category rail**, **two-up** full-bleed image blocks with overlay shop labels, **editorial collection stories** (half-image / half-copy splits running ~70vh), and **full-bleed banners** with centered overlay CTAs. Imagery in these contexts runs **edge-to-edge with sharp (0px) corners and no shadow** — see `ui_kits/website/site.css`. The token radii (below) still govern UI chrome (buttons, inputs, tags); only full-bleed/product imagery goes square.

**Imagery.** Warm, low-contrast, editorial. Natural merino/earth tones (fawn, taupe, soft slate), soft light, subtle grain, generous negative space — quiet product/material photography rather than busy lifestyle shots. On the website, imagery is **full-bleed and sharp-cornered** (heritage e-comm style); product/collection cards drop to 0px radius too. Cards do a gentle 1.03–1.04 image-zoom on hover.

**Corners & borders.** UI chrome is sleek but soft: tags 6px, buttons/inputs 12px, cards 16px — but **website imagery overrides to 0px** (full-bleed, square). Borders are **hairline** (1px at `rgba(2,3,3,0.15)`) — the system leans on borders + whitespace far more than on shadows.

**Elevation.** Minimal. Shadows are soft, warm-neutral, low-spread and used rarely (mostly on raised/hover surfaces). Most separation is a hairline border.

**Motion.** Calm, no bounce. Standard 140–240ms ease (`cubic-bezier(0.4,0,0.2,1)`). Hover = subtle opacity drop or a darker accent; **press = a 1px downward nudge** (`translateY(1px)`), not a scale. Image-zoom hovers are slow (480ms). Nothing loops or attention-grabs.

**Transparency / blur.** Used sparingly — soft hover wash (`rgba(2,3,3,0.05–0.06)`) on icon buttons and ghost buttons. No glassmorphism.

**Focus.** A warm 3px ring (`rgba(107,79,58,0.45)`), never a hard blue outline.

---

## Iconography

- **Style:** minimal **1.5px line icons**, 24×24, `currentColor`, round caps/joins — they inherit scheme text color. No filled or duotone icons.
- **Source:** the original navbar SVGs weren't transferable, so the set was **recreated** as a small, consistent line family in `assets/svgs/` (`navbar-0`…`navbar-5`): Search, Account, Bag, Menu, Close, Arrow. They match a Feather/Lucide stroke weight — if you need more icons, **Lucide** (1.5px) is the closest CDN-available match and blends in seamlessly.
- **No emoji, no unicode glyph icons.** The only "decorative" marks are the small accent bullet (•) in feature lists and the `→` arrow appended to link buttons.
- **Logo:** the yùe wordmark set **lowercase** in **Graced Script** (signature face). The `<Logo>` component renders it inline with the live webfont. Static `assets/logo/logo-light.svg` (dark ink) / `logo-dark.svg` (light ink) reference the font by name and need it installed to show the script — prefer the `<Logo>` component.

---

## Index / manifest

**Root**
- `styles.css` — global entry point (consumers link this). `@import`s everything below.
- `tokens/` — `colors.css`, `typography.css`, `spacing.css`, `radii.css`, `elevation.css`, `schemes.css`, `base.css`, `fonts.css`.
- `readme.md` — this file. `SKILL.md` — portable Agent-Skill wrapper.

**Assets** (`assets/`)
- `logo/logo-light.svg`, `logo/logo-dark.svg`
- `svgs/navbar-0…5.svg` — line icons
- `images/*.jpg` — recreated editorial placeholders (hero, collections, features)

**Components** (`window.YEDesignSystem_730568.*`)
- `components/core/` — **Button**, **Tag**, **Eyebrow**, **Logo**
- `components/forms/` — **Input**, **Textarea**
- `components/content/** — **EditorialCard**
- Each has `.jsx`, `.d.ts`, `.prompt.md`, and a `@dsCard` showcase HTML.

**UI kit** (`ui_kits/website/`)
- `index.html` — full interactive **YÙE homepage** (navbar, hero, collections, three feature splits, two editorial statements, newsletter, footer) following `sitemap.md` scheme order.
- `Navbar`, `HeroHeader`, `FeaturesList`, `FeatureSplit`, `FeatureStatement`, `Newsletter`, `Footer` JSX sections + `site.css` layout.

**Design System tab** — 18 specimen cards across Brand, Colors, Spacing, Type, Components, Website.

---

## Caveats

- **Fonts are self-hosted** in `assets/fonts/` and declared in `tokens/fonts.css`. **Gambetta** and **Josefin Sans** were brought in from the **Merino & Co.** design system; **Graced Script** was supplied for the wordmark. ⚠️ **Graced Script is a *Personal Use Only* license** (`GracedScript_PersonalUseOnly.ttf`) — secure a commercial license before any production/commercial use. Gambetta and Josefin Sans are open-source (OFL).
- **Logos, icons, and all imagery are recreated**, not the originals. The images are tasteful warm-neutral placeholders; swap in real YÙE photography when available.
- The original `react/` component implementations weren't transferable, so primitives were built fresh from the token spec (faithful to DESIGN.md, but not byte-identical to the Relume source).
