/* Zielit — interactions, scroll animation and forms */
(function () {
  const doc = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = typeof window.gsap !== 'undefined';
  if (reduce || !hasGsap) doc.classList.add('no-motion');
  else doc.classList.add('js');

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const isDesktop = () => window.matchMedia('(min-width: 721px)').matches;

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new window.Lenis({ duration: 1.15, smoothWheel: true });
    window.__lenis = lenis;
    if (hasGsap) {
      lenis.on('scroll', window.ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }
  // in-page anchors
  $$('a[href*="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const url = new URL(a.href, location.href);
      if (url.pathname !== location.pathname || !url.hash) return;
      const t = document.querySelector(url.hash);
      if (!t) return;
      e.preventDefault();
      closeMenu();
      lenis ? lenis.scrollTo(t, { offset: -10 }) : t.scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* ---------- header ---------- */
  const header = $('[data-header]');
  let lastY = 0;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 20);
    const menuOpen = header.classList.contains('menu-open');
    header.classList.toggle('is-hidden', !menuOpen && y > 500 && y > lastY + 4);
    if (y < lastY - 4) header.classList.remove('is-hidden');
    lastY = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- mobile menu ---------- */
  const burger = $('[data-burger]');
  const mnav = $('[data-mobile-nav]');
  function closeMenu() {
    if (!burger) return;
    burger.setAttribute('aria-expanded', 'false');
    mnav.classList.remove('is-open');
    header.classList.remove('menu-open');
    lenis && lenis.start();
  }
  burger && burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', String(open));
    mnav.classList.toggle('is-open', open);
    header.classList.toggle('menu-open', open);
    open ? lenis && lenis.stop() : lenis && lenis.start();
  });
  document.addEventListener('keydown', (e) => e.key === 'Escape' && closeMenu());

  /* ---------- headline word rotator ---------- */
  $$('[data-rotator]').forEach((r) => {
    const words = $$('span', r);
    let i = 0;
    words[0].classList.add('is-on');
    if (reduce) return;
    words.forEach((w) => (w.style.transition = 'transform .7s cubic-bezier(.2,.8,.2,1), opacity .5s'));
    setInterval(() => {
      const cur = words[i];
      i = (i + 1) % words.length;
      const next = words[i];
      cur.style.transform = 'translateY(-110%)';
      cur.style.opacity = '0';
      next.style.transition = 'none';
      next.style.transform = 'translateY(110%)';
      next.offsetHeight; // reflow
      next.style.transition = 'transform .7s cubic-bezier(.2,.8,.2,1), opacity .5s';
      next.style.transform = 'translateY(0)';
      next.style.opacity = '1';
      cur.classList.remove('is-on');
      next.classList.add('is-on');
    }, 2200);
  });

  /* ---------- 3D tilt on hover ---------- */
  if (!reduce && window.matchMedia('(hover: hover)').matches) {
    $$('.tilt').forEach((el) => {
      const base = getComputedStyle(el).transform;
      const baseT = base && base !== 'none' ? base : '';
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transition = 'transform .15s ease-out';
        el.style.transform = `${baseT} perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(0)`;
      });
      el.addEventListener('pointerleave', () => {
        el.style.transition = '';
        el.style.transform = baseT;
      });
    });
    // magnetic buttons
    $$('.magnetic').forEach((b) => {
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.28}px)`;
      });
      b.addEventListener('pointerleave', () => (b.style.transform = ''));
    });
  }

  /* ---------- services list floating image ---------- */
  const float = $('[data-svc-float]');
  if (float && window.matchMedia('(hover: hover)').matches) {
    const fimg = $('img', float);
    let fx = 0, fy = 0, tx = 0, ty = 0;
    $$('.svc-row').forEach((row) => {
      row.addEventListener('pointerenter', () => { fimg.src = row.dataset.img; float.classList.add('is-on'); });
      row.addEventListener('pointerleave', () => float.classList.remove('is-on'));
    });
    window.addEventListener('pointermove', (e) => { tx = e.clientX + 170; ty = e.clientY; });
    (function loop() { fx += (tx - fx) * 0.15; fy += (ty - fy) * 0.15; float.style.left = fx + 'px'; float.style.top = fy + 'px'; requestAnimationFrame(loop); })();
  }

  /* ---------- crossing ribbons: drift, speed up and lean with scroll velocity ---------- */
  const ribbons = $$('[data-ribbon]').map((el) => ({ el, dir: +el.dataset.ribbon, x: -Math.random() * 300, skew: 0 }));
  if (ribbons.length && !reduce) {
    let lastY = window.scrollY, last = performance.now(), vel = 0;
    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05); last = now;
      const y = window.scrollY; const raw = dt > 0 ? (y - lastY) / dt : 0; lastY = y;
      vel += (raw - vel) * 0.12; // smoothed px/s
      const boost = 1 + Math.min(Math.abs(vel) / 220, 7);
      const flip = vel < -30 ? -1 : 1;
      for (const r of ribbons) {
        const third = r.el.scrollWidth / 3;
        r.x += r.dir * flip * 55 * boost * dt;
        if (r.x <= -third) r.x += third;
        if (r.x > 0) r.x -= third;
        const targetSkew = Math.max(-10, Math.min(10, -vel / 120)) * r.dir;
        r.skew += (targetSkew - r.skew) * 0.1;
        r.el.style.transform = `translate3d(${r.x}px,0,0) skewX(${r.skew}deg)`;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ---------- FAQ: one open at a time ---------- */
  $$('[data-faq]').forEach((f) => {
    $$('details', f).forEach((d) => d.addEventListener('toggle', () => {
      if (d.open) $$('details', f).forEach((o) => o !== d && (o.open = false));
    }));
  });

  /* ---------- scroll animation ---------- */
  if (hasGsap && !reduce) {
    gsap.registerPlugin(ScrollTrigger);

    // page-load sequence
    if ($('[data-hero]')) gsap.fromTo('[data-hero]', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: 'expo.out', stagger: 0.09, delay: 0.15 });
    if ($('.hero-chips')) gsap.from('.hero-chips .chip', { y: 20, opacity: 0, scale: 0.9, duration: 0.6, ease: 'back.out(2)', stagger: 0.04, delay: 0.8 });

    // reveal on scroll
    ScrollTrigger.batch('[data-reveal]', {
      start: 'top 88%',
      onEnter: (els) => gsap.fromTo(els, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: 0.08, overwrite: true }),
    });

    // statement words light up as you scroll
    $$('[data-words]').forEach((p) => {
      p.innerHTML = p.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(' ');
      gsap.to($$('.w', p), {
        opacity: 1, stagger: 0.1, ease: 'none',
        scrollTrigger: { trigger: p, start: 'top 80%', end: 'bottom 45%', scrub: true },
      });
    });

    // horizontal process section (desktop)
    const track = $('[data-hscroll]');
    if (track) {
      ScrollTrigger.matchMedia({
        '(min-width: 721px)': () => {
          const dist = () => Math.max(0, track.scrollWidth - window.innerWidth + 40);
          gsap.to(track, {
            x: () => -dist(), ease: 'none',
            scrollTrigger: { trigger: '.work', pin: '.work-pin', start: 'top top', end: () => '+=' + dist(), scrub: 1, invalidateOnRefresh: true },
          });
        },
      });
    }

    // banner parallax
    $$('[data-parallax]').forEach((im) => {
      gsap.fromTo(im, { yPercent: -10 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: im.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
    });

    // step cards pop
    $$('.mocks .mock').forEach((m, i) => {
      gsap.from(m, { y: 80, rotate: i % 2 ? 6 : -6, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: m, start: 'top 90%' } });
    });

    window.addEventListener('load', () => ScrollTrigger.refresh());
  }

  /* ---------- forms ---------- */
  const cfg = window.ZIELIT || {};
  const keyReady = cfg.web3formsKey && !/YOUR_/.test(cfg.web3formsKey);

  function validate(scope) {
    let ok = true;
    $$('input[required], select[required], textarea[required]', scope).forEach((el) => {
      const bad = el.type === 'checkbox' ? !el.checked : !el.value.trim() || (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value));
      const target = el.type === 'checkbox' ? el.closest('label') : el;
      target.classList.toggle('is-invalid', bad);
      if (bad && ok) { el.focus({ preventScroll: true }); ok = false; }
    });
    const group = $('[data-error-for="services"]', scope);
    if (group) {
      const any = $$('input[name="services"]:checked', scope).length > 0;
      group.classList.toggle('is-on', !any);
      if (!any) ok = false;
    }
    return ok;
  }
  $$('input, select, textarea').forEach((el) => el.addEventListener('input', () => {
    (el.type === 'checkbox' ? el.closest('label') : el).classList.remove('is-invalid');
    if (el.name === 'services') { const g = $('[data-error-for="services"]'); g && g.classList.remove('is-on'); }
  }));

  function collect(form) {
    const fd = new FormData(form);
    const data = {};
    for (const [k, v] of fd.entries()) {
      if (k === 'botcheck') continue;
      data[k] = data[k] ? `${data[k]}, ${v}` : v;
    }
    return data;
  }

  async function send(form) {
    const status = $('[data-status]', form);
    const btn = $('button[type="submit"]', form);
    const data = collect(form);
    if (form.botcheck && form.botcheck.checked) return;
    status.className = 'form-status';
    if (!keyReady) {
      // Fallback until a Web3Forms key is added: open the visitor's email app.
      const body = Object.entries(data).filter(([k]) => !['subject', 'from_name'].includes(k)).map(([k, v]) => `${k}: ${v}`).join('\n');
      location.href = `mailto:${cfg.email}?subject=${encodeURIComponent(data.subject || 'Website inquiry')}&body=${encodeURIComponent(body)}`;
      status.classList.add('ok');
      status.textContent = 'Your email app should open with your message ready to send. If it does not, email us at ' + cfg.email + '.';
      return;
    }
    btn.disabled = true;
    const label = btn.innerHTML;
    btn.textContent = 'Sending…';
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: cfg.web3formsKey, ...data }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message || 'Request failed');
      form.reset();
      status.classList.add('ok');
      status.textContent = form.dataset.form === 'quote'
        ? 'Quote request sent. A strategist will email you within two business days.'
        : 'Message sent. We will reply within one business day.';
      if (form.hasAttribute('data-steps')) goTo(form, 0);
    } catch (err) {
      status.classList.add('err');
      status.textContent = `Your message was not sent (${err.message}). Please try again or email ${cfg.email}.`;
    } finally {
      btn.disabled = false;
      btn.innerHTML = label;
    }
  }

  function goTo(form, n) {
    const steps = $$('[data-step]', form);
    steps.forEach((s, i) => s.classList.toggle('is-active', i === n));
    $$('.step-dots li', form).forEach((d, i) => d.classList.toggle('is-on', i <= n));
    $('[data-progress]', form).style.width = `${((n + 1) / steps.length) * 100}%`;
    $('[data-prev]', form).hidden = n === 0;
    $('[data-next]', form).hidden = n === steps.length - 1;
    $('[data-submit]', form).hidden = n !== steps.length - 1;
    form.dataset.current = n;
    const top = form.getBoundingClientRect().top + window.scrollY - 110;
    if (window.scrollY > top) lenis ? lenis.scrollTo(top) : window.scrollTo({ top, behavior: 'smooth' });
  }

  $$('form[data-form]').forEach((form) => {
    if (form.hasAttribute('data-steps')) {
      // preselect from ?service=
      const pre = new URLSearchParams(location.search).get('service');
      if (pre) { const cb = $(`input[data-slug="${pre}"]`, form); cb && (cb.checked = true); }
      goTo(form, 0);
      $('[data-next]', form).addEventListener('click', () => {
        const n = +form.dataset.current;
        if (validate($$('[data-step]', form)[n])) goTo(form, n + 1);
      });
      $('[data-prev]', form).addEventListener('click', () => goTo(form, +form.dataset.current - 1));
    }
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (form.hasAttribute('data-steps')) {
        const n = +form.dataset.current;
        const last = $$('[data-step]', form).length - 1;
        if (!validate($$('[data-step]', form)[n])) return;
        if (n < last) return goTo(form, n + 1); // Enter on an early step moves forward
        send(form);
        return;
      }
      if (validate(form)) send(form);
    });
  });
})();
