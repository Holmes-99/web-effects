# 03 · Gravity page

**What the visitor sees:** a normal-looking page. One click (or a key) and every element (logo, nav,
headline words, buttons, cards) drops, tumbles and piles up at the bottom of the screen. They can grab
pieces and throw them around. A "Put it back" button restores the page.

**Use it for:** 404 pages, playful brands, portfolios, easter eggs, "break the page" moments.
It's a party trick: hide it behind an explicit action, never on load.
**Demo:** `demos/03-gravity-page.html`

## How it works

Use a 2D physics engine (Matter.js, ~80 KB) for the simulation and keep the DOM for rendering.

1. Mark the elements that become bodies (`data-body`). Split headlines into word `<span>`s first so
   words fall separately.
2. **Measure all of them first** with `getBoundingClientRect()`, *then* change any of them. Moving one
   element out of the flow shifts the others.
3. For each element create `Bodies.rectangle(cx, cy, w, h)` at its current center. Fix its width/height
   in px and switch it to `position: absolute; left: 0; top: 0`.
4. Add static walls (floor, left, right; leave the top open) slightly off-screen.
5. Add a `MouseConstraint` for drag and throw.
6. Each frame, copy the body onto the element:

```js
el.style.transform =
  `translate(${b.position.x - w/2}px, ${b.position.y - h/2}px) rotate(${b.angle}rad)`;
```

7. Reset: stop the runner, `Engine.clear`, remove the inline styles and the class.

## Knobs

- `engine.gravity.y`: 1 normal, 0.3 moon, -1 floats to the ceiling (add a top wall).
- `restitution` 0.2–0.6 (bounce), `friction` 0.1–0.6, `chamfer.radius` for rounded corners.
- A small random `setAngularVelocity` at start makes the fall look natural instead of a block drop.
- Variation: a "zero-gravity" hero where bodies float and drift away from the cursor
  (`gravity.y = 0`, apply `Body.applyForce` away from the pointer).

## Traps

- **Wheel scroll is captured** by Matter's mouse. Remove its wheel listener:
  `mouse.element.removeEventListener('wheel', mouse.mousewheel)`.
- **Links inside bodies** fire on drag-end. Check drag distance and `preventDefault` the click if moved.
- **Scrolling pages**: bodies live in viewport coordinates. Either use a fixed full-screen stage or add
  `scrollY` to measured `top` and put bodies in a `position: relative` page container.
- **Resizing** while active breaks the walls; rebuild or reset on resize.
- **Text wrapping**: freeze width/height before going absolute or text reflows into new shapes.
- **Accessibility**: trigger with a real `<button>`, provide the reset, and under reduced motion ask
  first (or don't offer it).
- Hand-rolling without rotation (simple AABB) looks fake. Use an engine.

## Alternatives

`matter-dom-plugin`, Box2D/planck.js, or Rapier (WASM) if you need thousands of bodies.
