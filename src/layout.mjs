import { site } from './site.config.mjs';
import { reach, govern } from './services.mjs';

export const icon = {
  arrow: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  mail: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m3 7 9 6 9-6" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
  pin: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="9.5" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
  phone: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
  check: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5 9-10" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  plus: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  chevron: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  clock: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
};

export const logo = (b) => `
<a class="logo" href="${b}index.html" aria-label="${site.brand} home">
  <svg class="logo-mark" viewBox="0 0 40 40" aria-hidden="true">
    <defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5B6CFF"/><stop offset=".55" stop-color="#FF4D9D"/><stop offset="1" stop-color="#FFB547"/></linearGradient></defs>
    <rect x="2" y="2" width="36" height="36" rx="11" fill="url(#lg)"/>
    <path d="M12 13h16L13 27h15" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="30" cy="11" r="2.6" fill="#fff"/>
  </svg>
  <span class="logo-word">zielit</span>
</a>`;

const navLink = (s, b) =>
  `<a href="${b}services/${s.slug}.html" class="mega-link"><span class="dot" style="--c:${s.color}"></span><span><strong>${s.name}</strong><small>${s.short}</small></span></a>`;

export function header(b, active = '') {
  return `
<a class="skip" href="#main">Skip to content</a>
<header class="site-header" data-header>
  <div class="wrap header-inner">
    ${logo(b)}
    <nav class="nav" aria-label="Main">
      <div class="has-mega">
        <a href="${b}services.html" class="nav-link ${active === 'services' ? 'is-active' : ''}" aria-haspopup="true">Services ${icon.chevron}</a>
        <div class="mega" role="menu">
          <div class="mega-col">
            <p class="mega-title">Marketing and advertising</p>
            ${reach.map((s) => navLink(s, b)).join('')}
          </div>
          <div class="mega-col mega-col--govern">
            <p class="mega-title">Privacy and AI governance</p>
            ${govern.map((s) => navLink(s, b)).join('')}
            <a class="mega-cta" href="${b}quote.html">
              <strong>Not sure where to start?</strong>
              <span>Tell us your goal and we will recommend the right mix of channels.</span>
              <em>Get a free quote ${icon.arrow}</em>
            </a>
          </div>
        </div>
      </div>
      <a href="${b}work.html" class="nav-link ${active === 'work' ? 'is-active' : ''}">Work</a>
      <a href="${b}process.html" class="nav-link ${active === 'process' ? 'is-active' : ''}">Process</a>
      <a href="${b}about.html" class="nav-link ${active === 'about' ? 'is-active' : ''}">About</a>
      <a href="${b}faq.html" class="nav-link ${active === 'faq' ? 'is-active' : ''}">FAQ</a>
      <a href="${b}contact.html" class="nav-link ${active === 'contact' ? 'is-active' : ''}">Contact</a>
    </nav>
    <a class="btn btn--primary btn--sm header-cta" href="${b}quote.html">Get a quote</a>
    <button class="burger" aria-label="Open menu" aria-expanded="false" data-burger><span></span><span></span></button>
  </div>
  <div class="mobile-nav" data-mobile-nav>
    <div class="wrap">
      <a href="${b}index.html">Home</a>
      <a href="${b}services.html">All services</a>
      <div class="mobile-sub">
        ${[...reach, ...govern].map((s) => `<a href="${b}services/${s.slug}.html"><span class="dot" style="--c:${s.color}"></span>${s.name}</a>`).join('')}
      </div>
      <a href="${b}work.html">Work</a>
      <a href="${b}process.html">Process</a>
      <a href="${b}about.html">About</a>
      <a href="${b}faq.html">FAQ</a>
      <a href="${b}contact.html">Contact</a>
      <a class="btn btn--primary" href="${b}quote.html">Get a quote</a>
    </div>
  </div>
</header>`;
}

export function footer(b) {
  const year = new Date().getFullYear();
  return `
<footer class="site-footer t-dark">
  <div class="footer-marquee" aria-hidden="true"><div class="marquee-track">${'<span>Let’s make some noise</span><span class="star">✦</span>'.repeat(6)}</div></div>
  <div class="wrap footer-grid">
    <div class="footer-brand">
      ${logo(b)}
      <p>Marketing, advertising and privacy governance from ${site.city}, ${site.state}. We help brands reach more people and keep their trust.</p>
      <a class="footer-email" href="mailto:${site.email}">${icon.mail} ${site.email}</a>
      ${site.phone ? `<a class="footer-email" href="tel:${site.phone.replace(/[^+\d]/g, '')}">${icon.phone} ${site.phone}</a>` : ''}
      <p class="footer-loc">${icon.pin} ${site.city}, ${site.state}</p>
    </div>
    <div>
      <p class="footer-title">Marketing</p>
      ${reach.map((s) => `<a href="${b}services/${s.slug}.html">${s.name}</a>`).join('')}
    </div>
    <div>
      <p class="footer-title">Governance</p>
      ${govern.map((s) => `<a href="${b}services/${s.slug}.html">${s.name}</a>`).join('')}
    </div>
    <div>
      <p class="footer-title">Company</p>
      <a href="${b}about.html">About</a>
      <a href="${b}work.html">Work</a>
      <a href="${b}process.html">Process</a>
      <a href="${b}faq.html">FAQ</a>
      <a href="${b}contact.html">Contact</a>
      <a href="${b}quote.html">Request a quote</a>
    </div>
  </div>
  <div class="wrap footer-base">
    <p>© ${year} ${site.legalName}. All rights reserved.${site.credit && site.credit.text ? ` <a class="credit" href="${site.credit.url}">${site.credit.text}</a>` : ''}</p>
    <nav aria-label="Legal"><a href="${b}privacy-policy.html">Privacy policy</a><a href="${b}terms.html">Terms and conditions</a></nav>
  </div>
</footer>`;
}

export function page({ b = '', title, description, body, active = '', scene = '', bodyClass = '' }) {
  const fullTitle = title ? `${title} | ${site.brand}` : `${site.brand} | Marketing, Advertising and Privacy Governance`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${fullTitle}</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="#F7F5FF">
<meta name="robots" content="${site.noindex ? 'noindex' : 'index, follow, max-image-preview:large'}">
<meta property="og:title" content="${fullTitle}">
<meta property="og:description" content="${description}">
<meta property="og:type" content="website">
<link rel="icon" href="${b}assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://images.unsplash.com">
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Unbounded:wght@400;500;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${b}assets/css/style.css">
${scene ? `<script type="importmap">{"imports":{"three":"${b || './'}assets/vendor/three.module.min.js"}}</script>` : ''}
</head>
<body class="${bodyClass}" ${scene ? `data-scene="${scene}"` : ''}>
<div class="aurora" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
${header(b, active)}
<main id="main">
${body}
</main>
${footer(b)}
<script src="${b}assets/vendor/gsap.min.js"></script>
<script src="${b}assets/vendor/ScrollTrigger.min.js"></script>
<script src="${b}assets/vendor/lenis.min.js"></script>
<script>window.ZIELIT={web3formsKey:${JSON.stringify(site.web3formsKey)},email:${JSON.stringify(site.email)}};</script>
<script src="${b}assets/js/main.js"></script>
${scene ? `<script type="module" src="${b}assets/js/scene.js"></script>` : ''}
</body>
</html>`;
}
