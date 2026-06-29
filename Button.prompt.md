The YÙE call-to-action button — use for any primary or secondary action; sleek 12px radius, calm hover (no bounce).

```jsx
<Button variant="primary" size="md">Explore collections</Button>
<Button variant="secondary">Learn more</Button>
<Button variant="link" icon={<ArrowIcon />}>Enter</Button>
```

Variants: `primary` (filled, scheme accent), `secondary` (hairline border), `ghost` (text + soft hover), `link` (inline accent text). Sizes `sm` / `md` / `lg`. Pass `href` to render as an `<a>`, `icon` + `iconPosition` for an inline glyph. Honors the active `.scheme-*` accent automatically.
