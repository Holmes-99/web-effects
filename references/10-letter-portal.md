# 10 · Letter portal ★

**What the visitor sees:** a giant word whose letters are windows onto a colorful scene behind the page.
As they scroll, the word zooms toward them, faster and faster, until they fly *through* one letter and
the scene behind becomes the next section.

**Use it for:** brand intros ("ENTER", the brand name), product launches, the jump from hero to content,
chapter transitions in long stories.
**Demo:** `demos/10-letter-portal.html`

## How it works (SVG mask)

1. **Behind**: the "world" layer (image, video, gradient or the next section's hero).
2. **In front**: a full-screen SVG `<rect>` filled with the page color, masked by
   `<mask>` = white rect (keep) + black `<text>` (cut out). The letters become holes.
3. **Zoom origin**: pick a point inside a *solid stroke* of one letter. `text.getExtentOfChar(i)` gives the
   letter's box; for "T", "I", "L", "H" the horizontal center at ~58% height lands on the stem.
   Don't pick the middle of an "O": that is the counter (solid sheet), and you fly into a wall.
4. **Scale** the text group around that point: 
   `translate(ox oy) scale(s) translate(-ox -oy)` with `s = MAX^(t²)` (exponential, so it accelerates).
   `MAX` 100–150 is enough for the stem to cover the screen.
5. Scale the world from 1.25 → 1 at the same time for depth, then fade the sheet out at the end so the
   next section is fully interactive.

```js
const box = word.getExtentOfChar(LETTER);
const ox = box.x + box.width / 2, oy = box.y + box.height * 0.58;
zoom.setAttribute('transform', `translate(${ox} ${oy}) scale(${Math.pow(140, t*t)}) translate(${-ox} ${-oy})`);
```

## Simpler alternatives

- **`mix-blend-mode: screen`**: white overlay with black text over the world. Black text becomes
  transparent. Only works with a white page color, but needs no SVG.
- **`background-clip: text`**: text filled with an image, scaled with CSS `transform`. Easy, but at the end
  you're inside the image, not "through" to a live section.
- **GSAP**: `gsap.to(zoomGroup, { scale: 140, transformOrigin: 'x y', ease: 'expo.in', scrollTrigger:
  { pin: true, scrub: true } })`.

## Traps

- Set the SVG `viewBox` to the window size and recompute on resize, so mask units match pixels.
- Wait for `document.fonts.ready` before measuring when using a web font.
- At scale 140, a tiny font hinting gap can show a seam; pick a heavy weight (800–900) and a stem.
- SVG text in a mask isn't read by screen readers: keep the word as real text (e.g. a visually hidden
  `<h1>`) and mark the SVG `aria-hidden`.
- Reduced motion: show the word statically with a normal scroll to the next section.
