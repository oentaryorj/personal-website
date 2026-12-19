/* Page behaviour: timeline progress, entry reveal, mobile menu, contact scan, footer year.
   One passive scroll listener; layout reads before writes, one layout per frame. */
(() => {
  "use strict";
  const root = document.documentElement;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  root.classList.add("js");

  /* timeline: the blue line fills and stops light up as they pass 60% of the viewport */
  const rails = [...document.querySelectorAll(".chapters")];
  let queued = false;
  const draw = () => {
    queued = false;
    const vh = innerHeight, line = vh * .6;
    const reads = rails.map(r => [r, r.getBoundingClientRect(), [...r.querySelectorAll(".stop")].map(s => [s, s.getBoundingClientRect().top])]);
    reads.forEach(([rail, rr, stops]) => {
      if (rr.bottom < -vh || rr.top > vh * 2) return;
      rail.style.setProperty("--p", clamp((line - rr.top - 40) / (rr.height - 80)).toFixed(3));
      stops.forEach(([s, top]) => s.classList.toggle("on", top < line));
    });
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
  if (rails.length) { addEventListener("scroll", queue, { passive: true }); addEventListener("resize", queue); draw(); }

  /* entry reveal: rise and focus-pull, staggered among siblings */
  const els = [...document.querySelectorAll("[data-in]")];
  if (still || !("IntersectionObserver" in window)) els.forEach(e => e.classList.add("in"));
  else {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: .01 });
    els.forEach(e => { const sib = [...e.parentElement.children].filter(c => c.hasAttribute("data-in")); e.style.transitionDelay = Math.min(sib.indexOf(e), 6) * 40 + "ms"; io.observe(e); });
  }

  /* narrow-window menu */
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

  const y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();
})();
