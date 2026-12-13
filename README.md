# Buzz Tiger — buzztiger.in

Next.js 16 (App Router, static export) + GSAP 3 (ScrollTrigger, SplitText, Flip) + Lenis smooth scroll.
Fonts self-hosted: Archivo (variable width + weight) for display, Geist for text.
Colours kept from the original brand: #FF723B, #333333, #000000, #282828, #5C5C5C, #F2F2F2, #FFFFFF.

## Run
    npm install
    npm run dev          # http://localhost:3000
    npm run build        # static site in out/

## Deploy (Hostinger / any Apache host)
1. `npm run build`
2. Upload the **contents** of `out/` into `public_html` (includes `.htaccess`).
   The .htaccess forces https + www, 301-redirects the old page URLs to the new ones,
   and returns **410 Gone** for every old CMS path and the old spam posts so Google drops them.
3. Sub-folder hosting (e.g. GitHub Pages): `NEXT_PUBLIC_BASE_PATH=/repo-name npm run build`.

## Editing content
All copy, services, team, testimonials, press and the work gallery live in `lib/data.ts`.
Images are in `public/img/<group>/` and listed in `lib/manifest.json`.

## Contact form
Works on any static host: by default it opens the visitor's email app with the brief filled in.
To receive submissions directly, create a form endpoint (Formspree, Web3Forms, Basin…) and build with
`NEXT_PUBLIC_FORM_ENDPOINT=https://… npm run build`.

## Animation map
- `components/Preloader.tsx` count 0→100, tiger mark fills, wordmark writes on, orange curtain (once per visit)
- `components/Header.tsx` full-screen menu: circular reveal, stretching links, hover photo, drifting line drawings
- `components/Animate.tsx` data-attribute driven: `data-split`, `data-reveal`, `data-words`, `data-parallax`,
  `data-count`, `data-stack`, `data-zoom`
- `components/home/WorkScroller.tsx` pinned horizontal gallery
- `components/Cursor.tsx` cursor, magnetic buttons, sunglasses glints that follow the pointer
- Everything respects `prefers-reduced-motion`.

## Photo credits
Service and about-page photos are from [Unsplash](https://unsplash.com) (free to use under the Unsplash License).
All other images are Buzz Tiger's own client work.

Menu photos (`public/img/menu`), Unsplash IDs in order Home → Contact: photo-1559136555-9303baea8ebd, photo-1522071820081-009f0129c71c, photo-1552664730-d307ca884978, photo-1561070791-2526d30994b5, photo-1600880292203-757bb62b4baf, photo-1423666639041-f56000c27a9a.
