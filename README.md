# web-effects

**Ten website effects that AI coding agents almost never add unless you ask for them by name.**

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Claude Code plugin](https://img.shields.io/badge/Claude%20Code-plugin-d97757)](#install)
[![Agent Skill](https://img.shields.io/badge/Agent-Skill-8a63d2)](skills/web-effects/SKILL.md)
![No build step](https://img.shields.io/badge/demos-no%20build%20step-2ea44f)

`web-effects` is an [Agent Skill](https://docs.claude.com/en/docs/agents-and-tools/agent-skills/overview):
a folder of instructions Claude loads when it's building a website. Once installed, Claude can
**suggest** effects that fit your site, explain what each one looks like, and **build** the one you pick
from a tested guide and a working demo.

| # | Effect | What the visitor sees | Demo | Guide |
|---|--------|----------------------|------|-------|
| 01 | Particle scatter | A headline made of dots that scatter from the cursor and drift back | [demo](skills/web-effects/demos/01-particle-scatter.html) | [guide](skills/web-effects/references/01-particle-scatter.md) |
| 02 | Blueprint reveal ★ | A blueprint draws itself on scroll, then a scan line turns it into the real thing | [demo](skills/web-effects/demos/02-blueprint-reveal.html) | [guide](skills/web-effects/references/02-blueprint-reveal.md) |
| 03 | Gravity page | One click and the whole page falls into a pile you can throw around | [demo](skills/web-effects/demos/03-gravity-page.html) | [guide](skills/web-effects/references/03-gravity-page.md) |
| 04 | Exploded view ★ | A product pulls apart layer by layer, with labels | [demo](skills/web-effects/demos/04-exploded-view.html) | [guide](skills/web-effects/references/04-exploded-view.md) |
| 05 | Jelly scroll | Content leans with scroll speed and wobbles to rest | [demo](skills/web-effects/demos/05-jelly-scroll.html) | [guide](skills/web-effects/references/05-jelly-scroll.md) |
| 06 | Page road ★ | Scrolling drives you down a road; sections are signs you pass | [demo](skills/web-effects/demos/06-page-road.html) | [guide](skills/web-effects/references/06-page-road.md) |
| 07 | Flavor spin ★ | A wheel of products spins; color and title change per flavor | [demo](skills/web-effects/demos/07-flavor-spin.html) | [guide](skills/web-effects/references/07-flavor-spin.md) |
| 08 | Photo tunnel ★ | Fly through a tunnel lined with photos | [demo](skills/web-effects/demos/08-photo-tunnel.html) | [guide](skills/web-effects/references/08-photo-tunnel.md) |
| 09 | Spiral gallery | Images wind round a helix that turns and climbs | [demo](skills/web-effects/demos/09-spiral-gallery.html) | [guide](skills/web-effects/references/09-spiral-gallery.md) |
| 10 | Letter portal ★ | Zoom through one letter of a giant word into the next section | [demo](skills/web-effects/demos/10-letter-portal.html) | [guide](skills/web-effects/references/10-letter-portal.md) |

★ = a "hero" effect. Use one per page.

---

## Install

Pick the option for the Claude you use.

### Option 1: Claude Code plugin (recommended)

Inside Claude Code (terminal, desktop app or IDE), type:

```
/plugin marketplace add Holmes-99/web-effects
/plugin install web-effects@web-effects
```

On Claude Code 2.1.275 or later you can do it in one line:

```
/plugin install web-effects --marketplace Holmes-99/web-effects
```

Restart Claude Code (or start a new session) so the skill loads. To update later:
`/plugin marketplace update web-effects`.

### Option 2: Copy the skill folder (Claude Code, no plugin)

Skills in `~/.claude/skills/` are available in every project. Skills in `.claude/skills/` inside a
project only work in that project.

**macOS / Linux**

```bash
git clone https://github.com/Holmes-99/web-effects.git /tmp/web-effects
cp -r /tmp/web-effects/skills/web-effects ~/.claude/skills/
```

**Windows (PowerShell)**

```powershell
git clone https://github.com/Holmes-99/web-effects.git $env:TEMP\web-effects
Copy-Item -Recurse $env:TEMP\web-effects\skills\web-effects $HOME\.claude\skills\
```

### Option 3: Claude.ai or the Claude desktop app (chat)

1. Download **`web-effects.zip`** from the [latest release](https://github.com/Holmes-99/web-effects/releases/latest).
2. In Claude, open **Settings → Capabilities**, make sure Skills is turned on, and choose **Upload skill**.
   (Menu names can move slightly between app versions.)
3. Upload the zip. The skill appears in your skills list. Switch it on.

### Option 4: Other coding agents (Cursor, Codex, Gemini CLI…)

Use the open-source [`skills` CLI](https://github.com/vercel-labs/skills), which installs a skill from GitHub
into whichever agents you have:

```bash
npx skills add Holmes-99/web-effects
```

Or point your agent at `skills/web-effects/SKILL.md` yourself. It's plain Markdown.

---

## Use it

You don't need to call it by name. Claude loads it when you're building a site and ask for something
memorable. Try:

- *"Suggest some effects that would make my landing page stand out."*
- *"Add a letter portal between the hero and the features section."*
- *"My portfolio grid feels flat. What could make it feel alive?"*
- *"Build a product page for a drink brand with a flavor spin."*

Claude will offer 2–4 effects that fit, describe what each looks like, and build the one you pick.

## See the demos

GitHub shows `.html` files as code, so to see the demos run them locally:

```bash
git clone https://github.com/Holmes-99/web-effects.git
cd web-effects/skills/web-effects/demos
python -m http.server 8000      # then open http://localhost:8000
```

Or just double-click `index.html` in that folder.

The demos use plain HTML, CSS and JavaScript with no build step. Only the gravity demo loads a library
(Matter.js from a CDN). The photo demos load placeholder images from picsum.photos.

If your computer has **reduce motion** turned on, the demos show a still version on purpose.
Add `?motion` to the URL (for example `01-particle-scatter.html?motion`) to force the animation.

## What's inside

```
.claude-plugin/
  plugin.json                  plugin manifest (Claude Code)
  marketplace.json             lets people add this repo as a plugin marketplace
skills/web-effects/
  SKILL.md                     catalog, how to pick, shared rules (reduced motion, performance, mobile)
  references/NN-name.md        how each effect works: core code, settings to tune, traps
  demos/NN-name.html           working demo of each effect
  demos/index.html             gallery of all ten
```

## Contributing

New effects are welcome. Add a guide in `references/`, a demo in `demos/` that respects
`prefers-reduced-motion`, and a row in the catalog in `SKILL.md`. Open a pull request.

## License

[MIT](LICENSE)
