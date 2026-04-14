# synthotic.dev

## Project

Single-page developer portfolio for Sean / Synthotic.
Goal: visible proof of work to support transition out of current job.
Deployed to Vercel. Domain: synthotic.dev (Namecheap, WhoisGuard, DNS to Vercel).

## Stack

- React + Vite
- Tailwind CSS
- Deployed on Vercel

## Design

- Base background: #0a090f
- Aesthetic: dark, restrained, one or two interactive moments (e.g., live terminal demo)
- Fonts: JetBrains Mono (mono), DM Sans (sans)
- Voice: anti-corporate, learning in public, no engagement-bait energy

### Color palette — TBD

Palette is not locked. Define semantic color names in `tailwind.config.js`
with placeholder values and reference them everywhere via Tailwind classes
(e.g., `bg-primary`, `text-highlight`). Never hardcode hex in components.
This lets Sean swap the entire palette by editing one file once the layout
is real enough to evaluate color choices against.

Suggested semantic names (rename freely):

- `base` — main background
- `surface` — slightly elevated panels/cards
- `primary` — main accent (buttons, links, focal points)
- `highlight`— secondary accent (hover states, emphasis)
- `signal` — tertiary accent (badges, status, callouts)
- `muted` — low-emphasis text/borders

## What this portfolio needs to show

- That RoninForge exists and is being built
- A working demo or two (Brand Brief Agent will be linked from here, hosted separately on Render)
- Build log / posts area for in-progress work
- Contact / links (GitHub: github.com/Synthotic, X: @Synthotic)

## Working agreement with Claude Code

- Flat directory structure unless Sean says otherwise
- One section at a time, pause for review
- Explain reasoning briefly before writing code
- Append to the Session Log below after meaningful changes

## Current state

- Fresh project. Nothing built yet.
- Vite + React + Tailwind not yet scaffolded.

## Open questions / decisions pending

- Exact section list (hero, projects, build log, about, contact?)
- Whether the live terminal demo lives on the portfolio or is just linked

## Session Log

<!-- Newest entries on top. Format: ## YYYY-MM-DD — short title -->
