# Maxi Gimenez’s blog

The homepage is the complete index, newest post first, with a one-line role and profile links below. `/blog` permanently redirects to `/`. Each article keeps its `/blog/<slug>` URL. The layout uses sans-serif type and full-color photos.

## Run locally

Use Node from `.nvmrc` and the pnpm version pinned in `package.json`.

```sh
nvm use
pnpm install --frozen-lockfile
pnpm dev --hostname 127.0.0.1
```

For a production preview:

```sh
pnpm build
pnpm exec tsc --noEmit --incremental false
pnpm lint
pnpm start --hostname 127.0.0.1
```

## Search and sharing

The site URL, title and description live in `lib/site.ts`. Page metadata, share images, `sitemap.xml` and `robots.txt` are generated at build time, so new posts are included automatically. Share images are drawn in `lib/og.tsx`. A post’s `title` and `excerpt` become its search title and description.

## Publish a post

Add `content/blog/<slug>.md`. Keep the filename stable so existing links continue to work. Next.js builds the pages from Markdown using `gray-matter` and `react-markdown`.

```md
---
title: 'A weekend on the trail'
date: '2026-03-05'
excerpt: 'A short walk above the lake.'
readingTime: '3 min read'
coverImage: lake.jpg
coverAlt: 'Morning fog over the lake'
---

We set out before sunrise.

![A tent by the lake at dawn](/blog/camp.jpg)

By noon the fog had lifted.

![The trail winding up the ridge](/blog/trail.webp)
```

Put image files in `public/blog/`. For a cover, use its filename in `coverImage` and describe it in `coverAlt`. Older extensionless filenames default to `.jpg`, and missing cover descriptions fall back to the title. Omit both fields for a text-only header.

Add as many inline photos as you like, with or without a cover. Put each in its own paragraph using a `/blog/` URL. Write descriptive alt text between the brackets; leave it empty only for decorative images.
