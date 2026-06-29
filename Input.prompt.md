Form inputs for YÙE — calm hairline borders, 12px radius, warm focus ring. Use across contact forms and newsletter capture.

```jsx
<Input label="Email" type="email" placeholder="you@example.com" hint="We send quiet updates only." />
<Textarea label="Message" placeholder="Tell us a little…" rows={6} />
```

`Input` and `Textarea` both render bare (no wrapper) when no `label` is passed, so they drop straight into inline newsletter rows. Pass `invalid` on `Input` for the error border.
