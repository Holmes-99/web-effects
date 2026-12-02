# 09 · Spiral gallery

**What the visitor sees:** images arranged on a 3D helix (a spiral staircase of cards). Scrolling
turns the helix and climbs it, so each image swings round to the front in turn while the others wind
away above and below, fading with distance.

**Use it for:** portfolios, product ranges, collections, team pages, archives of 12–40 items.
More compact than a tunnel and keeps a clear "current item".
**Demo:** `demos/09-spiral-gallery.html`

## How it works (CSS 3D)

Three numbers per card: angle, radius, height.

```js
// card i on the helix
card.style.transform = `rotateY(${i * ANGLE}deg) translateZ(${R}px) translateY(${-(i - pos) * RISE}px)`;
// turn the whole helix so card `pos` faces the viewer
helix.style.transform = `translateZ(${-R}px) rotateY(${-pos * ANGLE}deg)`;
```

1. `.helix` is a zero-size `preserve-3d` box at screen center inside a stage with `perspective`.
2. `rotateY(i * ANGLE) translateZ(R)` puts card `i` on a circle facing outward.
3. `translateY(-(i - pos) * RISE)` stacks them into a spiral. Using `i - pos` (not just `i`) keeps the
   active card at eye level, so the spiral appears to climb as you scroll.
4. `pos = progress * (COUNT - 1)`, lerped. Pulling the helix back by `-R` keeps the front card at
   normal size.
5. Fade and darken by `|i - pos|` to focus the eye.

## Knobs

- `ANGLE` 20–45°: smaller = denser spiral, more cards visible.
- `RISE` 30–80px: steepness. With `RISE = 0` it becomes a flat carousel ring.
- `RADIUS` ~38% of the viewport width, max ~520px.
- Tilt the whole stage (`rotateX(-8deg)` on the helix) to look slightly down the spiral.
- Double helix: two interleaved spirals offset by 180° (DNA look) for two categories of content.

## Traps

- Cards facing away show their backs. Either `backface-visibility: hidden` or fade them (the demo
  fades by distance, which reads more naturally).
- `filter` on many 3D elements is costly. Drop the brightness filter on low-end devices; opacity alone
  is fine.
- Clickable cards: only the front few should be interactive (`pointer-events: none` when `d > 2`).
- Provide the gallery as a list (role="list"/"listitem" or a real `<ul>`) and alt text for images.
