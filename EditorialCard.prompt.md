The image-led card that carries YÙE's grids — collections, product listings, and journal entries. Image on top (16px radius), text stacked below; subtle image-zoom on hover when it's a link.

```jsx
<EditorialCard
  href="/collections/foundation"
  image="assets/images/home-features-list-section-0.jpg"
  eyebrow="Collection"
  title="Foundation"
  meta="12 pieces"
/>

{/* product */}
<EditorialCard image={src} title="Merino Crew" meta="$180" tag={<Tag variant="soft">New</Tag>} />

{/* journal */}
<EditorialCard image={src} eyebrow="Journal" title="On wearing fewer things" excerpt="A short note on restraint…" ratio="3 / 2" />
```

Keep copy minimal — a title and one meta line is the norm. Use `ratio` to switch between portrait product shots and landscape editorial.
