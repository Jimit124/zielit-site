// Builds the static site into /dist. No npm install needed: libraries are vendored in assets/vendor.
import { mkdirSync, writeFileSync, cpSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { services } from '../src/services.mjs';
import { site } from '../src/site.config.mjs';
import * as P from '../src/pages.mjs';
import * as N from '../src/pages-new.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'dist');

if (existsSync(out)) rmSync(out, { recursive: true });
mkdirSync(join(out, 'services'), { recursive: true });

// static assets
cpSync(join(root, 'assets'), join(out, 'assets'), { recursive: true });

const pages = {
  'index.html': N.home(),
  'work.html': N.workPage(),
  'process.html': N.processPage(),
  'about.html': N.aboutPage(),
  'faq.html': N.faqPage(),
  'services.html': P.servicesPage(),
  'quote.html': P.quotePage(),
  'contact.html': P.contactPage(),
  'privacy-policy.html': P.privacyPage(),
  'terms.html': P.termsPage(),
  '404.html': P.notFound(),
};
for (const s of services) pages[`services/${s.slug}.html`] = P.servicePage(s);

for (const [file, html] of Object.entries(pages)) writeFileSync(join(out, file), html);
writeFileSync(join(out, '.nojekyll'), '');
writeFileSync(join(out, 'robots.txt'), site.noindex ? 'User-agent: *\nDisallow: /\n' : 'User-agent: *\nAllow: /\nSitemap: https://zielit.com/sitemap.xml\n');
if (site.noindex) console.log('Preview mode: hidden from search engines until launch (noindex).');
writeFileSync(
  join(out, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(pages)
    .filter((f) => f !== '404.html')
    .map((f) => `  <url><loc>https://zielit.com/${f === 'index.html' ? '' : f}</loc></url>`)
    .join('\n')}\n</urlset>\n`
);
console.log(`Built ${Object.keys(pages).length} pages into dist/`);
