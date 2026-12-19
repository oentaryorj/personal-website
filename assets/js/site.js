/* Scroll-scrubbed motion, all behind one passive listener. The AI-agent network in the approach
   scene is drawn further down. The hero field:
   640 points (380 on phones) that start scattered and settle into a sphere around the portrait as
   the page loads (about 1.6s), then drift slowly. Canvas 2D, no library; the loop runs only while the hero
   is on screen and not at all under reduced motion. */
(() => {
  "use strict";
  const root = document.documentElement, $ = id => document.getElementById(id);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rails = [...document.querySelectorAll(".chapters")];
  const wrap = $("heroWrap"), cv = $("field"), face = document.querySelector(".hero__face");
  let queued = false, p = still ? 1 : 0, pPrev = 0;

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = t => t * t * (3 - 2 * t);

  /* the hero field ------------------------------------------------------ */
  const g = cv && cv.getContext("2d"), N = innerWidth < 700 ? 380 : 640;
  let W = 0, Hh = 0, dpr = 1, cx = 0, cy = 0, R = 0, visible = true, mx = 0, tx = 0;
  const pts = [];
  let seed = 5; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
  for (let i = 0; i < N; i++) {
    const y = 1 - 2 * (i + .5) / N, r = Math.sqrt(1 - y * y), a = i * 2.399963;
    pts.push({ x: Math.cos(a) * r, y, z: Math.sin(a) * r, sx: rnd() * 2 - 1, sy: rnd() * 2 - 1, sz: rnd() * 2 - 1, d: rnd() * .45, k: i % 7 === 0 });
  }
  function size() {
    if (!g) return;
    dpr = Math.min(devicePixelRatio || 1, 1.5);
    const r = cv.getBoundingClientRect(), f = face && face.getBoundingClientRect();
    W = r.width; Hh = r.height; cv.width = W * dpr; cv.height = Hh * dpr;
    cx = f ? f.left + f.width / 2 - r.left : W * .7; cy = f ? f.top + f.height / 2 - r.top : Hh * .5;
    R = f ? Math.max(f.width * .82, 80) : 220;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function paint(t) {
    if (!g) return;
    g.clearRect(0, 0, W, Hh);
    mx += (tx - mx) * .08;
    const ang = t * .00012 + p * 1.4 + mx * .35, ca = Math.cos(ang), sa = Math.sin(ang), tilt = .3, ct = Math.cos(tilt), st = Math.sin(tilt);
    const spread = Math.max(W, Hh) * .55;
    for (const q of pts) {
      let x = q.x * ca + q.z * sa, z = q.z * ca - q.x * sa, y = q.y * ct - z * st; z = z * ct + q.y * st;
      const e = ease(clamp((p * 1.5 - q.d) / .6));
      const X = (q.sx * spread + Math.sin(t * .0004 + q.sy * 6) * 6) * (1 - e) + x * R * e;
      const Y = (q.sy * spread * .6) * (1 - e) + y * R * e;
      const Z = q.sz * R * (1 - e) + z * R * e;
      const f = 900 / (900 + Z), depth = clamp((Z / R + 1) / 2);
      g.globalAlpha = (.3 + .6 * (1 - depth)) * (.35 + .65 * e);
      g.fillStyle = q.k ? "#2997ff" : "#ebe9e4";
      g.beginPath(); g.arc(cx + X * f, cy + Y * f, (q.k ? 2.1 : 1.5) * (.6 + .6 * f), 0, 6.2832); g.fill();
    }
    g.globalAlpha = 1;
  }
  let raf = 0;
  const loop = t => { if (p < 1) { p = Math.min(1, p + Math.min(.05, (t - pPrev) / 1000 || .016) / 1.6); } pPrev = t; paint(t); raf = visible && !still ? requestAnimationFrame(loop) : 0; };
  const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
  if (g && wrap) {
    size(); addEventListener("resize", () => { size(); paint(performance.now()); });
    if (document.fonts) document.fonts.ready.then(size);
    if (!still) {
      new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); }).observe(wrap);
      if (matchMedia("(pointer: fine)").matches) addEventListener("pointermove", e => { tx = e.clientX / innerWidth - .5; }, { passive: true });
    }
    paint(0);
  }


  /* the agent graph: a quiet, scroll-scrubbed diagram. Six agents appear one by one on a ring,
     the ring closes, cross-links draw in, and small pulses start passing between them.
     One accent, thin lines, plain labels. It paints only while the scene is on screen. */
  const nc = $("net"), ng = nc && nc.getContext("2d");
  const lightMq = matchMedia("(prefers-color-scheme: light)");
  lightMq.addEventListener("change", () => location.reload());
  const AG = ["Plan", "Retrieve", "Reason", "Act", "Verify", "Report"], TAU = 6.2832;
  let NW = 0, NH = 0, nd = 1;
  function nsize() {
    if (!ng) return;
    nd = Math.min(devicePixelRatio || 1, 1.5); const rc = nc.getBoundingClientRect(); NW = rc.width; NH = rc.height;
    nc.width = NW * nd; nc.height = NH * nd;
  }
  function paintNet(u, t) {
    if (!ng || !NW) return;
    const g = ng, tm = (t || 0) / 1000, wide = NW >= 400, cx = NW / 2, cy = NH / 2;
    const R = wide ? Math.min(NH * .32, (NW / 2 - 90) / 1.15) : Math.min(NH * .32, NW / 2 - 74), off = wide ? 22 : 16;
    const V = lightMq.matches ? "0,102,204" : "41,151,255", Wt = lightMq.matches ? "29,29,31" : "245,245,247";
    g.setTransform(nd, 0, 0, nd, 0, 0); g.clearRect(0, 0, NW, NH); g.lineCap = "round";
    const rot = -1.5708 + tm * .04, P = AG.map((_, i) => { const a = rot + i / 6 * TAU; return [cx + Math.cos(a) * R, cy + Math.sin(a) * R, a]; });
    const line = (a, b, f, al, lw) => { g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f); g.strokeStyle = `rgba(${V},${al})`; g.lineWidth = lw; g.stroke(); };
    g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.strokeStyle = `rgba(${Wt},.07)`; g.lineWidth = 1; g.stroke();
    for (let i = 0; i < 6; i++) {                                   // ring, then cross-links
      const l = ease(clamp((u - .3 - i * .05) / .15)), l2 = ease(clamp((u - .6 - i * .04) / .15));
      if (l > 0) line(P[i], P[(i + 1) % 6], l, .55, 1.4);
      if (l2 > 0) line(P[i], P[(i + 2) % 6], l2, .22, 1);
    }
    const pu = clamp((u - .78) / .12);                              // pulses once the graph is whole
    if (pu > 0) for (let i = 0; i < 6; i++) {
      const f = (tm * .3 + i / 6) % 1, a = P[i], b = P[(i + 1) % 6];
      g.beginPath(); g.arc(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, 2, 0, TAU); g.fillStyle = `rgba(${Wt},${pu * .9})`; g.fill();
    }
    g.font = (wide ? "400 12px" : "400 11px") + " system-ui, -apple-system, 'Helvetica Neue', sans-serif"; g.textBaseline = "middle";
    P.forEach((p, i) => {
      const s = ease(clamp((u - .04 - i * .07) / .14)); if (s <= 0) return;
      g.beginPath(); g.arc(p[0], p[1], 14 * s, 0, TAU); g.fillStyle = `rgba(${V},${.14 * s})`; g.fill();
      g.beginPath(); g.arc(p[0], p[1], 3.6 * s, 0, TAU); g.fillStyle = `rgba(${Wt},${s})`; g.fill();
      {
        const dx = Math.cos(p[2]); g.textAlign = dx > .3 ? "left" : dx < -.3 ? "right" : "center";
        g.fillStyle = `rgba(${Wt},${.8 * s})`; g.fillText(AG[i], p[0] + dx * off, p[1] + Math.sin(p[2]) * off);
      }
    });
  }
  // plays once when the graph comes into view (about 1.7s), then keeps a slow drift of its own.
  // The loop runs only while it is on screen.
  let nU = 0, nVis = false, nRaf = 0, nPrev = 0;
  const nLoop = now => {
    const dt = Math.min(.05, (now - nPrev) / 1000 || .016); nPrev = now;
    nU = Math.min(1, nU + dt * .6);
    paintNet(nU, now);
    nRaf = nVis && !still ? requestAnimationFrame(nLoop) : 0;
  };
  const nKick = () => { if (!nRaf) { nPrev = performance.now(); nRaf = requestAnimationFrame(nLoop); } };
  nsize(); addEventListener("resize", nsize);
  if (nc && "ResizeObserver" in window) new ResizeObserver(() => { nsize(); queue(); }).observe(nc);

  /* scroll: hero progress, pinned scene, spine, lit text ---------------- */
  const scene = $("embedded"), lits = [...document.querySelectorAll(".lit")];
  root.classList.add("js");
  // all layout reads first, then all writes: one layout per frame
  const draw = () => {
    queued = false;
    const vh = innerHeight;
    const sr = scene && scene.getBoundingClientRect();
    const rrs = rails.map(r => [r, r.getBoundingClientRect(), [...r.querySelectorAll(".stop")]]);
    const lr = lits.map(l => l.getBoundingClientRect());
    if (sr) {
      nVis = sr.bottom > 0 && sr.top < vh * .6;
      if (nVis) { if (still) { nU = 1; paintNet(1, 0); } else nKick(); }
    }
    rrs.forEach(([rail, rr, stops]) => {
      if (rr.bottom < -vh || rr.top > vh * 2) return;
      const line = vh * .6;
      rail.style.setProperty("--p", clamp((line - rr.top - 40) / (rr.height - 80)).toFixed(3));
      stops.forEach(s => s.classList.toggle("on", s.getBoundingClientRect().top < line));
    });
    lits.forEach((l, i) => {
      const r = lr[i]; if (r.bottom < -vh || r.top > vh * 2) return;
      const w = +clamp((vh * .88 - r.top) / (r.height + vh * .3)).toFixed(2);
      if (w !== l._w) { l._w = w; l.style.setProperty("--w", w); }
    });
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  draw();

  /* hero figures count up once */
  if (!still) document.querySelectorAll(".figs dd").forEach(d => {
    const m = /^(\D*)(\d+)(.*)$/.exec(d.textContent); if (!m) return;
    const n = +m[2]; d.textContent = m[1] + "0" + m[3]; let t0 = 0;
    const step = t => { t0 = t0 || t; const k = clamp((t - t0) / 1400); d.textContent = m[1] + Math.round(n * (1 - Math.pow(1 - k, 3))) + m[3]; if (k < 1) requestAnimationFrame(step); };
    setTimeout(() => requestAnimationFrame(step), 500);
  });

  /* entry reveal: focus-pull and rise, staggered among siblings ---------- */
  const els = [...document.querySelectorAll("[data-in]")];
  if (still || !("IntersectionObserver" in window)) els.forEach(e => e.classList.add("in"));
  else {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: .01 });
    els.forEach(e => { const sib = [...e.parentElement.children].filter(c => c.hasAttribute("data-in")); e.style.transitionDelay = Math.min(sib.indexOf(e), 6) * 40 + "ms"; io.observe(e); });
  }

  /* narrow-window menu --------------------------------------------------- */
  const bar = document.querySelector(".bar"), menu = document.querySelector(".bar__menu");
  if (bar && menu) {
    const set = o => { bar.classList.toggle("open", o); menu.setAttribute("aria-expanded", String(o)); menu.setAttribute("aria-label", o ? "Close menu" : "Menu"); };
    menu.addEventListener("click", () => set(!bar.classList.contains("open")));
    bar.querySelectorAll(".bar__links a").forEach(a => a.addEventListener("click", () => set(false)));
    addEventListener("keydown", e => { if (e.key === "Escape" && bar.classList.contains("open")) { set(false); menu.focus(); } });
  }
  /* contact matrix scan runs only while the section is on screen */
  const ct = document.getElementById("contact");
  if (ct && "IntersectionObserver" in window) new IntersectionObserver(([e]) => ct.classList.toggle("live", e.isIntersecting)).observe(ct);
  const y = $("year"); if (y) y.textContent = new Date().getFullYear();
})();
