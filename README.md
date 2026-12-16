# POLYMORPH

A React and Vite band site with a responsive gallery and local image downloads.

## Run locally

Use Node.js 22.13 or newer. Run `npm ci`, then `npm run dev`. Run `npm test` to check the lineup, media files and poster packs. Run `npm run build` to create the production site in `dist` and `npm run preview` to preview it.

## Editing

- Update the lineup, profiles and collection data in `src/collection.js`. The order matches the group poster.
- Update the site sections and viewer in `src/main.jsx`. The CSS and breakpoints are in `src/style.css`.
- The artwork, fonts, original logo and downloads live in `public/assets`. The browser icon is `public/icon.webp`.
- Keep the master ZIP and PDF in sync when refreshing the Signature artwork. The archive and previews are delivered as static files.

Copy the contents of `dist` to a static web host to serve the production build. This site has no server or account dependencies.
