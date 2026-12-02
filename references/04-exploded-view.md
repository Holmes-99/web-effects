# 04 · Exploded view ★

**What the visitor sees:** a product sitting at an isometric angle. As they scroll, it separates into
its parts (glass, screen, frame, board, battery, case), each floating apart along one axis, with labels
naming each part. Scrolling back reassembles it.

**Use it for:** gadgets, hardware, furniture, sneakers (sole/midsole/upper), food (burger layers),
and for software too: show an app as stacked layers (UI → API → data).
**Demo:** `demos/04-exploded-view.html`

## How it works (CSS 3D, no WebGL)

1. A container with `perspective` on the stage and `transform-style: preserve-3d` on the product.
2. Tilt the product isometrically: `rotateX(55–60deg) rotateZ(-35–-45deg)`.
3. Each part is an absolutely positioned, flat layer in the same box. Give each a `data-z` slot
   (negative = below, positive = above).
4. Scroll progress `p` → `spread = ease(p / 0.7)` → each layer gets
   `translateZ(z * gap * spread)`. Easing (ease-out cubic) makes the pull-apart feel mechanical.
5. Rotate the whole product a few degrees as it opens, so it doesn't feel static.
6. Labels sit in normal screen space (not inside the 3D context). Position them from each layer's
   `getBoundingClientRect()` and fade them in once the spread passes a threshold.

```js
layers.forEach(l => l.style.transform = `translateZ(${l.dataset.z * gap * spread}px)`);
device.style.transform = `rotateX(${58 - spread*6}deg) rotateZ(${-38 + spread*14}deg)`;
```

## With real 3D models (Three.js / React Three Fiber)

If you have a GLB model with separate meshes, the idea is the same: store each mesh's original
position, compute a direction (usually the mesh center minus the model center, or one fixed axis),
and set `mesh.position = original + dir * distance * spread`. Drive `spread` from ScrollTrigger
`scrub` or the progress function. Use `@react-three/drei`'s `<Html>` for labels.

## Knobs

- `gap` between layers: ~9% of viewport height, capped at 70px.
- Order: separate all at once (clean) or stagger by index (`clamp((p - i*0.08) / 0.5)`) so the top
  pieces lift off first (more storytelling).
- Show one part's details at a time: split the scroll into N steps and highlight layer `round(p*N)`.

## Traps

- `overflow: hidden` on an ancestor of a `preserve-3d` element flattens 3D in some browsers. Put the
  overflow on the stage, outside the 3D chain.
- `backdrop-filter`, `filter` and `opacity < 1` on the preserve-3d parent also flatten it. Apply them
  to the leaf layers only.
- Mobile: labels on the side don't fit. Hide them under 640px and show a caption below, or put
  numbered dots on the parts with a legend.
- Give the product `role="img"` and an `aria-label` listing the parts. Reduced motion: show it fully
  exploded with labels.
