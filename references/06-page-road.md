# 06 · Page road ★

**What the visitor sees:** a road stretching to the horizon. Scrolling drives them forward. The page's
sections are signs/billboards standing beside the road; each grows as they approach and passes by.
A mile counter tracks progress.

**Use it for:** roadmaps, timelines, company history, process ("how we work"), onboarding, event
agendas. Anything that is a sequence of 4–8 stops.
**Demo:** `demos/06-page-road.html`

## How it works (CSS 3D, no WebGL)

1. **Stage**: a sticky full-screen box with `perspective: 700px`. A zero-size `.scene` at screen
   center is the horizon point (`transform-style: preserve-3d`).
2. **Ground**: a long plane (e.g. 4000 × 30000px) with `transform-origin: top` and
   `translateY(eye) rotateX(-90deg)`, so it lies flat below the eye and stretches away into -Z.
   Layers inside it: neon grid, asphalt strip, dashed lane line.
3. **Fake motion for the road**: the ground never moves. Its textures do:
   `background-position-y = -distance`. This avoids geometry passing behind the camera, which CSS 3D
   handles badly.
4. **Signs**: a separate group in the same scene. Sign `i` sits at `z = -(i+1) * SPACING`, alternating
   left/right, turned ±22° to face the road. The whole group gets `translateZ(distance)`.
5. `distance = progress * SPACING * stops`. Fade signs in from the distance and out just before they
   reach the camera (`rel = z + distance`; hide when `rel > 300`).

```js
lane.style.backgroundPositionY = `${-dist}px`;
group.style.transform = `translateZ(${dist}px)`;
sign.style.opacity = clamp((rel + 6000) / 2500) * clamp((200 - rel) / 400);
```

## Content first

Keep the stops as a real `<ol>` in the HTML (visually hidden) and build the signs from it with JS.
Screen readers get a clean list, and with reduced motion you just show the list and hide the road.

## Knobs

- `SPACING` 1200–2000: the gap between stops (and scroll length per stop).
- `--eye` 100–200px: camera height. Lower = faster feel.
- `perspective` 500–900px: lower = more dramatic wide-angle.
- Section height ≈ 100–120vh per stop.
- Snap: to stop exactly at each sign, round the target progress to `n / stops` after scrolling ends.
- Curves: add `sin(distance / k)` sideways sway to the scene, or use Three.js with a
  `CatmullRomCurve3` road and move the camera along `curve.getPointAt(p)` for real bends.

## Traps

- Elements crossing the camera plane (`z > perspective`) render huge or flipped. Hide them before.
- `overflow: hidden` belongs on the stage, not inside the preserve-3d chain.
- Text on signs far away is blurry/aliased in some browsers. Keep sign text large (≥15px) and few words.
- On phones, narrow the road and pull signs closer to the center (`x` ± 120px, width 220px).
