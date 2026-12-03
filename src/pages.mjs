import { site, img } from './site.config.mjs';
import { services, reach, govern } from './services.mjs';
import { page, icon } from './layout.mjs';

export const cta = (b, title = 'Ready to be impossible to ignore?', text = 'Tell us what you want to grow. You will get a clear plan, a channel mix and a fixed quote within two business days.') => `
<section class="cta-band">
  <div class="wrap cta-inner" data-reveal>
    <div class="cta-blobs" aria-hidden="true"><span></span><span></span><span></span></div>
    <h2 class="display-l">${title}</h2>
    <p>${text}</p>
    <div class="btn-row">
      <a class="btn btn--primary btn--lg magnetic" href="${b}quote.html">Get your free quote ${icon.arrow}</a>
      <a class="btn btn--ghost btn--lg" href="mailto:${site.email}">${icon.mail} ${site.email}</a>
    </div>
  </div>
</section>`;

export const faqList = (faqs) => `
<div class="faq" data-faq>
  ${faqs
    .map(
      ([q, a]) => `
  <details class="faq-item">
    <summary><span>${q}</span><i>${icon.plus}</i></summary>
    <div class="faq-a"><p>${a}</p></div>
  </details>`
    )
    .join('')}
</div>`;

// Two crossing ribbons that drift in opposite directions; JS speeds them up with scroll velocity.
const EMOJI = { Advertising: '📣', EDDM: '📬', 'Paid ads': '🎯', Social: '💬', Email: '✉️', Phone: '📞', WhatsApp: '🟢', 'AI governance': '🤖', Privacy: '🔒', Reach: '📣', Respond: '💬', Convert: '🎯', Protect: '🛡️', 'Same idea': '💡', 'Every channel': '📡' };
const ribbonItems = (words, withIcons) => words.map((w) => `<span class="r-item">${withIcons && EMOJI[w] ? `<i>${EMOJI[w]}</i>` : ''}<span>${w}</span></span><span class="r-spark">✦</span>`).join('');
export const marquee = (words, cls = '', words2) => {
  const a = ribbonItems(words, true);
  const b = ribbonItems(words2 || [...words].reverse(), false);
  return `
<div class="ribbons ${cls}" aria-hidden="true">
  <div class="ribbon ribbon--a"><div class="ribbon-track" data-ribbon="-1">${a.repeat(3)}</div></div>
  <div class="ribbon ribbon--b"><div class="ribbon-track" data-ribbon="1">${b.repeat(3)}</div></div>
</div>`;
};

/* ------------------------------------------------------------ SERVICES */
export function servicesPage() {
  const b = '';
  const row = (s, i) => `
  <a class="svc-row" href="services/${s.slug}.html" style="--c:${s.color}" data-img="${s.image.replace('w=1600', 'w=700')}" data-reveal>
    <span class="svc-name">${s.name}</span>
    <span class="svc-short">${s.short}</span>
    <span class="svc-go">${icon.arrow}</span>
  </a>`;
  const body = `
<section class="page-hero page-hero--scene">
  <canvas id="scene" class="scene" data-theme="home" aria-hidden="true"></canvas>
  <div class="wrap page-hero-inner">
    <h1 class="display-xl" data-hero>Everything you need to grow, and nothing that puts trust at risk.</h1>
    <p class="hero-sub" data-hero>Nine services in two practices. Use one, or combine them into a single campaign run by one team.</p>
    <div class="btn-row" data-hero><a class="btn btn--primary btn--lg magnetic" href="quote.html">Get a free quote ${icon.arrow}</a></div>
  </div>
</section>

${marquee(['Reach', 'Respond', 'Convert', 'Protect'], 'ribbons--alt')}

<section class="section">
  <div class="wrap">
    <div class="svc-group-head" data-reveal>
      <h2 class="display-m">Marketing and advertising</h2>
      <p>Seven channels that put your brand in front of the right people, from their mailbox to their phone.</p>
    </div>
    <div class="svc-list" data-svc-list>${reach.map(row).join('')}</div>
  </div>
</section>

<section class="section t-dark">
  <div class="wrap">
    <div class="svc-group-head" data-reveal>
      <h2 class="display-m">Privacy and AI governance</h2>
      <p>Guardrails for the data and AI behind your marketing, documented so you can prove it.</p>
    </div>
    <div class="svc-list" data-svc-list>${govern.map(row).join('')}</div>
  </div>
</section>
<div class="svc-float" aria-hidden="true" data-svc-float><img alt=""></div>

<section class="section">
  <div class="wrap combo">
    <div data-reveal>
      <h2 class="display-m">Better together</h2>
      <p class="lede">Channels work harder when they back each other up. A few combinations our clients love:</p>
    </div>
    <div class="combo-grid">
      ${[
        ['Grand opening', 'EDDM postcards + geo-targeted social ads + opening-week email', '#FFB547'],
        ['Lead machine', 'Google Ads + landing page + phone follow-up within five minutes', '#5B6CFF'],
        ['Customer comeback', 'Email win-back flow + WhatsApp offer + retargeting ads', '#2EE6C9'],
        ['Responsible AI launch', 'Privacy impact assessment + AI governance policy + launch campaign', '#FF4D9D'],
      ]
        .map(([t, d, c]) => `<div class="combo-card tilt" style="--c:${c}" data-reveal><h3>${t}</h3><p>${d}</p></div>`)
        .join('')}
    </div>
  </div>
</section>
${cta(b)}`;
  return page({ b, title: 'Services', description: 'Advertising, digital ads, EDDM direct mail, social media, email, phone and WhatsApp marketing, plus AI privacy governance and privacy impact assessments from Zielit.', body, active: 'services', scene: 'page' });
}

/* ------------------------------------------------------- SERVICE DETAIL */
export function servicePage(s) {
  const b = '../';
  const related = services.filter((x) => x.slug !== s.slug && (x.group === s.group || x.group !== s.group)).filter((x, i, arr) => x.group === s.group).slice(0, 2);
  const cross = services.find((x) => x.group !== s.group);
  const rel = [...related, cross].slice(0, 3);
  const body = `
<section class="page-hero page-hero--scene svc-hero" style="--c:${s.color}">
  <canvas id="scene" class="scene" data-theme="${s.slug}" aria-hidden="true"></canvas>
  <div class="wrap page-hero-inner">
    <nav class="crumbs" aria-label="Breadcrumb" data-hero><a href="${b}index.html">Home</a><span>/</span><a href="${b}services.html">Services</a><span>/</span><span aria-current="page">${s.name}</span></nav>
    <p class="svc-pill" data-hero><span class="dot" style="--c:${s.color}"></span>${s.group === 'reach' ? 'Marketing and advertising' : 'Privacy and AI governance'}</p>
    <h1 class="display-xl" data-hero>${s.headline}</h1>
    <p class="hero-sub" data-hero>${s.intro}</p>
    <div class="btn-row" data-hero>
      <a class="btn btn--primary btn--lg magnetic" href="${b}quote.html?service=${s.slug}">Get my ${s.name} quote ${icon.arrow}</a>
      <a class="btn btn--ghost btn--lg" href="${b}contact.html">Talk to a strategist</a>
    </div>
  </div>
</section>

<section class="svc-banner" data-reveal>
  <div class="wrap"><div class="banner-frame"><img src="${s.image}" alt="${s.name} by Zielit" data-parallax></div></div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head" data-reveal>
      <h2 class="display-l">What’s included</h2>
      <p>Everything below is handled by the Zielit team. Choose the full package or just the pieces you need.</p>
    </div>
    <div class="deliv-grid">
      ${s.deliverables.map(([t, d]) => `<div class="deliv" style="--c:${s.color}" data-reveal><span class="deliv-ic">${icon.check}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}
    </div>
  </div>
</section>

${marquee([s.name, 'Zielit', s.name, 'Zielit'], 'ribbons--svc', ['Get noticed', 'Keep trust', 'Get noticed', 'Keep trust'])}

<section class="section">
  <div class="wrap steps-wrap">
    <div data-reveal>
      <h2 class="display-l">How it works</h2>
      <p class="lede">A clear process with a named owner for every step.</p>
    </div>
    <ol class="steps">
      ${s.steps.map(([t, d], i) => `<li class="step" style="--c:${s.color}" data-reveal><span class="step-n">${i + 1}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}
    </ol>
  </div>
</section>

<section class="section section--tint">
  <div class="wrap fit-grid">
    <div data-reveal>
      <h2 class="display-m">A great fit if…</h2>
      <ul class="ticks ticks--lg">${s.fit.map((f) => `<li>${icon.check} ${f}</li>`).join('')}</ul>
    </div>
    <div data-reveal>
      <h2 class="display-m">Common questions</h2>
      ${faqList(s.faqs)}
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <h2 class="display-m" data-reveal>Pairs well with</h2>
    <div class="rel-grid">
      ${rel
        .map(
          (r) => `
      <a class="tile tile--rel tilt" href="${r.slug}.html" style="--c:${r.color}" data-reveal>
        <img src="${r.image.replace('w=1600', 'w=800')}" alt="" loading="lazy">
        <span class="tile-shade"></span>
        <span class="tile-body"><span class="tile-tag">${r.name}</span><span class="tile-text">${r.short}</span><span class="tile-go">${icon.arrow}</span></span>
      </a>`
        )
        .join('')}
    </div>
  </div>
</section>
${cta(b, `Let’s plan your ${s.name.toLowerCase()} campaign.`, 'Share a few details and we will send a recommended plan and fixed quote within two business days.')}`;
  return page({ b, title: s.name, description: `${s.short} ${s.name} services from Zielit in ${site.city}, ${site.state}.`, body, active: 'services', scene: 'page' });
}

/* ---------------------------------------------------------------- QUOTE */
export function quotePage() {
  const b = '';
  const body = `
<section class="page-hero page-hero--compact">
  <div class="wrap page-hero-inner">
    <h1 class="display-xl" data-hero>Get a free, fixed quote</h1>
    <p class="hero-sub" data-hero>Three quick steps, about two minutes. A strategist will reply within two business days with a recommended plan and price.</p>
  </div>
</section>

<section class="section section--flush">
  <div class="wrap quote-grid">
    <form class="form-card quote-form" data-form="quote" data-steps novalidate>
      <input type="hidden" name="subject" value="New quote request from zielit.com">
      <input type="hidden" name="from_name" value="Zielit website">
      <input type="checkbox" name="botcheck" class="hp" tabindex="-1" autocomplete="off">
      <div class="progress"><span data-progress></span></div>
      <ol class="step-dots" aria-hidden="true"><li class="is-on">Services</li><li>Project</li><li>Contact</li></ol>

      <fieldset class="fstep is-active" data-step>
        <legend>Which services are you interested in?</legend>
        <p class="hint">Choose as many as you like.</p>
        <div class="pick-grid">
          ${services.map((s) => `<label class="pick" style="--c:${s.color}"><input type="checkbox" name="services" value="${s.name}" data-slug="${s.slug}"><span><i class="dot"></i>${s.name}</span></label>`).join('')}
          <label class="pick" style="--c:#EEF0FF"><input type="checkbox" name="services" value="Not sure yet"><span><i class="dot"></i>Not sure yet</span></label>
        </div>
        <p class="field-error" data-error-for="services">Choose at least one option to continue.</p>
      </fieldset>

      <fieldset class="fstep" data-step>
        <legend>Tell us about the project</legend>
        <div class="field">
          <label for="goal">Main goal</label>
          <select id="goal" name="goal" required>
            <option value="">Choose one</option>
            <option>Get more leads or sales</option><option>Launch something new</option><option>Build brand awareness</option>
            <option>Win back past customers</option><option>Get compliant with privacy or AI rules</option><option>Something else</option>
          </select>
        </div>
        <div class="field-row">
          <div class="field">
            <label for="budget">Monthly budget</label>
            <select id="budget" name="budget" required>
              <option value="">Choose a range</option>
              <option>Under $2,500</option><option>$2,500 – $5,000</option><option>$5,000 – $10,000</option><option>$10,000 – $25,000</option><option>$25,000+</option><option>Project-based</option>
            </select>
          </div>
          <div class="field">
            <label for="timeline">When do you want to start?</label>
            <select id="timeline" name="timeline" required>
              <option value="">Choose one</option><option>As soon as possible</option><option>Within a month</option><option>In 1–3 months</option><option>Just exploring</option>
            </select>
          </div>
        </div>
        <div class="field">
          <label for="details">Project details <span class="opt">(optional)</span></label>
          <textarea id="details" name="details" rows="4" placeholder="Your audience, locations, current marketing, anything that helps us quote accurately"></textarea>
        </div>
      </fieldset>

      <fieldset class="fstep" data-step>
        <legend>Where should we send your quote?</legend>
        <div class="field-row">
          <div class="field"><label for="q-name">Full name</label><input id="q-name" name="name" autocomplete="name" required></div>
          <div class="field"><label for="q-email">Work email</label><input id="q-email" name="email" type="email" autocomplete="email" required></div>
        </div>
        <div class="field-row">
          <div class="field"><label for="q-company">Company</label><input id="q-company" name="company" autocomplete="organization" required></div>
          <div class="field"><label for="q-phone">Phone <span class="opt">(optional)</span></label><input id="q-phone" name="phone" type="tel" autocomplete="tel"></div>
        </div>
        <div class="field"><label for="q-web">Website <span class="opt">(optional)</span></label><input id="q-web" name="website" type="url" placeholder="https://"></div>
        <label class="consent"><input type="checkbox" name="consent" value="yes" required><span>I agree that Zielit may contact me about this request. See our <a href="privacy-policy.html">privacy policy</a>.</span></label>
      </fieldset>

      <div class="form-nav">
        <button type="button" class="btn btn--ghost" data-prev hidden>Back</button>
        <button type="button" class="btn btn--primary" data-next>Continue ${icon.arrow}</button>
        <button type="submit" class="btn btn--primary" data-submit hidden>Send quote request ${icon.arrow}</button>
      </div>
      <div class="form-status" role="status" aria-live="polite" data-status></div>
    </form>

    <aside class="quote-aside">
      <div class="aside-card" data-reveal>
        <h2>What happens next</h2>
        <ol class="mini-steps">
          <li><b>Within 1 business day</b> A strategist reviews your request and may email a question or two.</li>
          <li><b>Within 2 business days</b> You receive a recommended channel mix, timeline and fixed quote.</li>
          <li><b>When you are ready</b> A free 30-minute call to walk through the plan. No obligation.</li>
        </ol>
      </div>
      <div class="aside-card aside-card--img" data-reveal>
        <img src="${img.strategy.replace('w=1600', 'w=800')}" alt="Strategists reviewing a campaign plan" loading="lazy">
        <p>Prefer email? Write to <a href="mailto:${site.email}">${site.email}</a></p>
      </div>
    </aside>
  </div>
</section>`;
  return page({ b, title: 'Get a free quote', description: 'Request a free, fixed quote for advertising, EDDM, digital ads, social, email, phone, WhatsApp marketing or privacy governance from Zielit.', body, bodyClass: 'is-form' });
}

/* -------------------------------------------------------------- CONTACT */
export function contactPage() {
  const b = '';
  const body = `
<section class="page-hero page-hero--compact">
  <div class="wrap page-hero-inner">
    <h1 class="display-xl" data-hero>Let’s talk about your next campaign</h1>
    <p class="hero-sub" data-hero>Questions, ideas or a project brief: send a message and a strategist will reply within one business day.</p>
  </div>
</section>

<section class="section section--flush">
  <div class="wrap contact-grid">
    <form class="form-card" data-form="contact" novalidate>
      <input type="hidden" name="subject" value="New contact message from zielit.com">
      <input type="hidden" name="from_name" value="Zielit website">
      <input type="checkbox" name="botcheck" class="hp" tabindex="-1" autocomplete="off">
      <div class="field-row">
        <div class="field"><label for="c-name">Full name</label><input id="c-name" name="name" autocomplete="name" required></div>
        <div class="field"><label for="c-email">Email</label><input id="c-email" name="email" type="email" autocomplete="email" required></div>
      </div>
      <div class="field-row">
        <div class="field"><label for="c-company">Company <span class="opt">(optional)</span></label><input id="c-company" name="company" autocomplete="organization"></div>
        <div class="field">
          <label for="c-topic">Topic</label>
          <select id="c-topic" name="topic" required>
            <option value="">Choose one</option><option>Marketing or advertising</option><option>Privacy or AI governance</option><option>Partnership</option><option>Careers</option><option>Something else</option>
          </select>
        </div>
      </div>
      <div class="field"><label for="c-msg">Message</label><textarea id="c-msg" name="message" rows="6" required placeholder="How can we help?"></textarea></div>
      <label class="consent"><input type="checkbox" name="consent" value="yes" required><span>I agree that Zielit may contact me about this message. See our <a href="privacy-policy.html">privacy policy</a>.</span></label>
      <button type="submit" class="btn btn--primary btn--lg">Send message ${icon.arrow}</button>
      <div class="form-status" role="status" aria-live="polite" data-status></div>
    </form>

    <aside class="contact-aside">
      <a class="info-card" href="mailto:${site.email}" data-reveal><span class="info-ic">${icon.mail}</span><span><small>Email</small><strong>${site.email}</strong></span></a>
      ${site.phone ? `<a class="info-card" href="tel:${site.phone.replace(/[^+\d]/g, '')}" data-reveal><span class="info-ic">${icon.phone}</span><span><small>Phone</small><strong>${site.phone}</strong></span></a>` : ''}
      <div class="info-card" data-reveal><span class="info-ic">${icon.pin}</span><span><small>Based in</small><strong>${site.city}, ${site.state}</strong></span></div>
      <div class="info-card" data-reveal><span class="info-ic">${icon.clock}</span><span><small>Hours</small><strong>Monday to Friday, 9am – 6pm CT</strong></span></div>
      <div class="map-card" data-reveal>
        <iframe title="Map of ${site.city}, ${site.state}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent(site.city + ', ' + site.state)}&z=11&output=embed"></iframe>
      </div>
    </aside>
  </div>
</section>
${cta(b, 'Already know what you need?', 'Skip the back-and-forth. Our quote form takes two minutes and gets you a fixed price fast.')}`;
  return page({ b, title: 'Contact', description: `Contact Zielit in ${site.city}, ${site.state}. Email ${site.email} or send a message about marketing, advertising or privacy governance.`, body, active: 'contact' });
}

/* ---------------------------------------------------------------- LEGAL */
const legal = (title, intro, sections) => {
  const toc = sections.map(([h], i) => `<li><a href="#s${i + 1}">${h}</a></li>`).join('');
  const content = sections.map(([h, html], i) => `<section id="s${i + 1}"><h2>${i + 1}. ${h}</h2>${html}</section>`).join('');
  const body = `
<section class="page-hero page-hero--compact page-hero--legal">
  <div class="wrap page-hero-inner">
    <h1 class="display-xl" data-hero>${title}</h1>
    <p class="hero-sub" data-hero>Last updated ${site.legalUpdated}</p>
  </div>
</section>
<section class="section section--flush">
  <div class="wrap legal-grid">
    <aside class="legal-toc"><p>On this page</p><ol>${toc}</ol></aside>
    <article class="legal">${intro}${content}</article>
  </div>
</section>`;
  return body;
};

export function privacyPage() {
  const S = site;
  const body = legal(
    'Privacy policy',
    `<p class="lede">This privacy policy explains how ${S.legalName} (“${S.brand},” “we,” “us”) collects, uses and protects personal information when you visit ${S.domain} or use our services. We are a marketing, advertising and privacy governance company based in ${S.city}, ${S.state}.</p>`,
    [
      ['Information we collect', `<p>We collect information you give us directly, such as when you fill in our contact or quote forms, email us or become a client. This may include your name, email address, phone number, company, website, budget, project details and the content of your messages.</p><p>We also collect limited technical information automatically when you visit our website, such as your browser type, device, pages viewed and approximate location derived from your IP address. Some of this is collected by the third-party services described below.</p>`],
      ['How we use information', `<ul><li>To respond to your inquiries and prepare quotes and proposals</li><li>To provide, manage and improve our services</li><li>To send service-related communications and, where you have agreed, marketing communications</li><li>To keep our website secure and prevent fraud or spam</li><li>To comply with legal obligations and enforce our terms</li></ul><p>We do not sell your personal information, and we do not use it for targeted advertising based on your activity across unrelated websites.</p>`],
      ['Client campaign data', `<p>When we run campaigns for clients, we may process personal data about our clients’ customers (for example, email lists or phone numbers for opted-in contacts). In that role we act as a service provider or processor on our client’s behalf and handle that data only according to our client’s instructions and our written agreement. Questions about that data should be directed to the business that collected it.</p>`],
      ['Phone, SMS and WhatsApp communications', `<p>We only place marketing calls or send marketing texts or WhatsApp messages to people who have given the consent required by law, including the Telephone Consumer Protection Act (TCPA) and applicable state rules. We honor the National Do Not Call Registry and internal do-not-contact requests. You can opt out of texts at any time by replying STOP, and out of WhatsApp messages by replying STOP or blocking the business account.</p>`],
      ['Email communications', `<p>Our marketing emails comply with the CAN-SPAM Act. Each one includes our identity and a working unsubscribe link. We process unsubscribe requests promptly.</p>`],
      ['Service providers we use', `<p>We share information with trusted service providers who help us operate our website and business, under contracts that limit their use of it. These include:</p><ul><li><b>Web3Forms</b>, which delivers form submissions from our website to our inbox</li><li><b>Google Fonts and Google Maps</b>, which load fonts and the embedded map on our contact page</li><li><b>Unsplash</b>, which serves some photographs displayed on our website</li><li>Email, hosting, CRM and productivity providers we use to run our business</li></ul><p>These providers may receive your IP address and browser information when their content loads.</p>`],
      ['Cookies', `<p>Our website does not set advertising cookies. Third-party services embedded in the site, such as Google Maps, may set their own cookies under their own policies. You can block or delete cookies in your browser settings.</p>`],
      ['How long we keep information', `<p>We keep inquiry and quote information for up to 24 months if you do not become a client, and client records for as long as our relationship lasts plus the period needed to meet legal, tax and accounting obligations. We then delete or anonymize it.</p>`],
      ['Your privacy rights', `<p>Depending on where you live, you may have the right to access, correct, delete or obtain a copy of your personal information, and to opt out of its sale, targeted advertising or profiling. Residents of Texas (under the Texas Data Privacy and Security Act), California (under the CCPA/CPRA) and other states with comprehensive privacy laws, as well as individuals in the European Economic Area and United Kingdom, can exercise these rights by emailing <a href="mailto:${S.email}">${S.email}</a>.</p><p>We will verify your request and respond within the time required by law, typically 45 days. If we decline your request, you may appeal by replying to our decision, and we will respond to your appeal within the legally required period. We will not discriminate against you for exercising your rights.</p>`],
      ['Security', `<p>We use reasonable administrative, technical and physical safeguards to protect personal information, including encryption in transit, access controls and vendor reviews. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.</p>`],
      ['Children’s privacy', `<p>Our website and services are intended for businesses and adults. We do not knowingly collect personal information from children under 13. If you believe a child has provided us information, contact us and we will delete it.</p>`],
      ['International visitors', `<p>We are based in the United States, and information we collect is stored and processed in the United States. If you contact us from outside the United States, you understand that your information will be transferred to and processed in the United States.</p>`],
      ['Changes to this policy', `<p>We may update this policy from time to time. When we do, we will change the “last updated” date above and, for material changes, provide additional notice where appropriate.</p>`],
      ['Contact us', `<p>${S.legalName}<br>${S.city}, ${S.state}, ${S.country}<br>Email: <a href="mailto:${S.email}">${S.email}</a>${S.phone ? `<br>Phone: ${S.phone}` : ''}</p>`],
    ]
  );
  return page({ b: '', title: 'Privacy policy', description: `How ${S.legalName} collects, uses and protects personal information.`, body, bodyClass: 'is-legal' });
}

export function termsPage() {
  const S = site;
  const body = legal(
    'Terms and conditions',
    `<p class="lede">These terms and conditions (“Terms”) govern your use of ${S.domain} (the “Site”), operated by ${S.legalName} (“${S.brand},” “we,” “us”). By using the Site, you agree to these Terms. If you do not agree, please do not use the Site.</p>`,
    [
      ['Use of the Site', `<p>You may use the Site for lawful purposes only. You agree not to attempt to gain unauthorized access to the Site, interfere with its operation, submit false or misleading information, send spam through our forms or use the Site in a way that violates any law.</p>`],
      ['Our services', `<p>Information on the Site describes our marketing, advertising and privacy governance services in general terms. It is not an offer. Any engagement is governed by a separate written proposal, statement of work or services agreement signed by both parties. If those documents conflict with these Terms, the signed agreement controls.</p>`],
      ['Quotes', `<p>Quotes and estimates provided through the Site or by email are based on the information you give us, are valid for 30 days unless stated otherwise and do not become binding until accepted in a signed agreement. Third-party costs such as ad spend, postage, printing and platform fees may change and are passed through as described in your agreement.</p>`],
      ['No legal advice', `<p>Our privacy and AI governance services, including privacy impact assessments, are consulting services. They are not legal advice and do not create an attorney–client relationship. You should consult a qualified attorney for legal opinions about your specific situation.</p>`],
      ['No guarantee of results', `<p>Marketing and advertising results depend on many factors outside our control, including market conditions, platform algorithms, competition and your products and pricing. Unless a signed agreement says otherwise, we do not guarantee specific results such as leads, sales, rankings or return on ad spend.</p>`],
      ['Intellectual property', `<p>The Site and its content, including text, graphics, logos, design and code, are owned by ${S.legalName} or its licensors and are protected by intellectual property laws. You may view and print pages for your personal or internal business use. You may not copy, modify, distribute or create derivative works without our written permission. Photographs from Unsplash are used under the Unsplash License. Ownership of client deliverables is set out in each client agreement.</p>`],
      ['Your submissions', `<p>When you submit information through the Site, you confirm that it is accurate and that you have the right to share it. You grant us permission to use it to respond to you and provide the services you request, as described in our <a href="privacy-policy.html">privacy policy</a>.</p>`],
      ['Third-party links and services', `<p>The Site may link to or embed third-party websites and services, such as Google Maps. We are not responsible for their content, policies or practices, and your use of them is at your own risk.</p>`],
      ['Disclaimer of warranties', `<p>The Site is provided “as is” and “as available.” To the fullest extent permitted by law, we disclaim all warranties, express or implied, including warranties of merchantability, fitness for a particular purpose and non-infringement. We do not warrant that the Site will be uninterrupted, error-free or free of harmful components.</p>`],
      ['Limitation of liability', `<p>To the fullest extent permitted by law, ${S.legalName} and its members, employees and contractors will not be liable for any indirect, incidental, special, consequential or punitive damages, or any loss of profits, revenue, data or goodwill, arising from your use of the Site. Our total liability for any claim relating to the Site will not exceed one hundred U.S. dollars (US$100).</p>`],
      ['Indemnification', `<p>You agree to indemnify and hold harmless ${S.legalName} from any claims, losses and expenses, including reasonable attorneys’ fees, arising from your misuse of the Site or violation of these Terms.</p>`],
      ['Governing law and venue', `<p>These Terms are governed by the laws of the State of ${S.governingLaw}, without regard to its conflict-of-law rules. Any dispute relating to these Terms or the Site will be brought exclusively in the state or federal courts located in Dallas County, ${S.governingLaw}, and you consent to their jurisdiction.</p>`],
      ['Changes to these Terms', `<p>We may update these Terms at any time by posting a revised version on the Site and changing the “last updated” date. Your continued use of the Site after changes are posted means you accept the revised Terms.</p>`],
      ['General', `<p>If any part of these Terms is found unenforceable, the rest remains in effect. Our failure to enforce a provision is not a waiver. These Terms, together with our privacy policy, are the entire agreement between you and us about the Site.</p>`],
      ['Contact', `<p>${S.legalName}<br>${S.city}, ${S.state}, ${S.country}<br>Email: <a href="mailto:${S.email}">${S.email}</a></p>`],
    ]
  );
  return page({ b: '', title: 'Terms and conditions', description: `Terms and conditions for using ${S.domain}, operated by ${S.legalName}.`, body, bodyClass: 'is-legal' });
}

export function notFound() {
  const body = `
<section class="page-hero page-hero--scene nf">
  <canvas id="scene" class="scene" data-theme="home" aria-hidden="true"></canvas>
  <div class="wrap page-hero-inner">
    <h1 class="display-xl" data-hero>This page missed the mailbox.</h1>
    <p class="hero-sub" data-hero>The link may be old or mistyped. Try one of these instead.</p>
    <div class="btn-row" data-hero><a class="btn btn--primary btn--lg" href="/index.html">Go to the homepage</a><a class="btn btn--ghost btn--lg" href="/services.html">See services</a></div>
  </div>
</section>`;
  return page({ b: '/', title: 'Page not found', description: 'Page not found.', body, scene: 'page' });
}
