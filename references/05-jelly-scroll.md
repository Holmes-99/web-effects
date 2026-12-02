# 05 · Jelly scroll

**What the visitor sees:** when they scroll, the content leans and stretches in the direction of travel.
Faster scroll means more lean. When they stop, it springs back past straight and wobbles to rest, like
jelly.

**Use it for:** portfolios, image grids, fashion and editorial sites, big display type. Good for
upgrading an existing grid without changing its layout.
**Demo:** `demos/05-jelly-scroll.html`

## How it works

Three numbers per frame, one rAF loop for the page:

1. **Velocity**: `scrollY` now minus `scrollY` last frame, smoothed: `v += (dy - v) * 0.25`.
2. **Target skew**: `clamp(v * 0.35, -12, 12)` degrees.
3. **Damped spring** chases the target. The overshoot is what makes it jelly instead of just skew:

```js
skewV += (target - skew) * 0.18;   // stiffness
skewV *= 0.72;                     // damping
skew  += skewV;
el.style.transform = `skewY(${skew * strength}deg) scaleY(${1 + Math.abs(skew) * 0.006})`;
```

Give each column or block a different `strength` (1, 1.6, 1.2) so they don't move as one sheet.
That is the detail that makes it look organic.

## Knobs

| Knob | Effect |
|------|--------|
| velocity multiplier (0.35) | how sensitive the skew is to speed |
| `MAX_SKEW` (8–15°) | the cap; above 15° text becomes unreadable |
| stiffness (0.1–0.25) | how fast it chases |
| damping (0.6–0.85) | lower = more wobble after stopping |
| `scaleY` factor | subtle stretch; 0 to disable |

Variations: horizontal scrollers use `skewX`; images can get `skew` on the inner `<img>` only while
the frame stays straight; add `rotate` instead of skew for a "hanging" feel.

## With libraries

- **Lenis** (smooth scroll) gives you `lenis.velocity` directly: plug it in as `velocity`.
- **GSAP**: `ScrollTrigger.create({ onUpdate: s => skewTo(s.getVelocity() / -300) })` with
  `gsap.quickTo(el, 'skewY', { duration: .8, ease: 'elastic.out(1, .4)' })` for the wobble.

## Traps

- Apply it to **columns or blocks**, not each tiny element, and not to `body` (fixed elements and
  sticky headers break under a transformed ancestor).
- `will-change: transform` on the moving blocks; don't set it on hundreds of tiles.
- Big skew on body text hurts reading. Keep long-form text out of it.
- Reduced motion: don't start the loop.
- Momentum scroll on iOS reports velocity in jumps; the smoothing step handles it.
