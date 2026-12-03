# Instructions for Claude: Zielit.com

Custom multipage site for Zielit LLC (a DataSpark Tech LLC client). It replaced the standard client template.
`node build.js` generates `dist/`; hosting runs the same command.

- Business details, photos, form key, `noindex` and footer credit: `src/site.config.mjs`.
- Service content and FAQs: `src/services.mjs`. Floating 3D cards per page: `SETS` in `assets/js/scene.js`.
- Page markup and copy: `src/pages-new.mjs` (home, work, process, about, faq) and `src/pages.mjs` (services, quote, contact, legal). Header, footer and `<head>`: `src/layout.mjs`.
- Styles: `assets/css/style.css`. Interactions and forms: `assets/js/main.js`. 3D scene: `assets/js/scene.js`.
- Use only facts the client provided. Never invent reviews, ratings, client logos, results or prices.
- Legal pages are drafts written for Texas; changes to them should be reviewed by the client's attorney.
- After editing, run `node build.js` and check the pages in a browser at desktop and phone widths.
