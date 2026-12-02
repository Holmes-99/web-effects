---
name: web-effects
description: >-
  A catalog of ten standout website effects that agents rarely add unless asked, with build guides
  and working demos. Use when building or redesigning a website, landing page, portfolio or product
  page and the user wants it to feel memorable, "wow", interactive, alive or award-site style; when
  they ask for effect ideas or "what could make this stand out"; or when they name any of these
  effects - particle scatter, blueprint reveal, gravity page, exploded view, jelly scroll, page road,
  flavor spin, photo tunnel, spiral gallery, letter portal.
license: MIT
metadata:
  version: "1.0.1"
  repository: https://github.com/Holmes-99/web-effects
---

# Web Effects

Ten effects that make a page feel crafted. Each one has a guide in `references/` and a working, no-build
demo in `demos/` (open `demos/index.html` to see them all).

## How to use this skill

1. **Suggest, don't impose.** When a user is building a site, offer a short menu of 2–4 effects that fit
   the site (use the "Fits" column below), one line each on what the visitor will see. Let the user pick.
   Never add more than one *hero* effect (marked ★) per page; at most one or two supporting effects.
2. **Read the guide before building.** Open `references/NN-name.md` for the chosen effect. It gives the
   mechanism, the core code, the knobs to tune and the traps.
3. **Start from the demo.** Copy the relevant parts of `demos/NN-name.html` into the project and adapt
   content, colors and sizes to the site's design. The demos are vanilla HTML/CSS/JS so they port to any
   stack (React, Vue, Svelte, Astro, plain HTML). For React, wrap the setup in `useEffect` and return the
   cleanup.
4. **Apply the shared rules below**, then check it in a browser at desktop and phone widths.

## Catalog

| #  | Effect | What the visitor sees | Fits | Stack | Cost |
|----|--------|----------------------|------|-------|------|
| 01 | Particle scatter | A headline made of thousands of dots that scatter from the cursor and drift back | Tech, AI, agency hero | Canvas 2D | Medium |
| 02 | Blueprint reveal ★ | A blue technical drawing draws itself on scroll, then a scan line wipes it into the finished product | Architecture, hardware, engineering, "how it's made" | SVG + scroll | Low |
| 03 | Gravity page | One click and the whole page collapses into a pile you can throw around | 404 pages, playful brands, easter eggs | Matter.js | Medium |
| 04 | Exploded view ★ | A product pulls apart layer by layer as you scroll, each part labelled | Gadgets, apps, SaaS architecture, anything with "inside" | CSS 3D + scroll | Low |
| 05 | Jelly scroll | Content skews and wobbles with scroll speed, then settles like jelly | Portfolios, galleries, fashion, editorial | JS + transform | Low |
| 06 | Page road ★ | Scrolling drives you down a road; sections are signs you pass | Roadmaps, timelines, story, onboarding | CSS 3D + scroll | Medium |
| 07 | Flavor spin ★ | A wheel of products spins on scroll; background and title switch per flavor | Drinks, food, cosmetics, variants of one product | CSS + scroll | Low |
| 08 | Photo tunnel ★ | Photos line the walls of a tunnel you fly through by scrolling | Photography, events, travel, memories | CSS 3D + scroll | Medium |
| 09 | Spiral gallery | Images wind round a helix that turns and climbs with scroll | Portfolios, collections, product ranges | CSS 3D + scroll | Low |
| 10 | Letter portal ★ | A giant word zooms until you fly through one letter into the next section | Brand intros, launches, section transitions | SVG mask + scroll | Low |

Cost = effort plus runtime weight. All ten run without a framework; only Gravity page loads a library.

## Picking quickly

- **Want a hero moment above the fold?** Particle scatter (interactive) or Letter portal (scroll).
- **Selling a physical product?** Exploded view, then Flavor spin if there are variants.
- **Telling a story or showing steps?** Page road or Blueprint reveal.
- **Showing lots of images?** Photo tunnel (immersive) or Spiral gallery (compact). Jelly scroll for a plain grid.
- **Want delight without changing the layout?** Gravity page as an easter egg, Jelly scroll on an existing grid.

## Shared rules (apply to every effect)

- **Reduced motion.** Respect `prefers-reduced-motion: reduce`: show the final state (or a static
  version) and skip the animation. Every demo shows how.
- **Content stays real.** Text in effects must still exist as real, selectable, screen-reader text
  (visually hidden copy or `aria-label`) when it is drawn on canvas or inside SVG masks.
- **Animate cheap properties.** Only `transform` and `opacity` per frame. No `top/left/width/height`
  animation. Use one `requestAnimationFrame` loop, not one per element.
- **Scroll-linked = sticky + progress.** The scroll effects (02, 04, 06, 07, 08, 09, 10) all use the same
  pattern: a tall section (e.g. `height: 400vh`) holding a `position: sticky; top: 0; height: 100vh`
  stage, and a progress value `p` from 0 to 1 computed from the section's position:

  ```js
  function progress(section) {
    const r = section.getBoundingClientRect();
    const total = r.height - innerHeight;
    return Math.min(1, Math.max(0, -r.top / total));
  }
  ```

  Smooth it with a lerp (`cur += (target - cur) * 0.12`) inside the rAF loop for a premium feel.
  GSAP ScrollTrigger with `scrub` or CSS `animation-timeline: view()` are drop-in alternatives when the
  project already uses them.
- **Pause when off-screen.** Stop canvas and physics loops with an `IntersectionObserver` or the
  `visibilitychange` event.
- **Mobile.** Touch has no hover: give hover effects a tap or auto-play fallback. Keep 3D scenes to
  ~40 elements on phones. Use `100svh`, not `100vh`, for full-screen stages.
- **One hero per page.** Two big effects fighting for attention makes both feel cheap.

## Files

- `references/01-particle-scatter.md` … `references/10-letter-portal.md`: build guide per effect
- `demos/01-particle-scatter.html` … `demos/10-letter-portal.html`: working demo per effect
- `demos/index.html`: gallery of all ten
