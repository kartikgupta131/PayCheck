# PayCheck: check before you pay (a NeuroCall concept)

A go-to-market concept for **Neural Defend's NeuroCall**, aimed at freight, logistics and supply chain.
Built by a student team at **The Next Bet**, Tumkur. **Not an official Neural Defend website.**

## Run it on your laptop
```bash
npm install
npm run dev        # opens http://localhost:5173
```

## Put it online (Vercel)
1. Push this folder to a new GitHub repo. Don't push `node_modules` or `dist`; `.gitignore` already skips them.
2. On vercel.com: **Add New → Project → import the repo**.
3. Vercel detects **Vite** on its own: build command `npm run build`, output folder `dist`. Click **Deploy**.

## Pages
| Address | What's on it |
|---|---|
| `/` | **PayCheck home**: hero → who needs it (transport + international trade) → try PayCheck (7 calls, CLONED / ORIGINAL) → why now (sourced numbers) → how it works → how to get started (pilot offer, savings calculator, common doubts, first 10 to call) → CTA |
| `/business-case` | Business case from the brief: one-line use case, 10 use cases scored (9 dropped, with reasons), the buyer, cost vs price, doubts, first 10 companies and why they'd say yes |
| `/platform` | NeuroCall platform: problem, dispatcher call simulation, industries, why Neural Defend |
| `/proof` | Independent Proof: Podonos benchmark comparison |
| `/network` | Global Network: 3D logistics map and network monitor (demo data) |

`vercel.json` sends every address to `index.html`, so all pages work after deploy and on refresh. `/paycheck` opens the home page.

## Add your video (optional)
Save your 60–90 second video as `public/media/paycheck-video.mp4`. A "Watch · 60 seconds" section then appears under the hero. Without the file, that section stays hidden.

## What's inside
| Folder / file | What it does |
|---|---|
| `src/lib/data.ts` | **All text, numbers and sources.** Edit copy here. |
| `src/sections/` | Hero, Problem, NeuroCall demo, How it works, Industries, Global map, Why, Benchmark, PayCheck, Final CTA |
| `src/lib/router.ts` | Tiny router for the `/network` and `/proof` pages |
| `src/components/PageShell.tsx` | Back link and "Next" link around the standalone pages |
| `src/three/GlobeCanvas.tsx` | 3D Earth: coastline dots, route arcs, cargo packets, hubs, scan ring, atmosphere |
| `src/three/MapCanvas.tsx` | 3D world map: routes, moving trucks, clickable hubs, flagged routes (demo) |
| `src/components/ui.tsx` | Magnetic buttons, tilt cards, word reveals, counters, modal, lazy 3D loader |
| `scripts/land-points.mjs` | Regenerates the coastline dots from Natural Earth (public domain) |

Stack: React, Vite, TypeScript, Tailwind CSS 4, Framer Motion, Three.js, React Three Fiber, Drei, Lenis, Lucide.

## Honesty rules this site follows
- Industry numbers carry a source link: the FBI IC3 advisory (30 Apr 2026) and Verisk CargoNet (Q2 2026). They are **total cargo-theft** numbers, not voice-cloning losses.
- Neural Defend facts (#1 of 28 in Podonos, 3 wrong of 4,524 clips, 24 hours to go live) come from the official Next Bet brief.
- The call simulation, network monitor and hub activity are **simulated** and labelled on screen.
- Features marked **Proposed** (speaker verification, risk scoring, TMS workflows) are our ideas, not current NeuroCall features.
- No forms, no login, no data collected. "Request a Demo" points to neuraldefend.com.

## Performance and accessibility
- The 3D scenes load only when they scroll near the screen, so the first page load doesn't include Three.js.
- Phones get fewer particles. If WebGL is unavailable, a CSS globe appears instead.
- With the "reduce motion" setting on, smooth scrolling and animations are switched off.
