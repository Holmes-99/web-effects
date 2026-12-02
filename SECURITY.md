# Security

## What this skill can and cannot do

`web-effects` is **instructions and examples only**. Installing it adds text that Claude reads when it
builds a website. It does not run anything on its own.

| | |
|---|---|
| Scripts the agent runs (`.sh`, `.py`, `.ps1`, binaries) | **None** |
| Hooks (code that runs automatically on Claude Code events) | **None** |
| MCP servers or connectors | **None** |
| Extra tool permissions (`allowed-tools`) | **None** |
| Network calls made by the skill | **None** |
| Instructions to read secrets, change settings or skip approvals | **None** |

What's inside: one `SKILL.md`, ten Markdown guides and eleven HTML demo pages. Every file is plain text
you can read on GitHub before installing.

## The demo pages

The demos are web pages for *you* to open in a browser. Claude never runs them by itself. They
contact exactly two outside hosts:

- `cdn.jsdelivr.net`: Matter.js 0.19.0 for the gravity demo, pinned with a
  [Subresource Integrity](https://developer.mozilla.org/docs/Web/Security/Subresource_Integrity) hash,
  so the browser refuses the file if it's ever changed.
- `picsum.photos`: placeholder photos for the tunnel and spiral demos.

The automated check (`.github/workflows/validate.yml`) runs on every push. It fails if a script file
appears in the skill or if a demo starts using any other outside host.

## Reporting a problem

If you find something unsafe, please open a
[private security advisory](https://github.com/Holmes-99/web-effects/security/advisories/new)
instead of a public issue.
