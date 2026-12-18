# PROFIQUE website

Studio website built with Next.js, TypeScript, Tailwind CSS and GSAP.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build with type check
npm run lint
```

## Change the content

| What | Where |
| --- | --- |
| Contact details, brand line, menu | `src/content/site.ts` |
| Projects and their stories | `src/content/projects.ts`, `src/content/brand-notes.ts` |
| Packs, logos and films on the Work page | `src/content/showcase.ts` |
| Instagram reels | `src/content/reels.ts` |
| Services, questions, journal, legal pages | `src/content/` |
| Images and videos | `public/work`, `public/reels` |

`src/content/art.json` holds the size of every image in `public/work`. Update it when an image changes.

Set `NEXT_PUBLIC_SITE_URL` to the final domain. Without it, Vercel's production address is used.
