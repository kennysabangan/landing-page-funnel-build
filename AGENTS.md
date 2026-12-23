<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Design skills

Before any UI or UX work, read the skills in `.claude/skills/`:

- `enterprise-ui-anti-ai-slop`: house rules. These win when another skill disagrees.
- `ui-ux-screen-map-audit`: how to capture and review every screen. Keep `docs/SCREEN_MAP.md` and `docs/screen-map/` current.
- `impeccable`, `antislop-ui`, `shadcn`: outside references. This project does not use shadcn/ui components.

Always: light mode only, real photos and real screenshots only, no sideways scroll at 1280x800 or 390x844. The public name is Kenneth Sabangan, the company is ScaleSolving LLC, and the only public email is hello@scalesolving.com. Never link to private repositories. `npm run lint` and `npm run build` must pass.
