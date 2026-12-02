# 08 · Photo tunnel ★

**What the visitor sees:** they are inside a rectangular tunnel whose walls, floor and ceiling are
covered in photos. Scrolling flies them forward through it; photos stream past on all sides, the far
end fades into darkness, the tunnel slowly twists, and the mouse lets them look around a little.

**Use it for:** photography portfolios, event recaps, travel, "our year in pictures", archives,
brand moodboards. Best with 30–80 images.
**Demo:** `demos/08-photo-tunnel.html`

## How it works (CSS 3D, no WebGL)

1. Sticky stage with a short `perspective` (400–600px) so depth feels fast.
2. A zero-size `.scene` at screen center with `preserve-3d`.
3. Photos are split into "rings" of 4 (ceiling, right wall, floor, left wall). Each photo's transform
   puts it on its wall, facing inward:
   - ceiling `translate3d(x, -H/2, z) rotateX(-90deg)`
   - floor `translate3d(x, H/2, z) rotateX(90deg)`
   - right `translate3d(W/2, y, z) rotateY(-90deg)`
   - left `translate3d(-W/2, y, z) rotateY(90deg)`
4. Stagger `z` inside a ring and jitter position along the wall so the walls don't look like a grid.
5. Each frame, `z = baseZ + progress * LENGTH`. Hide photos behind the camera (`z > ~450`) or too far
   (`z < -7000`) with `visibility: hidden` — this is what keeps it fast.
6. Depth cues: fade in from the far end, a dark radial "hole" at the center, and `rotateZ(p * 40deg)`
   on the scene for a slow twist. Mouse → small `rotateX/rotateY` for parallax.

```js
const z = baseZ + dist;
if (z > 450 || z < -7000) { el.style.visibility = 'hidden'; continue; }
el.style.transform = wall(z, offset);
```

## Variations

- **Ring tunnel:** place photos around a circle instead of 4 flat walls:
  `rotateZ(angle) translateY(-R) rotateX(-90deg)`, giving a round tube.
- **Infinite loop:** wrap `z` with modulo so photos recycle forever (good for a background hero).
- **WebGL:** for 200+ images, use Three.js: `CylinderGeometry` inside-out with a texture atlas, or
  instanced planes, and move the camera along Z.
- **Click to open:** add a click handler that pins the photo to the screen (FLIP animation into a
  lightbox).

## Traps

- **Image weight.** 40 images × 500KB kills mobile. Use ~520px wide WebP/AVIF thumbnails, and
  `decoding="async"`. Swap to full size only in a lightbox.
- `backface-visibility: hidden` stops photos showing mirrored from behind.
- Keep the visible count around 40 on phones; lower `RINGS` or `PER_RING` under 700px width.
- Photo alt text: keep a hidden `<ul>` of `<img alt>` (or a normal grid under reduced motion) so the
  content exists outside the effect.
- Very short perspective + huge photos = distortion at the edges. Scale photo size with `W`/`H`.
