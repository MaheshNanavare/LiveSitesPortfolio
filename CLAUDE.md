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
  projects. Each one renders twice on the homepage: as a folder card
  (`components/ProjectFolder.tsx`) that links to `#project-<slug>`,
  and as its own case study (`components/ProjectCaseStudy.tsx`) with
  three screenshots in `BrowserFrame`s.
  `lib/media.ts#resolveScreenshots` maps a project to
  `public/media/projects/<slug>/<n>.webp` and `<n>-sm.webp`. Only list
  projects that are actually deployed and live; entries with
  `placeholder: true` are stand-ins to be replaced, not real content.
- **Homepage panels** (`app/page.tsx`) are direct children of
  `components/StickyStack.tsx` marked `data-panel` with class `panel`,
  so each needs its own full-width opaque background. On the client,
  StickyStack makes each panel sticky, and as the next one slides over
  it the panel shrinks, dims and rounds its corners. A panel taller
  than the viewport sticks only once its bottom reaches the bottom of
  the screen. Elements marked `data-reveal` (`"fan-left"`/`"fan-right"`
  variants, stagger via the `--reveal-i` style) animate in on scroll.
  The CSS is gated on the `.motion` class, so without JS or with
  reduced motion the page scrolls normally. Anchor targets
  (`#experience`, `#work`) are zero-height `.stack-anchor` spans between panels,
  because a stuck panel's own position isn't its page position. Don't
  put ids on the panels for linking.
- **Case studies** are not panels. They're scenes (`data-scene`, a shade
  from 0 for the lightest ground to 1 for the darkest, spread evenly so
  the case studies darken step by step; the in-between greys use
  full-strength text, as the muted colours lack contrast there) inside
  one `.scene-panel` panel, and only their
  content scrolls while the background stays put. StickyStack sets
  `--scene` (which scene is at mid-screen, continuous) and
  `--scene-tone` (the ground, blending between light and dark at each
  boundary) on that panel, and `app/globals.css` paints the shared
  ground from them. Without `.motion`, each scene falls back to its
  own background. The `#project-<slug>` ids sit on the scenes
  themselves. That works for links from above (the folder cards),
  because a tall panel only sticks once its end is on screen.
- **Bridge backdrop** — `components/BridgeBackdrop.tsx` is the fixed
  background of the case studies: an inline SVG line drawing of the
  Clifton Suspension Bridge. The gorge is always there, and every other
  line draws itself (stroke offset) over its own `--from`/`--len` share
  of `--build`, which is `--scene` scaled to 0 to 1, so the bridge goes
  up continuously from the first case study to the last. One drawing
  rather than a set of images, because crossfading stills shows two
  pictures at once mid-scroll. The line colour follows `--scene-tone`.
  Each scene's `.scene-wash` fades the bridge behind its heading.
- **Tilt** (in `StickyStack`, mouse only, off without `.motion`) —
  `data-tilt="<max degrees>"` elements (the folder cards) lean towards the
  pointer, and the `data-depth` layers inside them step to their own
  `--depth` in px, so they shift against each other: the back sheets at
  20, the front sheet at 45 and the label at 60. The tilting element's
  parent is its hover area. Wrappers between the two need
  `data-tilt-layers`. `overflow`, `filter`, `backdrop-filter`,
  `clip-path` or `opacity` on any of these wrappers flattens the layers,
  so don't combine them with `data-reveal`.
- **Header state** — `StickyStack` sets `--page-progress` (0 to 1) and
  `data-section` (the id of the last `.stack-anchor` passed, absent above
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
- **Logo** — the bridge-shaped M in `components/SiteNav.tsx`, repeated in
  `app/icon.svg` (the favicon). Change both together.
- **`data/experience.ts`** — jobs, newest first. Each `Job` has a
  `slug`, a `summary` of the company, an `intro` (one sentence on the
  role), a `stack`, `figures` (big numbers that count up on scroll,
  `components/CountUp.tsx`), `groups` of points under short labels and
  a `screenshot` of the company's public site, which
  `lib/media.ts#resolveJobScreenshot` maps to
  `public/media/experience/<slug>/1.webp` and `1-sm.webp`. The homepage
  Experience section stays short: summary, intro, stack, screenshot and
  figures. The groups are only on the job's own page,
  `app/experience/[slug]/page.tsx` (pre-rendered with
  `generateStaticParams`). `components/StackChips.tsx` and
  `components/JobFigures.tsx` are shared by both.
  `data/projects.ts` also exports `sideProjects`, the small game cards
  under the project folders.
- **`data/portrait.ts`** — the portrait photo, shown in the footer and
  used for shared links. `lib/media.ts` checks at build time whether a
  media `src` exists under `public/`; missing files render as a labelled
  placeholder (`components/MediaSlot.tsx`), so adding the file is enough.
- **Server/client split** — `lib/posts.ts` and `lib/media.ts` use
  `fs`, so they only run in server components at build time.
  The `"use client"` files are `StickyStack` (which receives
  server-rendered panels as `children`), `CompareTabs`, `CountUp`,
  `NameBridge` and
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
