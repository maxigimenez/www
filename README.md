# maxigimenez.xyz

Maxi Gimenez’s blog, live at [www.maxigimenez.xyz](https://www.maxigimenez.xyz). Built with Next.js, Tailwind CSS and Markdown files, and deployed on Vercel.

The homepage lists every post, newest first. Each post lives at `/blog/<slug>`.

## Run locally

Use the Node version in `.nvmrc` and the pnpm version pinned in `package.json`.

```sh
nvm use
pnpm install
pnpm dev
```

Then open http://localhost:3000.

To open it from another device on the same network, use this computer’s local IP address:

```sh
DEV_ORIGIN=192.168.1.20 pnpm dev --hostname 0.0.0.0
```

Before opening a pull request:

```sh
pnpm lint
pnpm typecheck
pnpm build
```

`pnpm start` serves the finished build.

## Publish a post

Add `content/blog/<slug>.md`. The filename becomes the URL, so don’t rename it after publishing.

```md
---
title: 'A weekend on the trail'
date: '2026-03-05'
excerpt: 'We followed the ridge above the lake for two days, and learned to pack less.'
readingTime: '3 min read'
coverImage: 'lake.jpg'
coverAlt: 'Morning fog over the lake'
---

We set out before sunrise.

![A tent by the lake at dawn](/blog/camp.jpg)
```

- **`title`, `date` and `excerpt`** are required. The title and excerpt are also what search results and link previews show, so write the excerpt as complete sentences.
- **`readingTime`** is optional and written by hand.
- **`coverImage`** is optional: a path inside `public/blog/`, such as `my-post/cover.webp`. The homepage crops it to 4:3. Describe it in `coverAlt`.
- **`shareImage`** is optional: a 580×630 JPEG inside `public/blog/` for the card shown when the post is shared. Without it, the card shows the portrait.
- **Photos inside a post** also go in `public/blog/`. Link them as `/blog/<file>`, each in its own paragraph, with a description between the brackets.

The homepage, sitemap and share image pick up the new post on the next build.

### Writing guidelines

The tone, language and checklist for posts are in [`content/CLAUDE.md`](content/CLAUDE.md). Claude Code loads that file when it works on a post.

## Where things are

| Path | What it holds |
| --- | --- |
| `lib/site.ts` | Site URL, title, description and profile details for search engines |
| `lib/content.ts` | Reads and sorts the Markdown posts |
| `lib/og.tsx` | Layout of the share images |
| `app/layout.tsx` | Header and default metadata |
| `app/page.tsx` | Homepage and footer |
| `app/globals.css` | Colours, type and article styles |
| `app/favicon.ico`, `app/icon.png`, `app/apple-icon.png` | Browser and phone icons |
| `public/avatar-pixel.png`, `assets/og-avatar.png` | Portrait in the header and in the share images |
| `assets/portrait.svg`, `assets/portrait-icon.svg` | Editable drawings the portrait and icons are exported from |
