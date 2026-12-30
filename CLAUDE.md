# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## What this is

Portfolio and blog for Mahesh Nanavare (maheshnanavare.co.uk). Next.js
App Router + TypeScript + Tailwind CSS v4, built as a fully static
export (`output: "export"` in `next.config.ts`) with no server runtime.
Deploys to Vercel.

## Commands

```bash
npm run dev     # local dev server, http://localhost:3000
npm run build   # static export to out/
npm run lint    # eslint
```

There is no test suite, so `npm run build` (which also type-checks)
and `npm run lint` are the checks. Vercel builds with `npm run build`
and serves `out/`. Don't use `npm run start` (`next start`): it
doesn't serve a static export.

## Architecture

- **`app/`** — routes. `app/page.tsx` is the homepage; `app/blog/`
  lists posts and `app/blog/[slug]/page.tsx` renders one, using
  `generateStaticParams` (all routes are pre-rendered at build time,
  required by static export — there is no on-demand rendering).
- **`lib/posts.ts`** — reads markdown files from `content/blog/`,
  parses frontmatter with `gray-matter`, and renders body markdown to
  HTML with `remark`/`remark-html` at build time. This is the only
  data layer for blog content; there's no CMS or database.
- **`content/blog/*.md`** — one file per post. Adding a file is
  sufficient to publish a post; no registration needed elsewhere (see
  README "Adding a blog post" for the frontmatter shape).
- **`data/projects.ts`** — hand-maintained array of portfolio
  projects. Each one is a folder card on the homepage
  (`components/ProjectFolder.tsx`) that links to its own page,
  `app/projects/[slug]/page.tsx` (pre-rendered with
  `generateStaticParams`), with the description and three screenshots in
  `BrowserFrame`s. Where there are images of the old site, buttons switch
  every screenshot between before, concept and live
  (`components/CompareTabs.tsx`).
  `lib/media.ts#resolveScreenshots` maps a project to
  `public/media/projects/<slug>/<n>.webp` and `<n>-sm.webp`. Only list
  projects that are actually deployed and live, or in use (an internal
  tool has no `liveUrl`; Venue Scout's privacy rules are in a comment
  beside its entry). A project can add a `stack`, `figures` and `groups`,
  shown on its page like a job's; entries with
  `placeholder: true` are stand-ins to be replaced, not real content.
- **Homepage scrolling** (`app/page.tsx`) — the hero, then one
  `.bridge-ground-panel` holding every other section. The sections have no
  background of their own: they scroll normally over the bridge, which is
  the only scroll animation. `components/ScrollEffects.tsx` wraps the page
  and adds the `.motion` class once it runs, so not without JS or with
  reduced motion.
- **Bridge backdrop** — `components/BridgeBackdrop.tsx` is an inline SVG
  line drawing of the Clifton Suspension Bridge that stays fixed behind
  those sections. The gorge is always there, and every other line draws
  itself (stroke offset) over its own `--from`/`--len` share of `--build`,
  which `ScrollEffects` runs from 0 to 1 down the panel. Without it the
  bridge is shown finished. Keep it faint: text sits on top.
- **Tilt** (in `ScrollEffects`, mouse only, off without `.motion`) —
  `data-tilt="<max degrees>"` elements (the folder cards) lean towards the
  pointer, and the `data-depth` layers inside them step to their own
  `--depth` in px, so they shift against each other: the back sheets at
  20, the front sheet at 45 and the label at 60. The tilting element's
  parent is its hover area. Wrappers between the two need
  `data-tilt-layers`. `overflow`, `filter`, `backdrop-filter`,
  `clip-path` or `opacity` on any of these wrappers flattens the layers.
- **Header state** — `ScrollEffects` sets `--page-progress` (0 to 1) and
  `data-section` (the id of the last `<section id>` passed, absent above
  the first) on `<html>`. `app/globals.css` draws the header's progress
  line and marks the nav link with the matching `data-nav` from them.
- **Hero** — `components/NameBridge.tsx` draws the name as a suspension
  bridge: letter tops follow the cable, and the pointer presses it down.
  The letters are drawn in code, not set in a font, so stretching keeps
  their strokes even; only the letters in the name are there. Wide screens
  get one bridge, phones one per name. The server renders the finished
  bridge, and the load animation is CSS in `app/globals.css`, gated on
  `prefers-reduced-motion` rather than `.motion`, so it runs from the first
  paint. The header hides its own copy of the name until the hero has gone
  (`.nav-name`). Keep the hero to one sentence: it shouldn't repeat what
  the sections below say.
- **Footer** — `components/SiteFooter.tsx` is the other end of the hero's
  bridge: a yellow cable dips over the words and rises to the portrait,
  which stands on a full-width deck line. The photo's edges are masked, so
  it needs a backdrop close to `--color-iron`.
- **Logo** — the bridge-shaped M in `components/SiteNav.tsx`, repeated in
  `app/icon.svg` (the favicon). Change both together.
- **`data/experience.ts`** — jobs, newest first. Each `Job` has a
  `slug`, a `summary` of the company, an `intro` (one sentence on the
  role), a `stack`, `figures` (big numbers that count up on scroll,
  `components/CountUp.tsx`), `groups` of points under short labels and
  three `screenshots` of the company's public site, which
  `lib/media.ts#resolveJobScreenshots` maps to
  `public/media/experience/<slug>/<n>.webp` and `<n>-sm.webp`. The homepage
  Experience section stays short: summary, intro, stack, figures and a
  `ProjectFolder` of the screenshots, which is the link to the job's page. The groups are only on the job's own page,
  `app/experience/[slug]/page.tsx` (pre-rendered with
  `generateStaticParams`). `components/StackChips.tsx`,
  `components/JobFigures.tsx` and `components/PointGroups.tsx` are shared
  with the project pages.
  `data/projects.ts` also exports `sideProjects`, the small game cards
  under the project folders. Rex Sapiens, the unreleased Android game above
  them, has its own page, `app/projects/rex-sapiens/page.tsx`: no store or
  repository link until it's released, and facts only from the owner.
- **`data/portrait.ts`** — the portrait photo, shown in the footer and
  used for shared links. `lib/media.ts` checks at build time whether a
  media `src` exists under `public/`; missing files render as a labelled
  placeholder (`components/MediaSlot.tsx`), so adding the file is enough.
- **Server/client split** — `lib/posts.ts` and `lib/media.ts` use
  `fs`, so they only run in server components at build time.
  The `"use client"` files are `ScrollEffects` (which receives
  the server-rendered page as `children`), `CompareTabs`, `CountUp`,
  `NameBridge`, `YouTubeVideo` (loads YouTube only on play) and
  `CopyEmail` (the footer button). Don't import `fs`-backed
  modules into client components.
- **Search** — `data/site.ts` holds the public address.
  `app/sitemap.ts` and `app/robots.ts` are built from it, and every page
  sets its own `alternates.canonical` (never in the layout, where all
  pages would inherit it). `vercel.json` redirects the `vercel.app`
  address to the real domain. The blog stays out of the sitemap until
  its nav link is shown.
- **Analytics** — `app/layout.tsx` renders `<Analytics />` from
  `@vercel/analytics/next` (Vercel Web Analytics). It only reports
  data on a Vercel deployment with Web Analytics enabled for the
  project.
- Next 16 conventions used here: route `params` is a `Promise` and
  must be awaited, and layouts use the generated global
  `LayoutProps<"/">` type. Blog HTML is injected with
  `dangerouslySetInnerHTML` and styled by `.prose-post` rules in
  `app/globals.css`.
- Design tokens (`--color-stone`, `--color-iron`, `--color-ink`,
  `--color-signal` yellow accent, and the currently unused
  `--color-house-*` colours taken from the Cliftonwood houses) and fonts (`--font-sans` = Archivo,
  used wide via `.type-display`/`.type-wide`; `--font-mono` = Martian
  Mono, only for real code) are declared on `:root` in
  `app/globals.css` and exposed to Tailwind utilities (`bg-stone`,
  `text-house-mint`, …) through Tailwind v4's `@theme inline`. There
  is no `tailwind.config`.

## Constraints from static export

- No API routes, middleware, server actions, or anything requiring a
  Node server at runtime — `images.unoptimized: true` is set because
  Next's image optimizer needs a server.
- Every dynamic route must be enumerable at build time via
  `generateStaticParams` (see the blog `[slug]` route).
