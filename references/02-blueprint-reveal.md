# 02 · Blueprint reveal ★

**What the visitor sees:** a blue technical drawing on grid paper draws itself line by line as they
scroll, dimension labels fade in, then a glowing scan line sweeps down and turns the drawing into the
finished, full-color product.

**Use it for:** architecture, hardware, furniture, engineering, "how it's made", SaaS "from idea to
product" stories. Works with an illustration, a product photo or a 3D render as the final layer.
**Demo:** `demos/02-blueprint-reveal.html`

## How it works

Two layers stacked in the same box, plus one scroll value `p` (0→1) from the sticky-section pattern
(see SKILL.md).

1. **Blueprint layer**: an SVG of outlines (`fill: none`) on a blue background with a CSS grid
   (two `linear-gradient`s, 1px lines every 20px).
2. **Line drawing**: for each path, set `stroke-dasharray` and `stroke-dashoffset` to
   `path.getTotalLength()`. The line is then invisible. Animating the offset to 0 draws it.
   Stagger paths so they overlap: path `i` starts at `i / n * 0.6` of the phase.
3. **Render layer** on top, hidden with `clip-path: inset(0 0 100% 0)`. In phase 2, shrink the bottom
   inset to 0 while a 2px glowing div (`box-shadow` glow) travels at the same `top: X%`.

```js
const len = path.getTotalLength();
path.style.strokeDasharray = len;
path.style.strokeDashoffset = len * (1 - localProgress);   // 1 → 0 draws it
render.style.clipPath = `inset(0 0 ${100 - wipe * 100}% 0)`;
scan.style.top = `${wipe * 100}%`;
```

## Knobs

- Phase split: drawing 0→0.55, pause, wipe 0.6→0.95. A short pause between lets the drawing land.
- Section height: 300–500vh. Shorter feels rushed; longer feels like a chore.
- Wipe direction: `inset(0 X% 0 0)` for left→right, or a `circle()` clip-path that grows from a point.
- Final layer: swap the SVG for an `<img>` of a photo or render. A transparent PNG over the grid also
  works, with the blueprint still visible behind.

## Getting a blueprint from an image

- Hand-trace the key outlines in Figma/Illustrator and export SVG paths (best quality).
- Or auto-trace: run an edge filter (Sobel/Canny), then vectorize with Potrace. Keep it under ~60 paths.
- Or fake it: show the photo through `filter: grayscale(1) invert(1) contrast(3)` with
  `mix-blend-mode: screen` over the blue. Less crisp but zero prep.

## Traps

- `getTotalLength()` only works once the SVG is in the DOM and rendered. Call it after insertion.
- Non-scaling strokes: if the SVG is scaled a lot, use `vector-effect: non-scaling-stroke` for even
  lines, but then the dash length must be measured in screen space. Easier to keep a fixed viewBox.
- Dash rounding: add 1px to the length if you see a dot at the start of an "invisible" line.
- Reduced motion: call `apply(1)` once to show the finished render.
- Give the frame `role="img"` and an `aria-label` describing the image.
