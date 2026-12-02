# web-effects

Ten website effects that AI coding agents almost never add unless you ask for them by name.
The folder is a **skill**: an agent reads `SKILL.md`, suggests the effects that fit your site, and builds the
one you pick from a step-by-step guide and a working demo.

| # | Effect | What you see |
|---|--------|--------------|
| 01 | Particle scatter | A headline made of dots that scatter from your cursor and drift back |
| 02 | Blueprint reveal | A blueprint draws itself on scroll, then a scan line turns it into the real thing |
| 03 | Gravity page | One click and the whole page falls into a pile you can throw around |
| 04 | Exploded view | A product pulls apart layer by layer, with labels |
| 05 | Jelly scroll | Content leans with scroll speed and wobbles to rest |
| 06 | Page road | Scrolling drives you down a road; sections are signs you pass |
| 07 | Flavor spin | A wheel of products spins; color and title change per flavor |
| 08 | Photo tunnel | Fly through a tunnel lined with photos |
| 09 | Spiral gallery | Images wind round a helix that turns and climbs |
| 10 | Letter portal | Zoom through one letter of a giant word into the next section |

## See them

Open `demos/index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000 --directory demos
```

Everything is plain HTML, CSS and JavaScript with no build step. Only the gravity demo loads a library
(Matter.js from a CDN). The photo demos load placeholder images from picsum.photos.

Each demo shows a static version when the system setting *reduce motion* is on.
Add `?motion` to a demo's URL to force the animation anyway.

## Use it as a skill

Copy or clone this folder into your agent's skills directory, for example:

```bash
git clone https://github.com/Holmes-99/web-effects ~/.claude/skills/web-effects
```

Then ask things like *"suggest some effects for my landing page"* or *"add a letter portal to the hero"*.

## Layout

```
SKILL.md                  catalog, how to pick, shared rules (reduced motion, performance, mobile)
references/NN-name.md     how each effect works, core code, knobs, traps
demos/NN-name.html        working demo of each effect
demos/index.html          gallery
```

## License

MIT
