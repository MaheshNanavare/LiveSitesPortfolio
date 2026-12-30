# maheshnanavare.co.uk

Portfolio and blog for Mahesh Nanavare. Next.js (App Router), TypeScript,
Tailwind CSS, static export — no server runtime, deploys to Cloudflare
Pages.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Adding a project

Edit `data/projects.ts` and add an entry to the `projects` array. Only
add projects that are actually deployed and live, or in use (leave out
`liveUrl` for an internal tool) — remove the
`placeholder: true` entries as real ones replace them.

Each project gets a folder card on the homepage and its own page at
`/projects/<slug>`, both showing three screenshots. Save them as 1440×900 WebP files at
`public/media/projects/<slug>/1.webp`, `2.webp` and `3.webp`, plus
640×400 copies named `1-sm.webp` and so on for the folder cards. Set
each screenshot's `page` (shown in the browser frame's address bar) and
`caption` in the project entry. Missing files show a placeholder naming
the expected path.

## Portrait

The photo in the footer, also used for shared links, is `portrait` in
`data/portrait.ts`: `public/media/hero/portrait.webp` (960×1259) with a
640×840 `portrait-sm.webp` beside it. The frame's aspect ratio in
`components/SiteFooter.tsx` matches the photo, so a new photo of a
different shape needs that updated too. Until a file exists at the path,
the site shows a placeholder naming it.

## Experience

Jobs live in `data/experience.ts`, newest first, and render in the
Experience section of the homepage and on `/experience/<slug>`. Each
needs three screenshots, sized and named like a project's, in
`public/media/experience/<slug>/`.

## Adding a blog post

Add a markdown file to `content/blog/`, e.g. `content/blog/my-post.md`:

```md
---
title: "Post title"
date: "2026-01-01"
excerpt: "One line summary shown on the /blog index."
---

Body content in markdown.
```

The post is picked up automatically at build time — no code changes
needed.

## Build & deploy (Cloudflare Pages)

```bash
npm run build
```

This produces a static export in `out/`. In Cloudflare Pages:

- Build command: `npm run build`
- Build output directory: `out`
- Framework preset: None (or Next.js static export, if offered)

No environment variables or server-side functions are required.
