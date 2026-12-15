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
- Believability meter that drops as lateness rises
- Optional audience picker (Anyone, Work, Date, Friends, Class) that rewrites the wording
- Card flip on every generate, and never the same excuse twice in a row
- Shake at 2 hrs, plus confetti at next day and not coming at all
- Copy button and Share button (Web Share API, with a clipboard fallback)
- Dark mode that follows the system setting
- Responsive from 320px to desktop, 44px+ tap targets, no horizontal scroll, safe-area aware, reduced-motion friendly

## Add your own excuses

Edit `src/excuses.ts`. Each tier has an `excuses` array. Audience wrappers live in the `WRAP` object at the bottom.

## Notes

- `public/og.png` is the social preview. For OG and Twitter cards to work once deployed, make the `og:image` and `twitter:image` URLs in `index.html` absolute.
- Dev server port is set in `vite.config.ts` (5180).
