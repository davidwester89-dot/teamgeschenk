# Teamgeschenk.nl

Statische site, zonder dependencies.

- Bouwen: `node build.mjs` (Node 18+), resultaat in `dist/`
- Inhoud: `src/pages.mjs`; layout, home, offerte, contact, voorwaarden, privacy en 404 in `build.mjs`
- Stijl: `src/style.css`; lettertypes (eigen server, OFL): `src/fonts/`; tekeningen (SVG): `src/art.mjs`; rekenhulpen, snelle indicatie en offertetool: `src/app.js`
- Het vestigingsadres staat nergens leesbaar in de uitvoer: het verschijnt na een klik op `/contact/`. De build stopt als het toch ergens in de HTML staat.

## Cloudflare Pages
- Build command: `node build.mjs`
- Build output directory: `dist`
- `_headers`, `_redirects` (www naar zonder www), `sitemap.xml` en `robots.txt` worden mee gebouwd.

Na livegang: sitemap indienen in Google Search Console en IndexNow pingen.
