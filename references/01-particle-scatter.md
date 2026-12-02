# 01 · Particle scatter

**What the visitor sees:** a headline (or logo) made of thousands of small dots. The dots fly in and form
the word; when the cursor passes through, they scatter away from it and drift back into place.

**Use it for:** hero headlines on tech, AI, agency or portfolio sites. One per page.
**Demo:** `demos/01-particle-scatter.html`

## How it works

1. Draw the text once on an **offscreen canvas** at the final size.
2. Read its pixels with `getImageData` and walk them on a grid (`GAP` px apart). Every opaque pixel
   becomes a particle with a **home position** `(hx, hy)`.
3. Each frame, for every particle:
   - **Repel**: if within `RADIUS` of the cursor, push it away along the cursor→particle vector, scaled by
     `(1 - distance / RADIUS) * FORCE`.
   - **Spring**: add `(home - position) * SPRING` to velocity.
   - **Friction**: multiply velocity by `FRICTION` (0.8–0.92).
   - Integrate position and draw a small `fillRect` (faster than `arc`).

```js
const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
if (d < RADIUS) { const f = (1 - d / RADIUS) * FORCE; p.vx += dx / d * f; p.vy += dy / d * f; }
p.vx += (p.hx - p.x) * SPRING;  p.vy += (p.hy - p.y) * SPRING;
p.vx *= FRICTION;               p.vy *= FRICTION;
p.x += p.vx;                    p.y += p.vy;
```

## Knobs

| Knob | Effect | Range |
|------|--------|-------|
| `GAP` | particle density; the main performance lever | 3 (dense) to 7 (light) |
| `RADIUS` | size of the cursor's "bubble" | 60–160 px |
| `FORCE` | how violently dots scatter | 2–10 |
| `SPRING` | how fast they return | 0.02 (lazy) to 0.1 (snappy) |
| `FRICTION` | wobble on return | 0.8 (no wobble) to 0.93 (bouncy) |

Variations: start particles at random positions so the word assembles on load; color by x position
for a gradient; sample an `<img>` logo instead of text; use `globalCompositeOperation = 'lighter'`
for a glow.

## Traps

- **Particle count.** Aim for 3k–8k. Above ~15k a 2D canvas drops frames; raise `GAP` on small screens or
  move to WebGL (`THREE.Points`) for 50k+.
- **HiDPI.** Size the canvas by `devicePixelRatio` (cap at 2) and `ctx.setTransform(dpr,0,0,dpr,0,0)`,
  but sample pixels at CSS size so particle count doesn't quadruple on retina.
- **Resize.** Rebuild particles on resize (debounced), or the text stays at the old size.
- **Fonts.** If using a web font, wait for `document.fonts.ready` before sampling, or you sample the
  fallback font.
- **Accessibility.** The canvas is `aria-hidden`; keep the real text in an `<h1>` (visually hidden).
- **Touch.** No hover on phones: listen to `touchmove` too, and let the fly-in animation carry the effect.
- **Reduced motion.** Place particles at home and draw a single frame.
- **Off-screen.** Stop the rAF loop with an `IntersectionObserver` when the hero scrolls away.

## Libraries if you'd rather not hand-roll

`canvas-text-particle` (npm), tsParticles with a text mask, or a `THREE.Points` shader for huge counts.
