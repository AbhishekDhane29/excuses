# ⏰ Running Late Excuse Generator

Tell it how late you are. It tells you why. The later you are, the more unhinged the excuse.

Vite + React + TypeScript + plain CSS. Fully client-side. No API, no AI calls: every excuse is hand-written (100+ of them).

## Run it

```bash
npm install
npm run dev      # http://localhost:5180 (also on your LAN, so you can open it on your phone)
npm run build    # production build in dist/
npm run preview  # serve the production build
```

## Features

- 8 lateness chips: 2 min, 5 min, 15 min, 30 min, 1 hr, 2 hrs, next day, not coming at all
- Excuse absurdity escalates with lateness: believable (traffic, alarm) to weird to "just gonna say i got called for jury duty. indefinitely"
- 100+ hand-written excuses, 12+ per tier
- Karma points for lying: the top-left banner shows a karma count that drops with every excuse (worse lies cost more). Saved in localStorage
- "next birth" badge on the top right: a reincarnation ladder that gets worse as karma drops, from "still human (barely)" through golden retriever, house cat, pigeon, mosquito and cockroach down to "a printer that says paper jam" (which switches to Comic Sans)
- Optional audience picker (Anyone, Work, Date, Friends, Class) that rewrites the wording
- Card flip on every generate, and never the same excuse twice in a row
- Shake at 2 hrs, plus confetti at next day and not coming at all
- "made in figma. 0 auto layout. aligned by eye and vibes." note under the button
- Dark mode that follows the system setting
- Responsive from 320px to desktop, 44px+ tap targets, no horizontal scroll, safe-area aware, reduced-motion friendly

## Add your own excuses

Edit `src/excuses.ts`. Each tier has an `excuses` array. Audience wrappers live in the `WRAP` object at the bottom.

## Notes

- `public/og.png` is the social preview. For OG and Twitter cards to work once deployed, make the `og:image` and `twitter:image` URLs in `index.html` absolute.
- Dev server port is set in `vite.config.ts` (5180).
