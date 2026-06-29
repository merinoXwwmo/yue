The YÙE wordmark. Renders the lockup inline in **Graced Script** (the signature wordmark face) — no asset file needed.

```jsx
<Logo variant="light" height={28} />   {/* dark ink, light bg */}
<Logo variant="dark" height={24} />    {/* light ink, dark bg */}
```

`height` is the intended cap height; the script is scaled up ~1.7× internally to match surrounding text. All site schemes are light, so `variant="light"` is the default. Graced Script is **wordmark-only** — never use it for headings or body. Static SVG fallbacks live at `assets/logo/logo-light.svg` / `logo-dark.svg` (they need the font installed to render the script, otherwise they fall back to a system cursive).
