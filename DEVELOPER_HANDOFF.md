# Handoff: YÙE Design System

## Overview
**YÙE** is a fashion brand built on one fibre — 100% **Australian Merino** — with a quiet, editorial voice. This package is the complete design system: brand foundations (colour, type, space, light), a small React component library, a full marketing website (homepage, collections, product detail, journal/article), and applied collateral (product labelling, packaging, email, social, stationery).

The goal of this handoff is to **rebuild the YÙE system in a production codebase** — most naturally a React app (the prototypes are React) with a real build pipeline, routing, and CMS/commerce integration. If you are starting fresh, React + Vite + CSS custom properties maps almost 1:1 to what is here.

## About the Design Files
The files in this bundle are **design references built in HTML/JSX** — high-fidelity prototypes showing the intended look, structure, and behaviour. They are not a deployable app: the components are loaded in-browser via Babel against a compiled bundle (`_ds_bundle.js`) for previewing, not bundled for production. **Recreate these designs in your target environment** using its established patterns (component framework, routing, asset pipeline, commerce backend). The CSS token layer and the component markup can be carried over almost verbatim; the loading/preview scaffolding should be replaced with a real build.

## Fidelity
**High-fidelity.** Final colours, typography, spacing, radii, and interactions are all specified here and encoded as CSS custom properties. Recreate pixel-perfectly using these tokens. Product photography is intentionally represented by an **"image to come" placeholder** (`assets/images/placeholder-product-portrait.png` / `-square.png`) — wire real product imagery into those slots from the commerce backend.

---

## Brand rules (non-negotiable — see also CLAUDE.md at project root)
- **The fibre is always "Australian Merino"** (capital M). Never bare "merino", never "Merino Essentials" or any tagline as a descriptor.
- **The wordmark stands alone.** No tagline locked beneath it.
- **Wordmark spelling: `yùe`** (lowercase) — a grave accent over the **u** (`ù`, U+00F9). Uppercase brand references use **`YÙE`** (`Ù`, U+00D9). Set in Graced Script. (This was previously a macron `ù`; it is now a grave `ù` everywhere.)
- Making location & head office: **Wangara, Western Australia**.
- Founder: **Fiona Yue**.
- Web address: **yue.com.au**.

---

## Design Tokens
All tokens live in `tokens/*.css` and are surfaced through `styles.css` (the single entry point — `@import`s the token files). Use these CSS custom properties directly.

### Colour — one warm neutral palette
| Token | Hex | Use |
|---|---|---|
| `--shingle-fawn-1` | `#f0edeb` | Lightest warm ground (page/section bg, product seamless) |
| `--shingle-fawn-2` | `#e1dbd7` | Warm ground, cover panels |
| `--sandrift` (a98f77 family) | `#a98f77` | Mid warm neutral |
| `--accent` | `#6b4f3a` | The single brown accent (eyebrows, links) |
| `--outer-space-4` | `#2b3a3f` | Dark contrast (dark sections, footer) |
| `--neutral-7` / ink | `#1b1c1c` / `#020303` | Text ink, wordmark on light |
| `--neutral-1` | `#f2f2f2`-ish | Wordmark/ink on dark |

**Section schemes** (`tokens/schemes.css`) — each section gets a `.scheme-1/2/3` class that sets `--scheme-bg`, `--scheme-fg`, `--scheme-text`, `--scheme-text-soft`, `--scheme-accent`, `--scheme-border` so children inherit colour locally:
- `.scheme-1` — Warm White: bg `#fdfbf9`, fg `#f1ece7`, text `#020303`, text-soft `#5a5048`, accent `#6b4f3a`, border `rgba(74,56,40,.15)`
- `.scheme-2` — Shingle Fawn: bg `#f0edeb`, fg `#e1dbd7` (same text/accent/border family)
- `.scheme-3` — Warm Sand: bg `#f6f3f1`, fg `#fdfbf9`
All three are warm — there is intentionally **no cold grey** anywhere.

### Typography (`tokens/typography.css`, fonts in `tokens/fonts.css`)
- **Wordmark — Graced Script** (`--font-wordmark`). Logo only. Self-hosted `assets/fonts/GracedScript.ttf`. The mark is the `ù` grave glyph.
- **Headings & body — Josefin Sans** (`--font-heading`, `--font-body`); weights 300/400/600.
- **Labels / eyebrows — Gambetta** (`--font-label`), used with `font-variant-caps: small-caps` and tracked letter-spacing (~.08–.14em).
- Type scale tokens: `--h1`…`--h6`, `--text-tiny/small/regular/medium`. Headings are light weight (300) with tight tracking (`-0.02em`).

### Spacing (`tokens/spacing.css`)
8px base rhythm (`--space-1`=4 … large section padding). Generous whitespace is a brand signature; sections run large (≈96–128px vertical on desktop).

### Radii (`tokens/radii.css`)
Buttons/inputs `--radius-button/input` = 12px; tags `--radius-tag` = 6px; cards `--radius-card` = 16px.

### Motion
`--duration-fast`, `--ease-standard/out` drive hover/transition states (see component CSS).

---

## Components (`components/`)
React components (`.jsx`) each with a TypeScript `.d.ts` contract and a `.prompt.md` usage note. They read tokens via CSS custom properties; styling is co-located in the card previews / `ui_kits/website/site.css`.

- **`core/Logo.jsx`** — the wordmark lockup. Renders `yùe` in Graced Script. Props: `variant` (`"light"` default = dark ink for light bg / `"dark"` = light ink), `height` (cap height px; script scales ~1.7×). `aria-label="YÙE"`.
- **`core/Button.jsx`** — variants `primary | secondary | ghost | link`, sizes `sm | md | lg`. Primary = accent bg, white text; secondary = transparent + border. 12px radius, focus ring via `--shadow-focus`.
- **`core/Tag.jsx`** — small chip; variants `solid | soft | outline | neutral`; 6px radius; small-caps Gambetta.
- **`core/Eyebrow.jsx`** — the small-caps kicker above headings; accent colour; tracked.
- **`content/EditorialCard.jsx`** — image-led card for collections/products/journal. Props: `image`, `eyebrow`, `title`, `meta`, `excerpt`, `tag`, `ratio` (e.g. `"4 / 5"`), `href`. Image zooms 1.04× on hover.
- **`forms/Input.jsx`, `forms/Textarea.jsx`** — labelled fields, 48px height, 12px radius, focus ring.

Compiled bundle for previews: `_ds_bundle.js` (auto-generated — do not hand-edit). In previews components are read off `window.YEDesignSystem_730568`.

## Screens / Views (`ui_kits/website/`)
Each is a React component; pages are assembled in the `*.html` shells (`index`, `collections`, `product`, `journal`, `article`). Sticky `Navbar` (scheme-2) + `Footer` (scheme-1) wrap every page.

- **Homepage (`index.html`)** — full-bleed `HeroHeader` (image + scrim + dual CTA; **white overlay text over a gradient scrim** — do not use dark text on imagery), `Tagline` strip ("Australian Merino, for all seasons."), `CategoryRail` ("Shop by piece" — consistent piece names, no colour suffixes), `TwoUp` split blocks, `CollectionStory`, full-bleed `Banner`s, `Newsletter` capture.
- **Collections (`collections.html`)** — compact header + hairline filter toolbar (filters: All / Lightweight / Knits) + quiet product grid of `EditorialCard`s (4:5). Each product: image (placeholder), name, price, colour dots.
- **Product detail (`product.html`)** — stacked gallery (lead shot + colour-driven flat, both placeholders) on the left, sticky buy column on the right: eyebrow + title + price + colour selector + size selector + add-to-bag + detail accordions (Details / Composition & care / Delivery & returns) + "The lightweight edit" related row. Example product: **The Rib Tank**, $140, colours Natural/Beige/Grey/Black.
- **Journal (`journal.html`) + Article (`article.html`)** — editorial featured entry + grid; long-form article with editorial imagery.

## Interactions & Behavior
- **Nav**: sticky; mobile drawer via burger; icon buttons (search/account/bag) from `assets/svgs/`.
- **Buttons**: hover shifts bg/border per variant; `:active` translateY(1px); focus-visible ring.
- **EditorialCard**: image `scale(1.04)` on hover (slow ease).
- **Product page**: colour swatch click swaps the gallery flat; size select enables add-to-bag; accordions expand (max-height transition).
- **Newsletter**: email field + Join button (wire to ESP).
- **Hero/banner text**: always light text over a 30–44% dark gradient scrim for legibility.
- Responsive: multi-column grids collapse to single column under ~880px; nav switches to drawer.

## State Management
Mostly presentational. Stateful bits to implement against your backend:
- Product: selected colour, selected size, add-to-bag → cart state.
- Collections: active filter.
- Cart/bag count in nav; newsletter submit; form validation (email format).

## Assets (`assets/`)
- **Fonts** (`assets/fonts/`): `GracedScript.ttf` (wordmark), `Gambetta-*.otf` (labels), `JosefinSans-*.ttf` (headings/body). Self-host these; do not swap for Google Fonts substitutes.
- **Logo** (`assets/logo/`): `logo-light.svg`, `logo-dark.svg` (SVG `<text>` lockups — for production, consider outlining to paths so the logo never depends on font load).
- **Icons** (`assets/svgs/`): nav/utility line icons (1.5px stroke, round caps).
- **Imagery** (`assets/images/`): editorial brand photography (`ad-origin-*`, `ad-making-*`, `ad-studio-*`, `ad-life-*`) used for mood/editorial slots; product slots use `placeholder-product-portrait.png` / `placeholder-product-square.png` — replace with real product shots. **Note:** any catalogue-derived imagery here is licensing-flagged placeholder; supply licensed/own photography for production.

## Files (where the design lives)
- `styles.css` — single CSS entry point (imports all tokens).
- `tokens/*.css` — colour, typography, fonts, spacing, radii, schemes, elevation.
- `components/**` — component sources (`.jsx` + `.d.ts` + `.prompt.md`) and `*.card.html` previews.
- `ui_kits/website/*.jsx` — all website sections; `*.html` — page shells; `site.css` — website-specific layout CSS.
- `guidelines/*.card.html` — brand/foundation/product/packaging/comms reference boards (logo, colour schemes, type, layout grid, art direction, swing ticket, labels, packaging, email, social, stationery).
- `YÙE Design System — Live (offline).html` — a single self-contained file rendering the whole system + live website + product (good for stakeholder review).

## Build notes for the developer
- Carry the token CSS over directly; they are framework-agnostic custom properties.
- Replace the Babel-in-browser preview loading with a real bundler; replace `_ds_bundle.js` consumption with normal ES imports of the component sources.
- Keep the wordmark as live Graced Script text **or** outline it to SVG paths (recommended for resilience) — either way it must read `yùe` / `YÙE` with the grave accent.
- Honour the brand rules above in all copy and labelling.
