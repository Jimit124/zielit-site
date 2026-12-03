# Zielit.com website

Multipage marketing site (20 pages) for **Zielit LLC** (Dallas, Texas): advertising, digital ads, EDDM, social media,
email, phone and WhatsApp marketing, AI privacy governance and privacy impact assessments.

- Static HTML/CSS/JS — no server and no `npm install` needed. `node build.js` writes the site to **`dist/`**.
- Living-feed 3D background (floating marketing cards and emoji reactions): Three.js · scroll animation: GSAP ScrollTrigger · smooth scroll: Lenis (all vendored, no CDN).
- Photography hot-linked from Unsplash (Unsplash License).

## Edit and build

```bash
node build.js      # regenerates dist/ (Node 18+)
npm run dev        # build + local preview at http://localhost:4173
```

Libraries are vendored in `assets/vendor/`. To update them: `npm install`, bump versions, then `npm run vendor`.

| What to change | Where |
| --- | --- |
| Email, phone, address, legal name, form key, preview mode (`noindex`), footer credit | `src/site.config.mjs` |
| Photos | `img` map in `src/site.config.mjs` |
| Service copy, FAQs, 3D shape and color | `src/services.mjs` |
| Home, Work, Process, About, FAQ pages | `src/pages-new.mjs` |
| Services, service pages, quote, contact, legal | `src/pages.mjs` |
| Header, footer, `<head>` | `src/layout.mjs` |
| Styles | `assets/css/style.css` |
| Interactions, forms | `assets/js/main.js` |
| 3D floating cards per page | `assets/js/scene.js` (`SETS`) |

## Contact and quote forms

Forms post to [Web3Forms](https://web3forms.com) (free). Create an access key for `info@zielit.com`, paste it into
`web3formsKey` in `src/site.config.mjs`, then run `npm run build`. Until then, forms open the visitor's email app
with the message pre-filled.

## Publishing

Same settings as other DataSpark client sites:

- **Cloudflare Pages / Vercel:** build command `node build.js`, output directory `dist`.

The site is in preview mode (`noindex: true`), hidden from search engines. At launch: connect `zielit.com`,
set `noindex: false` in `src/site.config.mjs`, rebuild, and submit `sitemap.xml` in Google Search Console.
