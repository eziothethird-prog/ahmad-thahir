# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Personal site for ahmadthahir.com. Next.js 15 App Router, React 19, TypeScript strict, bilingual ID/EN, no test or lint scripts.

## Commands

- `npm run dev` - dev server on http://localhost:3100
- `npm run build` - static export (`output: "export"` in `next.config.mjs`) into `out/`; this is the only check besides `tsc`
- `npm start` - serves `out/` on :3100 via `npx serve`
- `node scripts/shots.cjs` - Playwright re-capture of live project sites into `public/img/shots/` (env `PW`, `CH` optional)

## Architecture

- Single page: `app/page.tsx` renders `components/Site.tsx` (the whole UI); `components/Gallery.tsx` is the only other component. `app/layout.tsx` holds metadata, JSON-LD and fonts; `robots.ts`/`sitemap.ts` for SEO.
- All copy lives in `lib/content.ts` (`C`, bilingual `L = {id, en}`, social links, CV, planner rules, `plan()`); client work (`WORK`) and side projects (`SIDE`) in `lib/projects.ts`. Edit these, not JSX, for text changes.
- Social links with an empty `href` (YouTube, Steam, Discord) are hidden automatically.
- Styling is one file, `app/globals.css` (design direction in `.taste-skill/direction.json`).
- `content-research/projects.md` is source notes for the copy (not shipped); read its "caveats" section before writing about projects.

## Deploy (Hostinger shared hosting, static files)

Build, zip `out/` contents, scp to `domains/ahmadthahir.com/`, unzip into `public_html`, then chmod dirs 755 / files 644 (unzip leaves world-writable). Exact commands are in README.md; server details and key path in DEPLOY.local.md (gitignored). Vercel also works.

## Gotchas

- Never delete `public/google98c1d5a2b8646dcb.html` (Search Console verification).
- Hostinger's CDN may serve a stale 404 for a few minutes after a new file appears.
- Privacy rules for copy: no school name for SIPORENNU (no screenshot/link), no names of private individuals, no jamaah data, family ties, internal CV notes or prospect-branded demos. Code is AI-assisted and stated as such; never claim hand-written.
- Natural Liveaboard is Laravel + Filament, not Next.js; do not present spec-only/demo items as shipped.
- README does not explain how this differs from the sibling `E:\Project\ahmadthahir`.
