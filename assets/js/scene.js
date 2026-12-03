/* Zielit — 3D particle field that morphs between shapes */
import * as THREE from 'three';

const canvas = document.getElementById('scene');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isHome = document.body.dataset.scene === 'home';

if (canvas) {
  try { init(); } catch (e) { console.warn('3D scene disabled:', e); canvas.remove(); }
}

function init() {
  const mobile = window.innerWidth < 721;
  const N = mobile ? 4200 : 8000;
  const TAU = Math.PI * 2;
  const rnd = (a = 1) => (Math.random() * 2 - 1) * a;

  /* ---------- shape generators: each returns Float32Array(N*3) ---------- */
  const shapes = {
    sphere(o) {
      for (let i = 0; i < N; i++) {
        const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), t = i * 2.39996;
        const R = 2.1 + (Math.random() < 0.12 ? Math.random() * 0.9 : rnd(0.03));
        o.set([Math.cos(t) * r * R, y * R, Math.sin(t) * r * R], i * 3);
      }
    },
    knot(o) {
      for (let i = 0; i < N; i++) {
        const t = (i / N) * TAU, p = 2, q = 3;
        const r = 1.35 + 0.55 * Math.cos(q * t);
        const c = new THREE.Vector3(r * Math.cos(p * t), 0.55 * Math.sin(q * t) * 1.6, r * Math.sin(p * t));
        const a = Math.random() * TAU, tube = 0.28 * Math.sqrt(Math.random());
        o.set([c.x + Math.cos(a) * tube, c.y + Math.sin(a) * tube, c.z + Math.cos(a + 1) * tube], i * 3);
      }
    },
    orbit(o) {
      for (let i = 0; i < N; i++) {
        let x, y, z;
        if (i < N * 0.3) {
          const u = Math.random() * TAU, v = Math.acos(rnd()), R = 0.9;
          x = R * Math.sin(v) * Math.cos(u); y = R * Math.cos(v); z = R * Math.sin(v) * Math.sin(u);
        } else {
          const ring = i % 3, a = Math.random() * TAU, R = 1.6 + ring * 0.45 + rnd(0.04);
          x = Math.cos(a) * R; y = rnd(0.03); z = Math.sin(a) * R;
          const tilt = [0.5, -0.9, 1.4][ring], spin = [0, 1.1, 2.2][ring];
          const y1 = y * Math.cos(tilt) - z * Math.sin(tilt), z1 = y * Math.sin(tilt) + z * Math.cos(tilt);
          const x2 = x * Math.cos(spin) - z1 * Math.sin(spin), z2 = x * Math.sin(spin) + z1 * Math.cos(spin);
          x = x2; y = y1; z = z2;
        }
        o.set([x, y, z], i * 3);
      }
    },
    shield(o) {
      const g = new THREE.IcosahedronGeometry(2.2, 1);
      const pos = g.attributes.position;
      const edges = [];
      for (let f = 0; f < pos.count; f += 3) for (let k = 0; k < 3; k++) edges.push([f + k, f + ((k + 1) % 3)]);
      const A = new THREE.Vector3(), B = new THREE.Vector3();
      for (let i = 0; i < N; i++) {
        if (i < N * 0.78) {
          const [a, b] = edges[i % edges.length];
          A.fromBufferAttribute(pos, a); B.fromBufferAttribute(pos, b);
          A.lerp(B, Math.random());
          o.set([A.x + rnd(0.02), A.y + rnd(0.02), A.z + rnd(0.02)], i * 3);
        } else {
          const u = Math.random() * TAU, v = Math.acos(rnd()), R = 0.7 * Math.cbrt(Math.random());
          o.set([R * Math.sin(v) * Math.cos(u), R * Math.cos(v), R * Math.sin(v) * Math.sin(u)], i * 3);
        }
      }
    },
    rings(o) {
      for (let i = 0; i < N; i++) {
        const ring = i % 7, a = Math.random() * TAU, R = 0.35 + ring * 0.38;
        o.set([Math.cos(a) * R, Math.sin(a * 3 + ring) * 0.08 + (3 - ring) * 0.06, Math.sin(a) * R], i * 3);
      }
    },
    helix(o) {
      for (let i = 0; i < N; i++) {
        const t = Math.random(), a = t * TAU * 2.5, y = (t - 0.5) * 4.6;
        if (i % 6 === 0) {
          const s = Math.random();
          o.set([Math.cos(a) * (1 - 2 * s), y, Math.sin(a) * (1 - 2 * s)], i * 3);
        } else {
          const side = i % 2 ? 0 : Math.PI;
          o.set([Math.cos(a + side) + rnd(0.05), y + rnd(0.05), Math.sin(a + side) + rnd(0.05)], i * 3);
        }
      }
    },
    wave(o) {
      const side = Math.ceil(Math.sqrt(N));
      for (let i = 0; i < N; i++) {
        const gx = (i % side) / side - 0.5, gz = Math.floor(i / side) / side - 0.5;
        const x = gx * 5.2, z = gz * 5.2;
        o.set([x, Math.sin(x * 1.6) * 0.35 + Math.cos(z * 1.9) * 0.3, z], i * 3);
      }
    },
    box(o) {
      const s = 1.5;
      for (let i = 0; i < N; i++) {
        const p = [rnd(s), rnd(s), rnd(s)];
        if (i % 3 === 0) { // edges
          const a = i % 2, b = (a + 1 + (i % 4 > 1 ? 1 : 0)) % 3;
          p[a] = Math.sign(p[a]) * s; p[b] = Math.sign(p[b]) * s;
        } else p[i % 3 === 1 ? 0 : 2] = Math.sign(p[i % 3 === 1 ? 0 : 2] || 1) * s; // faces
        o.set([p[0] * 1.15, p[1] * 0.85, p[2] * 0.8], i * 3);
      }
    },
    envelope(o) {
      const w = 2.4, h = 1.55;
      for (let i = 0; i < N; i++) {
        const k = i % 4, t = Math.random();
        let x, y;
        if (k === 0) { x = rnd(w); y = Math.random() < 0.5 ? h : -h; }
        else if (k === 1) { x = Math.random() < 0.5 ? w : -w; y = rnd(h); }
        else if (k === 2) { const sgn = Math.random() < 0.5 ? -1 : 1; x = sgn * w * (1 - t); y = h - t * h * 1.15; }
        else { x = rnd(w * 0.98); y = rnd(h * 0.98); if (Math.random() < 0.85) { y = h * 1.02; x = rnd(w); } }
        o.set([x + rnd(0.015), y + rnd(0.015), rnd(0.05)], i * 3);
      }
    },
    layers(o) {
      for (let i = 0; i < N; i++) {
        const L = i % 4, s = 1.6 - L * 0.12;
        let x = rnd(s), z = rnd(s);
        if (Math.random() < 0.55) { if (Math.random() < 0.5) x = Math.sign(x) * s; else z = Math.sign(z) * s; }
        o.set([x, (L - 1.5) * 0.7, z], i * 3);
      }
    },
  };
  const cache = {};
  const getShape = (name) => {
    if (!shapes[name]) name = 'sphere';
    if (!cache[name]) { cache[name] = new Float32Array(N * 3); shapes[name](cache[name]); }
    return cache[name];
  };

  /* ---------- renderer ---------- */
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' });
  const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
  renderer.setPixelRatio(dpr);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 0, 8);

  /* ---------- particles ---------- */
  const startName = isHome ? 'sphere' : canvas.dataset.shape || 'sphere';
  const current = new Float32Array(getShape(startName));
  if (!reduce) for (let i = 0; i < current.length; i++) current[i] = current[i] * 0.05 + rnd(6); // burst-in on load
  let target = getShape(startName);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(current, 3).setUsage(THREE.DynamicDrawUsage));
  const colors = new Float32Array(N * 3), rand = new Float32Array(N);
  const brand = ['#5B6CFF', '#9D7BFF', '#FF4D9D', '#FFB547', '#2EE6C9'].map((c) => new THREE.Color(c));
  const accent = canvas.dataset.color ? new THREE.Color(canvas.dataset.color) : null;
  const tmp = new THREE.Color();
  for (let i = 0; i < N; i++) {
    rand[i] = Math.random();
    if (accent && Math.random() < 0.6) tmp.copy(accent);
    else {
      const t = (i / N) * (brand.length - 1), a = Math.floor(t);
      tmp.copy(brand[a]).lerp(brand[Math.min(a + 1, brand.length - 1)], t - a);
    }
    if (Math.random() < 0.08) tmp.lerp(new THREE.Color('#ffffff'), 0.7);
    colors.set([tmp.r, tmp.g, tmp.b], i * 3);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.setAttribute('aRand', new THREE.BufferAttribute(rand, 1));

  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uSize: { value: mobile ? 42 : 52 }, uPixel: { value: dpr }, uOpacity: { value: 1 } },
    vertexShader: `
      uniform float uTime; uniform float uSize; uniform float uPixel;
      attribute float aRand; attribute vec3 color;
      varying vec3 vColor; varying float vTw;
      void main() {
        vec3 p = position;
        float w = sin(uTime * 1.2 + aRand * 6.2831 + p.y * 1.5) * 0.045;
        p += normalize(p + 0.0001) * w;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = uSize * (0.35 + aRand * 0.9) * uPixel / -mv.z;
        vColor = color;
        vTw = 0.55 + 0.45 * sin(uTime * 2.0 + aRand * 40.0);
      }`,
    fragmentShader: `
      uniform float uOpacity; varying vec3 vColor; varying float vTw;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.0, d);
        a = pow(a, 1.6);
        gl_FragColor = vec4(vColor, a * vTw * uOpacity);
      }`,
  });
  const points = new THREE.Points(geo, mat);
  const group = new THREE.Group();
  group.add(points);
  scene.add(group);

  // background dust
  const dustN = mobile ? 500 : 1200;
  const dust = new Float32Array(dustN * 3);
  for (let i = 0; i < dustN; i++) dust.set([rnd(18), rnd(11), rnd(8) - 4], i * 3);
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dust, 3));
  const dustPts = new THREE.Points(dustGeo, new THREE.PointsMaterial({ size: 0.025, color: 0xa6acd8, transparent: true, opacity: 0.5, depthWrite: false }));
  scene.add(dustPts);

  /* ---------- layout per section (home) ---------- */
  const view = { x: 0, y: 0, scale: 1, opacity: 1 };
  const goal = { x: 0, y: 0, scale: 1, opacity: 1 };
  const homeLayout = {
    sphere: { x: 1.9, scale: 1.05, opacity: 1 },
    knot: { x: 2.2, scale: 1, opacity: 0.9 },
    orbit: { x: 0, scale: 1.5, opacity: 0.32 },
    shield: { x: -2.4, scale: 1, opacity: 0.55 },
    rings: { x: 0, y: 1.6, scale: 1.8, opacity: 0.35 },
    helix: { x: 0, scale: 1.4, opacity: 0.3 },
    wave: { x: -1.5, y: -0.6, scale: 1.1, opacity: 0.5 },
    layers: { x: -2.6, scale: 0.9, opacity: 0.5 },
  };
  function applyLayout(name) {
    const l = isHome ? homeLayout[name] || {} : { x: 2.1, scale: 1, opacity: 1 };
    const m = window.innerWidth < 721;
    goal.x = m ? 0 : l.x ?? 0;
    goal.y = m ? (isHome ? 0.6 : 0.4) : l.y ?? 0;
    goal.scale = (l.scale ?? 1) * (m ? 0.8 : 1);
    goal.opacity = m ? Math.min(l.opacity ?? 1, isHome ? 0.6 : 0.55) : l.opacity ?? 1;
  }
  applyLayout(startName);
  Object.assign(view, goal);

  let activeName = startName;
  function setShape(name) {
    activeName = name;
    target = getShape(name);
    applyLayout(name);
    if (reduce) { current.set(target); geo.attributes.position.needsUpdate = true; Object.assign(view, goal); }
  }

  if (isHome) {
    const sections = Array.from(document.querySelectorAll('[data-shape]'));
    let active = startName;
    const pick = () => {
      const mid = window.innerHeight * 0.5;
      let best = sections[0];
      for (const s of sections) { if (s.getBoundingClientRect().top <= mid) best = s; }
      const name = best.dataset.shape;
      if (name !== active) { active = name; setShape(name); }
    };
    window.addEventListener('scroll', pick, { passive: true });
    pick();
  }

  /* ---------- pointer ---------- */
  const mouse = { x: 0, y: 0 };
  window.addEventListener('pointermove', (e) => {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });

  /* ---------- resize ---------- */
  function resize() {
    const w = canvas.clientWidth || window.innerWidth, h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.z = w / h < 1 ? 10 : 8;
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', () => { resize(); applyLayout(activeName); });
  resize();

  /* ---------- visibility (pause offscreen) ---------- */
  let visible = true;
  if (!isHome) new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(canvas);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) clock.getDelta(); });

  /* ---------- loop ---------- */
  const clock = new THREE.Clock();
  let rotY = 0;
  function frame() {
    requestAnimationFrame(frame);
    if (!visible || document.hidden) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    mat.uniforms.uTime.value = reduce ? 0 : t;

    if (!reduce) {
      const k = 1 - Math.pow(0.0015, dt); // frame-rate independent easing
      for (let i = 0; i < current.length; i++) current[i] += (target[i] - current[i]) * k;
      geo.attributes.position.needsUpdate = true;
      for (const key of ['x', 'y', 'scale', 'opacity']) view[key] += (goal[key] - view[key]) * (1 - Math.pow(0.02, dt));
      rotY += dt * 0.12;
    }
    group.position.set(view.x, view.y, 0);
    group.scale.setScalar(view.scale);
    mat.uniforms.uOpacity.value = view.opacity;
    group.rotation.y = rotY + mouse.x * 0.35;
    group.rotation.x = 0.25 + mouse.y * 0.2;
    dustPts.rotation.y = t * 0.01 + mouse.x * 0.05;
    dustPts.position.y = isHome ? window.scrollY * 0.0015 : 0;
    renderer.render(scene, camera);
  }
  frame();
}
