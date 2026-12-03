/* Zielit — "living feed" 3D background: floating marketing UI cards and live emoji reactions */
import * as THREE from 'three';

const canvas = document.getElementById('scene');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isHome = document.body.dataset.scene === 'home';

if (canvas) {
  const start = () => { try { init(); } catch (e) { console.warn('3D scene disabled:', e); canvas.remove(); } };
  const ready = document.fonts && document.fonts.ready ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]) : Promise.resolve();
  ready.then(start, start);
}

/* ------------------------------------------------------------------ card art (2D canvas) */
const C = { ink: '#12133A', ink2: '#1B2160', muted: '#6B6F96', blue: '#4F5BFF', violet: '#8B5CF6', pink: '#FF3D8B', amber: '#FFB020', mint: '#14D9B5', wa: '#25D366' };
const FONT = (w, s) => `${w} ${s}px Manrope, system-ui, -apple-system, "Segoe UI", sans-serif`;
const DISPLAY = (s) => `800 ${s}px Unbounded, Manrope, system-ui, sans-serif`;
const EMOJI = (s) => `${s}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;

function rr(x, c, X, Y, W, H, R) { x.beginPath(); x.roundRect(X, Y, W, H, R); if (c) { x.fillStyle = c; x.fill(); } }
function grad(x, X, Y, W, H, a, b) { const g = x.createLinearGradient(X, Y, X + W, Y + H); g.addColorStop(0, a); g.addColorStop(1, b); return g; }
function shadowed(x, fn) { x.save(); x.shadowColor = 'rgba(40,30,120,.28)'; x.shadowBlur = 34; x.shadowOffsetY = 14; fn(); x.restore(); }

const painters = {
  post: { size: [420, 520], draw(x, W, H, o) {
    shadowed(x, () => rr(x, '#fff', 20, 16, W - 40, H - 40, 28));
    x.save(); x.beginPath(); x.roundRect(20, 16, W - 40, H - 40, 28); x.clip();
    rr(x, grad(x, 0, 0, 40, 40, C.amber, C.pink), 40, 34, 40, 40, 20);
    x.fillStyle = C.ink; x.font = FONT(800, 20); x.fillText(o.handle || 'brewandbloom', 92, 54);
    x.fillStyle = C.muted; x.font = FONT(500, 16); x.fillText(o.sub || 'Sponsored', 92, 76);
    x.fillStyle = grad(x, 20, 92, W, 280, o.a || C.violet, o.b || C.pink); x.fillRect(20, 92, W - 40, 290);
    x.font = EMOJI(110); x.textAlign = 'center'; x.fillText(o.emoji || '☕', W / 2, 262);
    x.textAlign = 'left'; x.font = DISPLAY(26); x.fillStyle = '#fff'; x.fillText(o.title || 'Free latte Friday', 44, 360);
    x.font = FONT(800, 20); x.fillStyle = C.pink; x.fillText('♥ ' + (o.likes || '2.4k'), 44, 418);
    x.fillStyle = C.ink; x.fillText('💬 ' + (o.comments || '318'), 164, 418);
    rr(x, C.ink, 40, 436, W - 80, 40, 12); x.fillStyle = '#fff'; x.font = FONT(800, 17); x.textAlign = 'center'; x.fillText(o.cta || 'Claim your coffee', W / 2, 462);
    x.restore();
  } },
  reel: { size: [300, 500], draw(x, W, H, o) {
    shadowed(x, () => rr(x, C.ink, 18, 14, W - 36, H - 36, 40));
    rr(x, grad(x, 0, 0, W, H, o.a || C.blue, o.b || C.pink), 30, 26, W - 60, H - 60, 30);
    x.fillStyle = 'rgba(255,255,255,.95)'; x.beginPath(); x.arc(W / 2, H / 2 - 20, 46, 0, Math.PI * 2); x.fill();
    x.fillStyle = C.pink; x.beginPath(); x.moveTo(W / 2 - 14, H / 2 - 44); x.lineTo(W / 2 + 24, H / 2 - 20); x.lineTo(W / 2 - 14, H / 2 + 4); x.fill();
    x.fillStyle = '#fff'; x.font = DISPLAY(24); x.fillText(o.title || 'New drop', 52, H - 112);
    x.font = FONT(700, 18); x.fillText(o.sub || '▶ 18.2k views', 52, H - 78);
    x.font = EMOJI(30); x.fillText('❤️', W - 82, H - 200); x.fillText('🔥', W - 82, H - 150);
  } },
  notif: { size: [520, 150], draw(x, W, H, o) {
    shadowed(x, () => rr(x, '#fff', 16, 12, W - 32, H - 32, 34));
    rr(x, o.color || C.blue, 34, 30, 82, 82, 24);
    x.font = EMOJI(44); x.textAlign = 'center'; x.fillText(o.icon || '🔔', 75, 87);
    x.textAlign = 'left'; x.fillStyle = C.ink; x.font = FONT(800, 26); x.fillText(o.title || 'New lead', 136, 62);
    x.fillStyle = C.muted; x.font = FONT(600, 20); x.fillText(o.sub || 'Sam requested a quote', 136, 96);
    x.font = FONT(600, 16); x.textAlign = 'right'; x.fillText(o.time || 'now', W - 42, 52);
  } },
  chat: { size: [460, 170], draw(x, W, H, o) {
    const out = o.out; const bg = o.color || (out ? C.wa : '#fff');
    shadowed(x, () => { rr(x, bg, 20, 16, W - 40, H - 52, 30); x.beginPath(); if (out) { x.moveTo(W - 70, H - 38); x.lineTo(W - 30, H - 16); x.lineTo(W - 104, H - 38); } else { x.moveTo(70, H - 38); x.lineTo(30, H - 16); x.lineTo(104, H - 38); } x.fill(); });
    x.fillStyle = out ? '#fff' : C.ink; x.font = FONT(700, 24);
    (o.text || 'Yes please! 8am?').split('\n').forEach((l, i) => x.fillText(l, 50, 62 + i * 32));
    x.fillStyle = out ? 'rgba(255,255,255,.85)' : C.muted; x.font = FONT(600, 15); x.textAlign = 'right'; x.fillText(o.time || '9:41 ✓✓', W - 48, H - 50);
  } },
  stat: { size: [380, 230], draw(x, W, H, o) {
    shadowed(x, () => rr(x, '#fff', 16, 12, W - 32, H - 32, 30));
    x.fillStyle = C.muted; x.font = FONT(700, 20); x.fillText(o.label || 'Clicks this week', 42, 56);
    x.fillStyle = C.ink; x.font = DISPLAY(28); x.fillText(o.title || 'Trending up', 42, 98);
    const pts = o.pts || [0.2, 0.3, 0.25, 0.45, 0.4, 0.62, 0.58, 0.8, 0.95];
    const X0 = 42, Y0 = H - 44, w = W - 84, h = 66;
    x.beginPath(); pts.forEach((p, i) => { const px = X0 + (i / (pts.length - 1)) * w, py = Y0 - p * h; i ? x.lineTo(px, py) : x.moveTo(px, py); });
    x.lineWidth = 6; x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = grad(x, X0, 0, w, 0, o.a || C.blue, o.b || C.pink); x.stroke();
    x.lineTo(X0 + w, Y0); x.lineTo(X0, Y0); x.closePath();
    const g = x.createLinearGradient(0, Y0 - h, 0, Y0); g.addColorStop(0, 'rgba(255,61,139,.22)'); g.addColorStop(1, 'rgba(255,61,139,0)'); x.fillStyle = g; x.fill();
  } },
  mail: { size: [480, 300], draw(x, W, H, o) {
    shadowed(x, () => rr(x, '#FFF8EC', 18, 14, W - 36, H - 36, 22));
    x.save(); x.beginPath(); x.roundRect(18, 14, W - 36, H - 36, 22); x.clip();
    x.fillStyle = grad(x, 18, 14, 200, H, o.a || C.amber, o.b || C.pink); x.fillRect(18, 14, 190, H - 36);
    x.fillStyle = '#fff'; x.font = DISPLAY(29); ['Fresh', 'start', 'Fridays'].forEach((t, i) => x.fillText(t, 38, 84 + i * 40));
    x.fillStyle = C.ink; x.font = FONT(800, 22); x.fillText(o.title || 'Your first latte', 228, 74); x.fillText(o.title2 || 'is on us.', 228, 102);
    x.font = FONT(600, 16); x.fillStyle = C.muted; x.fillText(o.sub || 'Bring this card in.', 228, 134);
    x.setLineDash([6, 5]); x.lineWidth = 2; x.strokeStyle = C.ink; x.strokeRect(228, 160, 200, 40); x.setLineDash([]);
    x.font = FONT(800, 15); x.fillStyle = C.ink; x.fillText(o.code || 'HELLO-NEIGHBOR', 242, 186);
    x.font = EMOJI(34); x.fillText('📬', W - 84, H - 46);
    x.restore();
  } },
  inbox: { size: [500, 280], draw(x, W, H, o) {
    shadowed(x, () => rr(x, '#fff', 16, 12, W - 32, H - 32, 28));
    x.fillStyle = C.ink; x.font = FONT(800, 22); x.fillText('Inbox', 42, 56);
    rr(x, C.pink, W - 98, 34, 52, 30, 15); x.fillStyle = '#fff'; x.font = FONT(800, 16); x.textAlign = 'center'; x.fillText('New', W - 72, 55); x.textAlign = 'left';
    const rows = o.rows || [['Brew & Bloom', 'Your free latte is waiting ☕', true], ['Brew & Bloom', 'Fresh start Fridays are back', false], ['Brew & Bloom', 'Thanks for visiting, neighbor!', false]];
    rows.forEach(([from, subj, bold], i) => {
      const y = 86 + i * 56; rr(x, i === 0 ? '#F1EEFF' : null, 30, y, W - 60, 50, 14);
      rr(x, grad(x, 0, 0, 30, 30, C.mint, C.blue), 42, y + 9, 32, 32, 16);
      x.fillStyle = C.ink; x.font = FONT(bold ? 800 : 600, 18); x.fillText(from, 88, y + 22);
      x.fillStyle = bold ? C.ink : C.muted; x.font = FONT(bold ? 700 : 500, 16); x.fillText(subj, 88, y + 42);
    });
  } },
  search: { size: [520, 220], draw(x, W, H, o) {
    shadowed(x, () => rr(x, '#fff', 16, 12, W - 32, H - 32, 26));
    rr(x, '#F2F1FA', 38, 30, W - 76, 46, 23); x.fillStyle = C.muted; x.font = FONT(600, 18); x.fillText('🔍  ' + (o.q || 'marketing agency dallas'), 60, 60);
    x.fillStyle = C.ink; x.font = FONT(800, 15); x.fillText('Sponsored', 42, 108);
    x.fillStyle = '#1a0dab'; x.font = FONT(700, 22); x.fillText(o.title || 'Zielit | Get noticed everywhere', 42, 140);
    x.fillStyle = C.muted; x.font = FONT(500, 16); x.fillText(o.sub || 'Ads, EDDM, social, email and more.', 42, 168);
  } },
  check: { size: [480, 140], draw(x, W, H, o) {
    shadowed(x, () => rr(x, '#fff', 16, 12, W - 32, H - 32, 30));
    rr(x, o.color || C.mint, 34, 28, 76, 76, 38);
    x.strokeStyle = '#fff'; x.lineWidth = 9; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(54, 68); x.lineTo(68, 82); x.lineTo(92, 52); x.stroke();
    x.fillStyle = C.ink; x.font = FONT(800, 25); x.fillText(o.title || 'Consent recorded', 130, 62);
    x.fillStyle = C.muted; x.font = FONT(600, 18); x.fillText(o.sub || 'Privacy check passed', 130, 94);
  } },
  billboard: { size: [620, 300], draw(x, W, H, o) {
    shadowed(x, () => rr(x, C.ink, 16, 12, W - 32, H - 70, 24));
    rr(x, grad(x, 0, 0, W, H, o.a || C.pink, o.b || C.amber), 32, 28, W - 64, H - 102, 16);
    x.fillStyle = '#fff'; x.font = DISPLAY(48); x.fillText(o.title || 'Get noticed.', 62, 112);
    x.font = FONT(800, 22); x.fillText(o.sub || 'Every mailbox, feed and phone.', 64, 156);
    x.fillStyle = C.ink2; x.fillRect(W / 2 - 10, H - 58, 20, 50);
  } },
};

const texCache = new Map();
function cardTexture(type, opts, renderer) {
  const key = type + JSON.stringify(opts || {});
  if (texCache.has(key)) return texCache.get(key);
  const p = painters[type]; const [W, H] = p.size; const S = 2;
  const cv = document.createElement('canvas'); cv.width = W * S; cv.height = H * S;
  const x = cv.getContext('2d'); x.scale(S, S); p.draw(x, W, H, opts || {});
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const out = { tex: t, W, H }; texCache.set(key, out); return out;
}

/* ------------------------------------------------------------------ card sets per page */
const SETS = {
  home: [
    ['post', {}], ['notif', { icon: '🔔', title: 'New lead', sub: 'Sam requested a quote', color: C.blue }], ['chat', { text: 'Booked for 8:00.\nSee you then! ☕', out: true }],
    ['reel', { title: 'Fresh drop' }], ['stat', { label: 'Clicks this week', title: 'Trending up' }], ['mail', {}], ['inbox', {}],
    ['search', {}], ['check', { title: 'Consent recorded', sub: 'Privacy check passed' }], ['billboard', {}],
    ['notif', { icon: '❤️', title: 'brewandbloom', sub: 'liked your story', color: C.pink, time: '1m' }], ['chat', { text: 'Do you deliver\nto Uptown?', out: false }],
    ['notif', { icon: '📞', title: 'Incoming call', sub: 'From your Google ad', color: C.mint }],
    ['post', { emoji: '🛍️', title: 'Weekend sale', a: C.blue, b: C.mint, likes: '5.1k', comments: '604', cta: 'Shop now', handle: 'urbanthreads' }],
    ['notif', { icon: '✉️', title: 'Email opened', sub: '“Your free latte is waiting”', color: C.violet, time: '2m' }],
  ],
  advertising: [['billboard', {}], ['billboard', { title: 'Grand opening', sub: 'Saturday, 10am. Free coffee.', a: C.blue, b: C.violet }], ['post', {}], ['reel', { title: '30s spot' }], ['notif', { icon: '📣', title: 'Campaign live', sub: 'Print, radio and digital', color: C.pink }], ['stat', { label: 'Brand searches', title: 'Climbing' }]],
  'digital-ads': [['search', {}], ['search', { q: 'emergency plumber near me', title: 'Lone Star Plumbing | 24/7', sub: 'Book online in 60 seconds.' }], ['stat', { label: 'Cost per lead', title: 'Going down', pts: [0.95, 0.8, 0.85, 0.6, 0.55, 0.4, 0.42, 0.28, 0.2], a: C.mint, b: C.blue }], ['notif', { icon: '🎯', title: 'New lead', sub: 'From Performance Max', color: C.blue }], ['post', { emoji: '🛍️', title: 'Weekend sale', a: C.blue, b: C.mint, cta: 'Shop now', handle: 'urbanthreads' }], ['reel', { title: 'YouTube ad', a: C.violet, b: C.blue }]],
  eddm: [['mail', {}], ['mail', { title: 'Grand opening', title2: 'this Saturday', code: 'OPEN-HOUSE', a: C.blue, b: C.violet }], ['notif', { icon: '📬', title: 'Postcards delivered', sub: 'Every door on your routes', color: C.amber }], ['notif', { icon: '📞', title: 'Call from postcard', sub: 'Code HELLO-NEIGHBOR', color: C.mint }], ['stat', { label: 'QR code scans', title: 'Rolling in' }], ['check', { title: 'USPS drop-off done', sub: 'Paperwork handled', color: C.amber }]],
  'social-media': [['post', {}], ['reel', {}], ['reel', { title: 'Behind the bar', a: C.amber, b: C.pink }], ['notif', { icon: '❤️', title: 'brewandbloom', sub: 'liked your post', color: C.pink, time: '1m' }], ['notif', { icon: '➕', title: 'New follower', sub: '@dallasfoodie followed you', color: C.violet }], ['chat', { text: 'Love this! Are you\nopen Sundays?', out: false }]],
  'email-marketing': [['inbox', {}], ['notif', { icon: '✉️', title: 'Email opened', sub: '“Your free latte is waiting”', color: C.violet }], ['notif', { icon: '🛒', title: 'Cart recovered', sub: 'From your reminder flow', color: C.mint }], ['stat', { label: 'Open rate', title: 'Above average' }], ['check', { title: 'DKIM and DMARC set', sub: 'Landing in the inbox', color: C.blue }], ['mail', {}]],
  'phone-marketing': [['notif', { icon: '📞', title: 'Incoming call', sub: 'From your Google ad', color: C.mint }], ['chat', { text: 'Reply YES to confirm\nyour 2pm visit', out: false }], ['chat', { text: 'YES', out: true, color: C.blue }], ['notif', { icon: '📅', title: 'Appointment booked', sub: 'Tuesday, 2:00 pm', color: C.blue }], ['check', { title: 'DNC list checked', sub: 'TCPA consent on file' }], ['stat', { label: 'Connect rate', title: 'Improving' }]],
  'whatsapp-marketing': [['chat', { text: 'Hi Sam! Want us to save\nyou a latte Friday? ☕', out: false }], ['chat', { text: 'Yes please! 8am?', out: true }], ['chat', { text: 'Booked for 8:00.\nReply STOP to opt out.', out: false }], ['notif', { icon: '💬', title: 'WhatsApp', sub: 'New message from Sam', color: C.wa }], ['check', { title: 'Opt-in recorded', sub: 'Meta policy compliant', color: C.wa }], ['post', { emoji: '💬', title: 'Chat with us', a: C.wa, b: C.mint, cta: 'Send message', sub: 'Click to WhatsApp' }]],
  'ai-privacy-governance': [['check', { title: 'AI tool reviewed', sub: 'Added to the inventory' }], ['check', { title: 'Policy approved', sub: 'Acceptable-use v1.2', color: C.blue }], ['notif', { icon: '🛡️', title: 'Risk assessment', sub: 'Chatbot rollout: low risk', color: C.mint }], ['notif', { icon: '🤖', title: 'New AI tool request', sub: 'Marketing wants a copy tool', color: C.violet }], ['check', { title: 'Vendor terms signed', sub: 'No training on your data', color: C.violet }], ['stat', { label: 'Tools governed', title: 'All covered', a: C.mint, b: C.blue }]],
  'privacy-impact-assessment': [['check', { title: 'Data flows mapped', sub: 'CRM, ads and email' }], ['check', { title: 'Consent recorded', sub: 'Lawful basis confirmed', color: C.blue }], ['check', { title: 'DPIA signed off', sub: 'Ready for auditors', color: C.violet }], ['notif', { icon: '🔒', title: 'Risk found', sub: 'Pixel sharing location data', color: C.pink }], ['notif', { icon: '🛠️', title: 'Fix assigned', sub: 'Owner: marketing ops', color: C.amber }], ['stat', { label: 'Open risks', title: 'Shrinking', pts: [0.9, 0.85, 0.7, 0.72, 0.5, 0.45, 0.3, 0.22, 0.12], a: C.mint, b: C.blue }]],
};
const REACTIONS = { home: ['❤️', '🔥', '👍', '😍', '⭐', '💬', '🎉'], 'whatsapp-marketing': ['💬', '✅', '👍', '☕'], 'email-marketing': ['✉️', '❤️', '🛒'], eddm: ['📬', '🏠', '☕'], 'phone-marketing': ['📞', '✅', '📅'], 'ai-privacy-governance': ['🛡️', '✅', '🔒'], 'privacy-impact-assessment': ['🔒', '✅', '📋'], 'digital-ads': ['🎯', '👆', '🔥'], advertising: ['📣', '⭐', '🔥'], 'social-media': ['❤️', '🔥', '😍', '👍', '💬'] };

/* ------------------------------------------------------------------ scene */
function init() {
  const mobile = window.innerWidth < 721;
  const theme = isHome ? 'home' : canvas.dataset.theme || 'home';
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 0, 12);

  const set = SETS[theme] || SETS.home;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const span = isHome ? 30 : 0; // vertical distance the home camera travels while scrolling
  const cards = [];
  const count = isHome ? (mobile ? 14 : 26) : Math.min(set.length, mobile ? 4 : 6);
  const k = mobile ? 0.0048 : 0.0062; // world units per source pixel

  // size the camera first so cards can be placed by where they land on screen
  const w0 = canvas.clientWidth || window.innerWidth, h0 = canvas.clientHeight || window.innerHeight;
  camera.aspect = w0 / h0; camera.position.z = w0 / h0 < 1 ? 14 : 12; camera.updateProjectionMatrix();
  const tanHalf = Math.tan((camera.fov * Math.PI) / 360);
  // left edge of a card in normalized screen space (-1 = left edge of canvas, 1 = right)
  const leftEdge = (x, y, z, halfW) => {
    const d = camera.position.z - z;
    return (x - halfW) / (d * tanHalf * camera.aspect);
  };

  for (let i = 0; i < count; i++) {
    const [type, opts] = set[i % set.length];
    const { tex, W, H } = cardTexture(type, opts, renderer);
    const geo = new THREE.PlaneGeometry(W * k, H * k);
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0 });
    const m = new THREE.Mesh(geo, mat);
    const halfW = (W * k) / 2;
    let x, y, z, tries = 0, ok = false;
    const pos = new THREE.Vector3();
    do {
      const heroCluster = isHome && i < (mobile ? 4 : 8);
      if (isHome) { x = mobile ? rnd(2.1, 3.4) : rnd(-8.5, 8.5); y = heroCluster ? (mobile ? rnd(-5.5, 4.5) : rnd(-3.8, 3.6)) : rnd(-5, -span - 4); z = rnd(-6, 1); }
      else { x = mobile ? rnd(1.9, 3.3) : rnd(1.5, 7.5); y = rnd(-3.4, 3.4); z = rnd(-4.5, 0.5); }
      pos.set(x, y, z); tries++;
      // desktop: keep the left ~55% of the hero (headline, copy, buttons) clear
      const inHero = !mobile && (isHome ? y > -8.5 : true);
      if (inHero && leftEdge(x, y, z, halfW) < (isHome ? 0.22 : 0.3)) continue;
      if (!mobile && leftEdge(x, y, z, -halfW) > 0.94) continue; // right edge stays on screen
      if (cards.some((c) => c.home.distanceTo(pos) < (isHome ? 2.9 : 2.4))) continue;
      ok = true;
    } while (!ok && tries < 150);
    if (!ok) { geo.dispose(); mat.dispose(); continue; } // no clear spot: skip rather than cover text
    m.position.copy(pos);
    m.renderOrder = Math.round((z + 10) * 10);
    const card = { m, home: pos.clone(), phase: Math.random() * 6.28, speed: rnd(0.25, 0.6), tilt: rnd(-0.14, 0.14), base: z > -2 ? 1 : 0.8, appear: 0.2 + i * 0.07 };
    scene.add(m); cards.push(card);
  }

  /* live reactions: emoji sprites floating up like a livestream */
  const emojis = REACTIONS[theme] || REACTIONS.home;
  const emojiTex = emojis.map((e) => {
    const cv = document.createElement('canvas'); cv.width = cv.height = 128; const x = cv.getContext('2d');
    x.font = EMOJI(96); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(e, 64, 72);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
  });
  const pool = [];
  for (let i = 0; i < (mobile ? 8 : 18); i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: emojiTex[i % emojiTex.length], transparent: true, depthWrite: false, opacity: 0 }));
    s.visible = false; s.renderOrder = 999; scene.add(s); pool.push({ s, life: 0, max: 1, vx: 0, x0: 0 });
  }
  let spawnT = 0;
  function spawn() {
    const p = pool.find((q) => !q.s.visible); if (!p) return;
    p.x0 = mobile ? rnd(2.2, 3.2) : rnd(4.8, 8.2); p.life = 0; p.max = rnd(2.8, 4.2); p.vx = rnd(0.6, 1.4);
    p.s.material.map = emojiTex[Math.floor(Math.random() * emojiTex.length)];
    p.s.position.set(p.x0, camera.position.y - 4.6, rnd(0.5, 2.5)); p.s.visible = true;
  }

  /* pointer + scroll */
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  window.addEventListener('pointermove', (e) => { mouse.tx = (e.clientX / window.innerWidth) * 2 - 1; mouse.ty = (e.clientY / window.innerHeight) * 2 - 1; }, { passive: true });
  let scrollP = 0;
  const readScroll = () => { const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight); scrollP = window.scrollY / max; };
  window.addEventListener('scroll', readScroll, { passive: true }); readScroll();

  function resize() {
    const w = canvas.clientWidth || window.innerWidth, h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    camera.position.z = w / h < 1 ? 14 : 12; camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize); resize();

  let visible = true;
  if (!isHome) new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(canvas);

  const clock = new THREE.Clock();
  let camY = 0, fade = 1;
  function frame() {
    requestAnimationFrame(frame);
    if (!visible || document.hidden) { clock.getDelta(); return; }
    const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime;
    const ease = (q) => 1 - Math.pow(q, dt);
    mouse.x += (mouse.tx - mouse.x) * ease(0.02); mouse.y += (mouse.ty - mouse.y) * ease(0.02);

    if (isHome) {
      camY += (-scrollP * span - camY) * (reduce ? 1 : ease(0.004));
      const target = window.scrollY < window.innerHeight * 0.55 ? 1 : 0.22;
      fade += (target - fade) * ease(0.05);
    }
    camera.position.x = mouse.x * 0.7;
    camera.position.y = camY - mouse.y * 0.45;
    camera.lookAt(mouse.x * 0.25, camY, 0);

    for (const c of cards) {
      const a = reduce ? 1 : Math.min(1, Math.max(0, (t - c.appear) * 1.8));
      const pop = reduce ? 1 : 1 - Math.pow(1 - a, 3);
      c.m.position.y = c.home.y + (reduce ? 0 : Math.sin(t * c.speed + c.phase) * 0.22) - (1 - pop) * 0.8;
      c.m.position.x = c.home.x + (reduce ? 0 : Math.cos(t * c.speed * 0.7 + c.phase) * 0.1);
      c.m.rotation.y = (reduce ? 0 : Math.sin(t * 0.3 + c.phase) * 0.2) + mouse.x * 0.14;
      c.m.rotation.x = (reduce ? 0 : Math.cos(t * 0.25 + c.phase) * 0.08) - mouse.y * 0.07;
      c.m.rotation.z = c.tilt + (reduce ? 0 : Math.sin(t * 0.2 + c.phase) * 0.03);
      c.m.scale.setScalar(0.8 + 0.2 * pop);
      c.m.material.opacity = a * c.base * fade * (mobile ? 0.6 : 1);
    }

    if (!reduce && (!isHome || window.scrollY < window.innerHeight)) {
      spawnT -= dt; if (spawnT <= 0) { spawn(); spawnT = rnd(0.3, 0.75); }
    }
    for (const p of pool) {
      if (!p.s.visible) continue;
      p.life += dt; const q = p.life / p.max;
      if (q >= 1) { p.s.visible = false; continue; }
      p.s.position.y += dt * 2.1;
      p.s.position.x = p.x0 + Math.sin(p.life * 3 * p.vx) * 0.35;
      const pop = Math.min(1, p.life * 5); const sc = (0.5 + 0.25 * pop) * (mobile ? 0.8 : 1);
      p.s.scale.set(sc, sc, 1);
      p.s.material.opacity = Math.min(1, p.life * 4) * (1 - q * q) * fade;
    }
    renderer.render(scene, camera);
  }
  frame();
}
