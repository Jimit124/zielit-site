import { site, img } from './site.config.mjs';
import { services, reach, govern } from './services.mjs';
import { page, icon } from './layout.mjs';
import { cta, faqList, marquee } from './pages.mjs';

/* Shared mock creatives for the sample café campaign (fictional brand "Brew & Bloom"). */
export const mock = {
  postcard: () => `
    <div class="post-card">
      <div class="post-art"><span>Fresh</span><span>start</span><span>Fridays</span></div>
      <div class="post-copy"><strong>Your first latte is on us.</strong><small>Bring this card to Brew &amp; Bloom, 2 blocks from you.</small><b>CODE: HELLO-NEIGHBOR</b></div>
    </div>`,
  reel: () => `
    <div class="phone"><div class="phone-notch"></div>
      <div class="reel">
        <div class="reel-top"><span class="avatar"></span>brewandbloom <em>Sponsored</em></div>
        <div class="reel-big">Free latte<br>this Friday ☕</div>
        <div class="reel-actions"><span>♥ 2.4k</span><span>💬 318</span><span>↗</span></div>
        <div class="reel-btn">Claim your coffee</div>
      </div>
    </div>`,
  email: () => `
    <div class="email-card">
      <div class="email-bar"><i></i><i></i><i></i></div>
      <p class="email-from"><b>Brew &amp; Bloom</b> · to you</p>
      <p class="email-subj">Hey neighbor, your free latte is waiting</p>
      <div class="email-hero">Fresh start Fridays</div>
      <span class="email-btn">Show my code</span>
      <small class="email-foot">You signed up at brewandbloom.com. Unsubscribe anytime.</small>
    </div>`,
  chat: () => `
    <div class="chat-card">
      <div class="chat-head"><span class="avatar"></span><b>Brew &amp; Bloom</b><small>Business account</small></div>
      <div class="bubble in">Hi Sam! Friday is Fresh Start Friday. Want us to save you a latte? ☕</div>
      <div class="bubble out">Yes please! 8am?</div>
      <div class="bubble in">Booked for 8:00. See you then! Reply STOP to opt out.</div>
    </div>`,
  search: () => `
    <div class="search-card">
      <div class="search-bar">🔍 coffee shop near me open now</div>
      <small>Sponsored</small>
      <span class="s-title">Brew &amp; Bloom | Free latte this Friday</span>
      <p>Two blocks from you. Fresh pastries, fast Wi-Fi, friendly faces.</p>
    </div>`,
  sms: () => `
    <div class="sms-card">
      <span class="meta">Text message · Today 9:41</span>
      <div class="sms-in">Brew &amp; Bloom: Your table for 4 is ready Friday at 8am. Reply YES to confirm.</div>
      <div class="sms-out">YES ☕</div>
      <div class="sms-in">Confirmed! Reply STOP to opt out.</div>
    </div>`,
  billboard: () => `
    <div class="board"><div class="board-face"><strong>Your neighborhood coffee is here.</strong><span>Brew &amp; Bloom · Opening Friday</span></div><div class="board-leg"></div></div>`,
  consent: () => `
    <div class="consent-card">
      <b>Campaign privacy check</b>
      <div class="consent-row"><i>✓</i>Email list is opt-in only</div>
      <div class="consent-row"><i>✓</i>SMS and WhatsApp consent on file</div>
      <div class="consent-row"><i>✓</i>Do Not Call list scrubbed</div>
      <div class="consent-row"><i>✓</i>Ad pixels behind cookie consent</div>
    </div>`,
};

const sampleNote = '<p class="note">Sample campaign for a fictional café, Brew &amp; Bloom, to show how one idea adapts to each channel.</p>';

/* ---------------------------------------------------------------- HOME */
export function home() {
  const b = '';
  const tiles = reach
    .map(
      (s, i) => `
    <a class="tile tile--${i} tilt" href="services/${s.slug}.html" style="--c:${s.color}" data-reveal>
      <img src="${s.image.replace('w=1600', 'w=900')}" alt="" loading="lazy">
      <span class="tile-shade"></span>
      <span class="tile-body"><span class="tile-tag">${s.name}</span><span class="tile-text">${s.short}</span><span class="tile-go">${icon.arrow}</span></span>
    </a>`
    )
    .join('');
  const steps = [
    ['Discover', 'A free strategy call to learn your goals, customers and budget.'],
    ['Plan', 'A channel mix, creative direction, timeline and fixed quote.'],
    ['Launch', 'Creative produced and campaigns live across every channel.'],
    ['Grow', 'Weekly tuning and a plain-language monthly report.'],
  ];

  const body = `
<canvas id="scene" class="scene scene--fixed" aria-hidden="true"></canvas>

<section class="hero">
  <div class="wrap hero-inner">
    <p class="hero-kicker" data-hero><span class="pulse-dot"></span>Marketing, advertising and privacy governance in ${site.city}</p>
    <h1 class="hero-title" data-hero>
      <span class="line">Get noticed in</span>
      <span class="line">every <span class="rotator" data-rotator><span>feed.</span><span>mailbox.</span><span>inbox.</span><span>phone.</span><span>chat.</span><span>search.</span></span></span>
      <span class="line line--soft">Keep every customer’s trust.</span>
    </h1>
    <p class="hero-sub" data-hero>Zielit plans and runs campaigns across advertising, direct mail, social, email, phone and WhatsApp, with privacy and AI governance built in from the first brief.</p>
    <div class="btn-row" data-hero>
      <a class="btn btn--primary btn--lg magnetic" href="quote.html">Get a free quote ${icon.arrow}</a>
      <a class="btn btn--ghost btn--lg" href="work.html">See sample work</a>
    </div>
  </div>
  <div class="hero-chips wrap" data-hero>
    ${services.map((s) => `<a class="chip" href="services/${s.slug}.html" style="--c:${s.color}"><span class="dot"></span>${s.name}</a>`).join('')}
  </div>
  <div class="scroll-cue" aria-hidden="true"><span></span></div>
</section>

${marquee(['Advertising', 'EDDM', 'Paid ads', 'Social', 'Email', 'Phone', 'WhatsApp', 'AI governance', 'Privacy'], '', ['Get noticed', 'Keep trust', 'Reach further', 'Stay compliant', 'Get noticed', 'Keep trust'])}

<section class="statement">
  <div class="wrap">
    <p class="statement-text" data-words>Most agencies chase attention. Most compliance firms slow you down. Zielit does both jobs in one team, so your campaigns reach further and your customers’ data stays protected the whole way.</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head" data-reveal>
      <h2 class="display-l">Seven channels.<br>One campaign.</h2>
      <p>Pick one channel or let us run the full mix. Every channel shares the same message, the same data and the same report.</p>
    </div>
    <div class="bento">${tiles}</div>
    <div class="section-foot"><a class="btn btn--ghost btn--lg" href="services.html">Compare all services ${icon.arrow}</a></div>
  </div>
</section>

<section class="section govern-band t-dark">
  <div class="wrap govern-grid">
    <div class="govern-copy" data-reveal>
      <h2 class="display-l">Privacy is part of the pitch.</h2>
      <p class="lede">Customers buy from brands they trust. We help you use data and AI responsibly, document it properly and say so with confidence.</p>
      <ul class="ticks">
        <li>${icon.check} Inventory every AI tool and data flow in your business</li>
        <li>${icon.check} Assess privacy risk before a campaign or product launches</li>
        <li>${icon.check} Align with NIST AI RMF, ISO/IEC 42001, GDPR and US state privacy laws</li>
      </ul>
    </div>
    <div class="govern-cards">
      ${govern.map((s) => `
      <a class="gcard tilt" href="services/${s.slug}.html" style="--c:${s.color}" data-reveal>
        <img src="${s.image.replace('w=1600', 'w=900')}" alt="" loading="lazy">
        <span class="gcard-body"><strong>${s.name}</strong><span>${s.short}</span><em>Learn more ${icon.arrow}</em></span>
      </a>`).join('')}
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head" data-reveal>
      <h2 class="display-l">One idea, every touchpoint</h2>
      <p>How a single launch for a neighborhood café could look across channels. Same offer, same voice, built for each format.</p>
    </div>
    <div class="mocks">
      <div class="mock mock--post tilt" data-reveal><div class="mock-label">EDDM postcard</div>${mock.postcard()}</div>
      <div class="mock tilt" data-reveal><div class="mock-label">Instagram reel</div>${mock.reel()}</div>
      <div class="mock mock--email tilt" data-reveal><div class="mock-label">WhatsApp broadcast</div>${mock.chat()}</div>
    </div>
    <div class="section-foot"><a class="btn btn--primary btn--lg" href="work.html">See the full campaign ${icon.arrow}</a></div>
  </div>
</section>

<section class="section section--tint">
  <div class="wrap">
    <div class="section-head" data-reveal>
      <h2 class="display-l">From first call to first results</h2>
      <p>Four clear steps, a named owner for each, and no surprises on your invoice.</p>
    </div>
    <div class="steps-teaser">
      ${steps.map(([t, d], i) => `<div class="pstep tilt" data-reveal><span class="pstep-n">${String(i + 1).padStart(2, '0')}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}
    </div>
    <div class="section-foot"><a class="link-arrow" href="process.html">See how we work ${icon.arrow}</a></div>
  </div>
</section>

${cta(b)}`;
  return page({ b, title: '', description: 'Zielit is a Dallas marketing and advertising agency offering EDDM, digital ads, social media, email, phone and WhatsApp marketing, plus AI privacy governance and privacy impact assessments.', body, scene: 'home', bodyClass: 'is-home' });
}

/* ---------------------------------------------------------------- WORK */
export function workPage() {
  const b = '';
  const find = (slug) => services.find((s) => s.slug === slug);
  const rows = [
    ['eddm', 'Every door on the block', 'An oversized postcard lands in every mailbox within a few blocks of the café. A unique code shows exactly how many neighbors walked in because of it.', mock.postcard],
    ['social-media', 'A reel people actually watch', 'A short, thumb-stopping reel with the same offer, boosted to locals who match the café’s best customers.', mock.reel],
    ['digital-ads', 'Found the moment they search', 'Search ads catch people typing “coffee near me”, with the free-latte offer right in the headline.', mock.search],
    ['email-marketing', 'A welcome that brings them back', 'Everyone who redeems a code joins an opt-in list and gets a welcome email, then a gentle reminder a week later.', mock.email],
    ['whatsapp-marketing', 'A chat that books the visit', 'Opted-in regulars get a friendly WhatsApp broadcast and can reserve their order in one tap.', mock.chat],
    ['phone-marketing', 'Texts that confirm, not spam', 'Group bookings get a text confirmation, with consent recorded and an easy way to opt out.', mock.sms],
    ['advertising', 'Big, local and impossible to miss', 'A billboard on the main road ties the whole campaign together for drivers who pass every day.', mock.billboard],
    ['privacy-impact-assessment', 'Privacy checked before launch', 'Before anything goes live, we check every list, pixel and message against consent and privacy rules.', mock.consent],
  ];
  const body = `
<section class="page-hero page-hero--compact">
  <div class="wrap page-hero-inner">
    <h1 class="display-xl" data-hero>One campaign. Eight touchpoints.</h1>
    <p class="hero-sub" data-hero>Follow a single idea, “Fresh Start Fridays” for a neighborhood café, as it travels from the mailbox to the phone. This is how Zielit turns one message into a campaign people meet everywhere.</p>
    <div data-hero>${sampleNote}</div>
  </div>
</section>

<section class="section section--flush">
  <div class="wrap case-rows">
    ${rows.map(([slug, h, p, m]) => { const s = find(slug); return `
    <article class="case-row" style="--c:${s.color}">
      <div class="case-mock tilt" data-reveal>${m()}</div>
      <div class="case-copy" data-reveal>
        <span class="case-tag"><span class="dot"></span>${s.name}</span>
        <h2 class="display-m">${h}</h2>
        <p class="lede">${p}</p>
        <a class="link-arrow" href="services/${s.slug}.html">About ${s.name.toLowerCase()} ${icon.arrow}</a>
      </div>
    </article>`; }).join('')}
  </div>
</section>

${marquee(['Same idea', 'Every channel', 'Same idea', 'Every channel'], 'ribbons--alt')}
${cta(b, 'Want a campaign like this for your brand?', 'Tell us your offer and audience. We will map it across the right channels and send a fixed quote within two business days.')}`;
  return page({ b, title: 'Work', description: 'See how Zielit turns one idea into a campaign across EDDM, social, search, email, WhatsApp, SMS and billboards, with privacy checks built in.', body, active: 'work' });
}

/* ------------------------------------------------------------- PROCESS */
export function processPage() {
  const b = '';
  const body = `
<section class="page-hero page-hero--compact">
  <div class="wrap page-hero-inner">
    <h1 class="display-xl" data-hero>How a campaign comes to life</h1>
    <p class="hero-sub" data-hero>Four steps from first call to first results. You always know what happens next, who owns it and what it costs.</p>
    <div class="btn-row" data-hero><a class="btn btn--primary btn--lg magnetic" href="quote.html">Start with a free quote ${icon.arrow}</a></div>
  </div>
</section>

<section class="work t-dark" id="work">
  <div class="work-pin">
    <div class="wrap work-head">
      <h2 class="display-l">Four steps, zero guesswork</h2>
      <p>Scroll to move through each step.</p>
    </div>
    <div class="work-track" data-hscroll>
      ${[
        ['Discover', 'A free strategy call to learn your goals, customers, budget and what has worked before. We also look at the data you already have and how it was collected.', 'Week 1', img.strategy],
        ['Plan', 'A channel mix, creative direction, timeline and fixed quote, plus a privacy check on every list and tool we plan to use.', 'Week 1–2', img.analytics],
        ['Launch', 'We write, design and produce the creative, build the campaigns and go live across every channel on the same day.', 'Week 3–6', img.team],
        ['Grow', 'Weekly optimization and a plain-language monthly report that ties every dollar to results, with clear next steps.', 'Ongoing', img.office],
      ].map(([t, d, w, im], i) => `
      <article class="step-card">
        <div class="step-img"><img src="${im.replace('w=1600', 'w=900')}" alt="" loading="lazy"></div>
        <div class="step-body"><span class="step-num">${String(i + 1).padStart(2, '0')}</span><h3>${t}</h3><p>${d}</p><span class="step-time">${icon.clock} ${w}</span></div>
      </article>`).join('')}
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head" data-reveal>
      <h2 class="display-l">What you get every month</h2>
      <p>Ongoing clients get the same rhythm, so you never wonder what your marketing is doing.</p>
    </div>
    <div class="monthly">
      ${[
        ['📊', 'A report you can read', 'What we spent, what it returned and what we change next, in plain English.'],
        ['🧪', 'Fresh tests', 'New headlines, creative and audiences tested every month so results keep improving.'],
        ['📞', 'A strategy call', 'Thirty minutes with your strategist to review results and plan the month ahead.'],
        ['🎨', 'New creative', 'Fresh posts, ads and emails so your audience never sees the same thing twice.'],
        ['🛡️', 'Compliance check', 'Consent, opt-outs and privacy settings reviewed across every active channel.'],
        ['🔑', 'Full access', 'Your ad accounts, lists and files stay in your name. You can see everything, anytime.'],
      ].map(([e, t, d]) => `<div class="month-card tilt" data-reveal><span class="em" aria-hidden="true">${e}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}
    </div>
  </div>
</section>
${cta(b, 'Ready for step one?', 'Book a free strategy call through our quote form. No obligation, just a clear plan.')}`;
  return page({ b, title: 'Process', description: 'How Zielit plans, launches and grows marketing campaigns: discover, plan, launch and grow, with monthly reporting and compliance checks.', body, active: 'process' });
}

/* --------------------------------------------------------------- ABOUT */
export function aboutPage() {
  const b = '';
  const why = [
    ['Every channel under one roof', 'No juggling five vendors. Mailboxes, feeds, inboxes, phones and chats all run from one plan.'],
    ['Results you can read', 'Monthly reports in plain English: what we spent, what it returned and what we change next.'],
    ['Compliance built in', 'TCPA, CAN-SPAM, Do Not Call, WhatsApp opt-in and state privacy laws are part of the process, not an afterthought.'],
    ['You own everything', 'Ad accounts, creative files, lists and data stay in your name. No lock-in.'],
    ['Senior people on your account', 'The strategist you meet on the first call is the one running your campaigns.'],
  ];
  const body = `
<section class="page-hero page-hero--compact">
  <div class="wrap page-hero-inner">
    <h1 class="display-xl" data-hero>Loud marketing. Careful with data.</h1>
    <p class="hero-sub" data-hero>${site.legalName} is a marketing, advertising and privacy governance company based in ${site.city}, ${site.state}. We help brands reach more people and keep their trust while they do it.</p>
  </div>
</section>

<section class="section section--flush">
  <div class="wrap about-split">
    <div data-reveal>
      <h2 class="display-l">Why we do both</h2>
      <p>Modern marketing runs on data. Every postcard list, ad audience, email flow and chatbot touches personal information, and more of it now passes through AI tools.</p>
      <p>Most businesses hire one firm to get attention and, if they are careful, another to keep them compliant. The two rarely talk. Zielit brings them together, so campaigns move fast and the guardrails are already in place.</p>
    </div>
    <img src="${img.team.replace('w=1600', 'w=1100')}" alt="A team planning a campaign around a table" loading="lazy" data-reveal>
  </div>
</section>

<section class="section section--tint">
  <div class="wrap">
    <div class="section-head" data-reveal>
      <h2 class="display-l">Two practices, one team</h2>
      <p>Use either on its own, or combine them so every campaign is privacy-ready from day one.</p>
    </div>
    <div class="practices">
      <div class="practice" data-reveal>
        <h3>Marketing and advertising</h3>
        <p>Creative, media and channel management that puts your brand in front of the right people.</p>
        <ul>${reach.map((s) => `<li><a href="services/${s.slug}.html" style="--c:${s.color}"><span class="dot"></span>${s.name}</a></li>`).join('')}</ul>
        <a class="link-arrow" href="services.html">Explore marketing ${icon.arrow}</a>
      </div>
      <div class="practice" data-reveal>
        <h3>Privacy and AI governance</h3>
        <p>Policies, assessments and oversight for the data and AI behind your marketing, documented so you can prove it.</p>
        <ul>${govern.map((s) => `<li><a href="services/${s.slug}.html" style="--c:${s.color}"><span class="dot"></span>${s.name}</a></li>`).join('')}</ul>
        <a class="link-arrow" href="services/ai-privacy-governance.html">Explore governance ${icon.arrow}</a>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap why-grid">
    <div class="why-lead" data-reveal>
      <h2 class="display-l">Why brands pick Zielit</h2>
      <img class="why-img" src="${img.dallas.replace('w=1600', 'w=1000')}" alt="Downtown Dallas skyline" loading="lazy">
    </div>
    <div>${why.map(([t, d]) => `<div class="why-item" data-reveal><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
  </div>
</section>
${cta(b, 'Let’s build something people notice.', 'Tell us where you want to grow. We will reply within one business day.')}`;
  return page({ b, title: 'About', description: `About ${site.legalName}, a marketing, advertising and privacy governance company in ${site.city}, ${site.state}.`, body, active: 'about' });
}

/* ----------------------------------------------------------------- FAQ */
export function faqPage() {
  const b = '';
  const groups = [
    ['general', 'Working with us', [
      ['What size businesses do you work with?', 'Local businesses, growing brands and established companies. Many clients start with one channel, such as EDDM or paid ads, and add more as results come in.'],
      ['Do you only work with Dallas businesses?', `We are based in ${site.city}, ${site.state} and work with clients across the United States. EDDM and on-site content shoots are most popular with Dallas–Fort Worth clients.`],
      ['Who will I work with?', 'A senior strategist leads your account from the first call, supported by our creative, media and governance specialists.'],
      ['Do I keep ownership of my accounts and files?', 'Always. Ad accounts, creative files, lists and data stay in your name, even if we stop working together.'],
    ]],
    ['pricing', 'Pricing and contracts', [
      ['How is pricing structured?', 'Projects get a fixed quote and ongoing services a flat monthly fee. Ad spend, postage and printing are passed through at cost and shown separately.'],
      ['Are there long-term contracts?', 'No. Ongoing services run month to month after an initial 90-day period, which gives campaigns enough time to show results.'],
      ['How fast can you send a quote?', 'Within two business days of receiving your quote request, often sooner.'],
    ]],
    ['channels', 'Marketing channels', [
      ['Which channel should we start with?', 'It depends on your goal and audience. Local businesses often start with EDDM or Google Ads; brands building awareness often start with social. We recommend a mix in your quote.'],
      ['How soon will we see results?', 'Search ads and direct mail can produce responses within days. Social, email and brand campaigns usually build over four to twelve weeks.'],
      ['Can you work with our existing brand and team?', 'Yes. We work inside your current brand guidelines and alongside your in-house team or other agencies.'],
    ]],
    ['privacy', 'Privacy and compliance', [
      ['Why does a marketing agency offer privacy governance?', 'Because modern marketing runs on data and AI. Doing it responsibly protects your customers, keeps you compliant and makes your campaigns more trusted.'],
      ['Is your governance work legal advice?', 'No. We provide privacy and governance consulting and work alongside your attorney when legal opinions are needed.'],
      ['How do you handle phone, text and WhatsApp consent?', 'We only contact people who have given the consent the law requires, scrub against the National Do Not Call Registry and make opting out easy.'],
    ]],
  ];
  const body = `
<section class="page-hero page-hero--compact">
  <div class="wrap page-hero-inner">
    <h1 class="display-xl" data-hero>Questions, answered</h1>
    <p class="hero-sub faq-cta" data-hero>Something else on your mind? Email <a href="mailto:${site.email}">${site.email}</a> and a strategist will reply within one business day.</p>
    <nav class="faq-nav" aria-label="FAQ topics" data-hero>${groups.map(([id, t]) => `<a href="#${id}">${t}</a>`).join('')}</nav>
  </div>
</section>
<section class="section section--flush">
  <div class="wrap faq-groups">
    ${groups.map(([id, t, list]) => `<div class="faq-group" id="${id}"><h2 class="display-m" data-reveal>${t}</h2><div data-reveal>${faqList(list)}</div></div>`).join('')}
  </div>
</section>
${cta(b)}`;
  return page({ b, title: 'FAQ', description: 'Answers to common questions about working with Zielit: pricing, contracts, marketing channels, privacy and compliance.', body, active: 'faq' });
}
