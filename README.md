# ahmadthahir-web

Personal site of Ahmad Thahir, for ahmadthahir.com. Next.js 15 (App Router), static export, bilingual ID/EN.

## Run

```
npm install
npm run dev        # http://localhost:3100
npm run build      # writes the static site to out/
```

## Where to edit

- `lib/content.ts`: all words (hero, intro, CV sheet, contact, planner rules), social links, stage photos.
- `lib/projects.ts`: client work (`WORK`) and side projects (`SIDE`).
- `app/globals.css`: tokens and layout. Design direction: taste-skill "split stage" (`.taste-skill/direction.json`).
- Empty link slots (YouTube, Steam, Discord) are hidden until an `href` is filled in `content.ts`.
- `scripts/shots.cjs` re-captures screenshots of the live project sites into `public/img/shots/`.

## Deploy

`out/` is plain files: upload to Hostinger shared hosting (public_html), or deploy the repo on Vercel and point ahmadthahir.com at it.

## Live deploy (Hostinger, since 2026-11-27)

Static files sit in `public_html` of ahmadthahir.com on Hostinger. Server address, user, port and key path are in `DEPLOY.local.md` (gitignored, local only).

```
npm run build
cd out && /c/Windows/System32/tar.exe -a -c -f ../site.zip *   # Windows tar; Git Bash's GNU tar makes a tarball, not a zip
scp site.zip to the server, unzip into public_html, then chmod dirs 755 / files 644
```

Unzip leaves files world-writable, hence the chmod. `public/.htaccess` maps clean URLs (/websites to websites.html) and the 404 page.

/websites is the Australian offer page; /demos/tuart-coast/ is the fictional plumber demo (noindex). Hostinger's CDN can keep a stale 404 for a few minutes after a new file appears.

`public/google98c1d5a2b8646dcb.html` is the Google Search Console verification file: never delete it.

`default.php` (Hostinger placeholder) is still in public_html; index.html wins over it.

## Privacy rules kept in the copy

- No school name for SIPORENNU (its live page shows the school name, so no screenshot or link).
- No names of private individuals (Natural Liveaboard collaborator, thesis student, sibling).
- No jamaah data, no family ties, no internal CV notes, no prospect-branded demos.

## Vercel

The old Vercel project (ahmad-thahir.vercel.app) keeps its last deployment: it redirects / to ahmadthahir.com and still serves /katering and /cv, whose links were already shared. `vercel.json` turns off auto-deploy from main so this static rebuild never replaces it.
