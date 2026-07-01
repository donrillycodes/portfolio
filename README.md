# Emmanuel Oyenuga — Portfolio

A personal portfolio built with Next.js (App Router), TypeScript, and Tailwind CSS. Includes an MDX-powered Writing section for essays and poems.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

- `src/app/` — pages (Home/About, Projects, Writing, Contact)
- `src/lib/data.ts` — your bio, skills, and project info (edit this to update content)
- `src/lib/posts.ts` — reads and parses the MDX writing files
- `content/writing/*.mdx` — your essays and poems
- `public/images/` — where photos go (see below)

## Publishing new writing

Add a new file to `content/writing/`, e.g. `my-new-piece.mdx`:

```md
---
title: "My New Piece"
date: "2026-07-01"
excerpt: "One sentence describing it."
type: "essay"   # or "poem" or "note"
---

Your writing goes here, in Markdown.
```

Commit and push — it appears automatically on `/writing`. No CMS, no database.

## Pictures to add

The site has placeholder slots for these — everything else works without them, but they'll make it feel finished:

1. **Headshot** — `public/images/headshot.jpg` (square, at least 400x400px). Shown in the hero on the homepage. Then in `src/app/page.tsx`, swap the placeholder `<div>` for an `<Image>` tag (commented instructions are right above it).
2. **GivHive screenshot(s)** — `public/images/givhive-dashboard.png`. Screenshot the live site at https://foodshare-web-fawn.vercel.app — the landing hero and/or the NGO dashboard view both work well.
3. **ElevateU screenshots** — `public/images/elevateu-screens.png`. Your repo already has real app screens at `assets/screens/` (signup, login, dashboard, chat) — combine a couple into one image, or swap in the individual files.

Then in `src/app/projects/page.tsx`, replace the dashed placeholder box with an `<Image>` (or a small gallery) once the files are in place.

## Deploying to Vercel

1. Push this project to a GitHub repository.
2. Go to https://vercel.com/new and import that repository.
3. Framework preset: Vercel auto-detects Next.js — no config needed.
4. Click Deploy.

Every push to your main branch redeploys automatically, and every pull request gets its own preview URL.
