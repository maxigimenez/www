# Working on this repo

Personal blog at https://www.maxigimenez.xyz. Next.js App Router, React, Tailwind CSS 4, Markdown posts. Read `README.md` for setup, the post format and where things are.

## Checks

Run `pnpm lint`, `pnpm typecheck` and `pnpm build` before finishing a change. There is no test suite, so check visual changes in a browser at desktop and phone widths.

## Conventions

- Every page is generated at build time. Keep it that way unless asked.
- Before writing or editing a post, read `content/CLAUDE.md`.
- Posts are the author’s writing. Don’t reword them beyond what was asked, and don’t rename published files, because the filename is the URL.
- Site-wide details belong in `lib/site.ts`. Don’t repeat the URL, name or description elsewhere.
- A page that sets `openGraph` replaces the whole object from `app/layout.tsx`, so repeat `siteName`, `locale` and `type`. Also set `alternates.canonical`.
- External links use `target="_blank" rel="noopener"`. `MarkdownLink` in `app/blog/[slug]/page.tsx` does this for links in posts.
- Theme values live in `@theme` in `app/globals.css`. There is no `tailwind.config`.
- The site is light only and uses system Helvetica. Inter in `assets/` is only for share images.
- Keep dependencies few, and pin exact versions (`.npmrc` does this).
- TypeScript stays on 6 until `typescript-eslint` supports 7.
- `next-env.d.ts` changes between `next dev` and `next build`. Don’t commit that change on its own.

The sections below are written by `next dev`. Leave them as they are.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
