# POLYMORPH

A React and Vite band site with a responsive gallery and local image downloads.

## Run locally

Use Node.js 22.13 or newer. Run `npm ci`, then `npm run dev`. Run `npm test` to check the lineup, media files and poster packs. Run `npm run build` to create the production site in `dist` and `npm run preview` to preview it.

## Editing

- Update the lineup, profiles and collection data in `src/collection.js`. The order matches the group poster.
- Update the site sections and viewer in `src/App.jsx`. The CSS and breakpoints are in `src/style.css`.
- The artwork, fonts, original logo and downloads live in `public/assets`. The browser icon is `public/icon.webp`.
- Keep the master ZIP and PDF in sync when refreshing the Signature artwork. The archive and previews are delivered as static files.

Copy the contents of `dist` to a static web host to serve the production build. This site has no server or account dependencies.

## Search and sharing

The production build renders the React homepage as HTML before the browser loads JavaScript. The band lineup, poster links and gallery entries come from `src/collection.js`. The filters switch between collections on the same page, so the sitemap lists one page with its artwork.

The canonical URL defaults to https://polymorph-band.harharheehee847.chatgpt.site/. When moving the site, set the public URL at build time with `SITE_URL=https://your-domain.example/ npm run build`. This updates the canonical link, social cards, MusicGroup structured data, robots.txt and sitemap.xml together. Keep the JPEG social preview at `public/assets/photos/blood-moon.jpg` in sync with the hero image and its dimensions in `scripts/metadata.js`.

After building, run `npm run preview` to check the page source, `/robots.txt` and `/sitemap.xml`. On a public host, check that these paths are accessible without signing in.
