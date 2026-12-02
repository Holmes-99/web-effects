# 07 · Flavor spin ★

**What the visitor sees:** a product (a can, bottle, jar, sneaker) standing center stage on the rim of a
big wheel. Scrolling spins the wheel: the next flavor rolls up into the spotlight, the background
color sweeps to that flavor's color, and the giant flavor name behind it swaps.

**Use it for:** drinks, snacks, cosmetics, candles, any product line with variants or colorways.
Also works for pricing tiers or team members.
**Demo:** `demos/07-flavor-spin.html`

## How it works

1. A **wheel** whose center sits below the screen (`top: 100vh + something`). Items are placed on its
   rim: item `i` gets angle `(i - pos) * STEP` (STEP ≈ 30–40° so neighbours peek in), position `x = sin(a) * R`, `y = -cos(a) * R`, and
   `rotate(angle)` so it stands perpendicular to the rim.
2. `pos` = scroll progress × (N − 1), lerped. Item `round(pos)` is the active one.
3. The item at the top scales up (`0.8 + near * 0.45`) and gets the highest `z-index`.
4. On active change: set a CSS variable `--bg` on the stage (with a `background-color` transition),
   update the tagline, and swap the big title with a short slide-out/slide-in.
5. Section height ≈ 70vh × N so each flavor gets a comfortable scroll.

```js
const angle = (i - pos) * STEP, a = angle * Math.PI / 180;
it.style.transform = `translate(${Math.sin(a)*R}px, ${-Math.cos(a)*R}px) rotate(${angle}deg) scale(${s})`;
```

## Knobs

- Wheel radius: larger = flatter arc and neighbors further away. 60–80vw is a good range.
- Snap: after scrolling stops (debounce ~120ms), `scrollTo` the nearest flavor's offset, or use
  CSS `scroll-snap-type: y mandatory` with one invisible snap point per flavor inside the section.
- Spin the product itself too: with real product renders, swap a 24–36 frame image sequence
  (`frame = floor(fraction * frames)`) so the can rotates on its own axis while the wheel turns.
- Liquid/fruit splashes: add PNG decorations per flavor that fly in on change.

## Traps

- Use real product images (transparent PNG/WebP, ~600px tall) in production; the CSS can is a stand-in.
  Preload all variants, or the first spin shows blank cans.
- Text contrast: check the white title against every background color (WCAG AA ≥ 3:1 for big text).
- Announce changes: `aria-live="polite"` on the title. Also give a non-scroll way to switch (the dots
  can become buttons that scroll to each flavor).
- Reduced motion: no lerp, no rotation animation; jump straight to the flavor.
