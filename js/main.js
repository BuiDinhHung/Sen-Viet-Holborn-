/* Navigation and motion. Everything is visible and usable without this file's animations. */
(function () {
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var motion = !reduce && window.gsap && window.ScrollTrigger;

  /* Reservation links ------------------------------------------------- */
  var site = window.SENVIET_SITE || {};
  if (site.reserve) $$("[data-reserve]").forEach(function (a) { a.href = site.reserve; });

  /* Navigation ------------------------------------------------------- */
  var nav = $("#nav"), drawer = $("#drawer"), box = $("#box"), toggle = $(".nav__toggle"), ind = $(".nav__ind");
  var links = $$(".nav__links a"), marks = $$("[data-nav],[data-nav-as]"), lenis, tick = false;

  function update() {
    tick = false;
    nav.classList.toggle("is-solid", scrollY > innerHeight * 0.75);
    var id = "home";
    marks.forEach(function (m) { if (m.getBoundingClientRect().top <= innerHeight * 0.4) id = m.dataset.navAs || m.id; });
    links.forEach(function (a) {
      if (a.hash !== "#" + id) return a.removeAttribute("aria-current");
      a.setAttribute("aria-current", "true");
      ind.style.transform = "translateX(" + a.offsetLeft + "px) scaleX(" + a.offsetWidth / 100 + ")";
    });
  }
  function queue() { if (!tick) { tick = true; requestAnimationFrame(update); } }
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  document.fonts.ready.then(queue);

  toggle.addEventListener("click", function () { drawer.showModal(); toggle.setAttribute("aria-expanded", "true"); });
  $(".drawer__close").addEventListener("click", function () { drawer.close(); });
  drawer.addEventListener("close", function () { toggle.setAttribute("aria-expanded", "false"); });
  // Hold the page still behind an open dialog.
  [drawer, box].forEach(function (d) {
    new MutationObserver(function () {
      document.documentElement.style.overflow = d.open ? "hidden" : "";
      if (lenis) lenis[d.open ? "stop" : "start"]();
    }).observe(d, { attributes: true, attributeFilter: ["open"] });
  });

  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var t = $(a.hash);
      if (!t) return;
      e.preventDefault();
      if (drawer.open) drawer.close();
      document.documentElement.style.overflow = "";
      try { history.replaceState(null, "", a.hash); } catch (err) {}
      if (lenis) { lenis.start(); lenis.scrollTo(t, { duration: 1.4, force: true }); }
      else t.scrollIntoView();
      if (a.classList.contains("skip")) { t.tabIndex = -1; t.focus({ preventScroll: true }); }
    });
  });

  if (!motion) return;

  /* Motion ----------------------------------------------------------- */
  document.documentElement.classList.add("motion");
  gsap.registerPlugin(ScrollTrigger);
  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.12 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }
  function scrub(trigger, start, end) { return { trigger: trigger, start: start || "top bottom", end: end || "bottom top", scrub: true }; }

  // Entrance: the ink panel wipes, letters climb, the bowl rolls in.
  gsap.timeline({ defaults: { ease: "expo.out" } })
    .from(".hero__ink", { scaleX: 0, transformOrigin: "100% 50%", duration: 1.2, ease: "expo.inOut" }, 0)
    .from(".hero__word span", { yPercent: 115, duration: 1.3, stagger: 0.06 }, 0.35)
    .from(".hero__bowl img", { x: "75vw", rotation: 200, duration: 1.9, ease: "power4.out" }, 0.25)
    .from(".hero h1 .ln > span", { yPercent: 130, duration: 1, stagger: 0.08 }, 1)
    .from(".hero__foot, .hero__side, .nav", { autoAlpha: 0, duration: 0.8, ease: "none" }, 1.25);
  gsap.to(".hero__bowl", { rotation: -50, yPercent: 14, ease: "none", scrollTrigger: scrub(".hero", "top top") });
  gsap.to(".hero__word--sen", { xPercent: -14, ease: "none", scrollTrigger: scrub(".hero", "top top") });
  gsap.to(".hero__word--viet", { xPercent: 10, ease: "none", scrollTrigger: scrub(".hero", "top top") });

  // Headline lines rise out of their baseline.
  [".story__h", ".soon__big"].forEach(function (s) {
    if ($(s)) gsap.from(s + " .ln > span", { yPercent: 140, duration: 1.2, stagger: 0.12, ease: "expo.out", scrollTrigger: { trigger: s, start: "top 80%" } });
  });

  // Photographs open like shutters.
  var shut = { up: "inset(100% 0% 0% 0%)", left: "inset(0% 100% 0% 0%)" };
  $$("[data-mask]").forEach(function (f) {
    gsap.fromTo(f, { clipPath: shut[f.dataset.mask] }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: f, start: "top 85%" } });
    gsap.fromTo($("img", f), { scale: 1.2 }, { scale: 1, ease: "none", scrollTrigger: scrub(f) });
  });
  gsap.from(".story__lotus", { rotation: -12, yPercent: 25, ease: "none", scrollTrigger: scrub(".story") });

  // Saigon and London pass each other.
  gsap.fromTo(".cross__w--a", { xPercent: -4 }, { xPercent: 30, ease: "none", scrollTrigger: scrub(".cross") });
  gsap.fromTo(".cross__w--b", { xPercent: 4 }, { xPercent: -30, ease: "none", scrollTrigger: scrub(".cross") });

  // The lazy Susan: plates sit on a wheel that scrolling turns.
  var STEP = 64, pos = { v: 0 }, active = -1, geo;
  var stage = $(".susan__stage"), wheel = $(".susan__wheel"), plates = $$(".susan__plates img"), words = $$(".susan__words li"), dots = $$(".susan__dots i");
  function measure() {
    var w = stage.clientWidth, h = stage.clientHeight, tall = w <= 800 || w / h <= 0.95;
    geo = tall ? { r: Math.max(w, h * 0.5), base: -90 } : { r: h * 0.95, base: 180 };
    geo.cx = tall ? w / 2 : w * 0.74 + geo.r;
    geo.cy = tall ? h * 0.62 + geo.r : h * 0.54;
    gsap.set(wheel, { width: geo.r * 2, height: geo.r * 2, x: geo.cx - geo.r, y: geo.cy - geo.r });
    spin();
  }
  function spin() {
    plates.forEach(function (p, i) {
      var off = i - pos.v, a = (geo.base - off * STEP) * Math.PI / 180;
      gsap.set(p, { x: geo.cx + geo.r * Math.cos(a), y: geo.cy + geo.r * Math.sin(a), xPercent: -50, yPercent: -50, rotation: -off * STEP, autoAlpha: Math.abs(off) > 2 ? 0 : 1 });
    });
    var n = Math.round(pos.v);
    if (n === active) return;
    active = n;
    words.forEach(function (w, i) { w.classList.toggle("is-on", i === n); w.classList.toggle("is-past", i < n); });
    dots.forEach(function (d, i) { d.classList.toggle("is-on", i === n); });
  }
  measure();
  ScrollTrigger.addEventListener("refresh", measure);
  gsap.to(pos, {
    // Hold on each plate, then turn to the next.
    v: plates.length - 1, onUpdate: spin,
    ease: function (p) { var n = plates.length - 1, t = p * n, i = Math.min(Math.floor(t), n - 1); return (i + gsap.parseEase("power2.inOut")(t - i)) / n; },
    scrollTrigger: { trigger: ".susan", start: "top top", end: "bottom bottom", scrub: 0.4 }
  });

  // Gallery: vertical scroll drives the strip on wide, hover-capable screens.
  var gal = $(".gal"), track = $(".gal__track");
  gsap.matchMedia().add("(min-width: 900px) and (hover: hover)", function () {
    gal.classList.add("is-driven");
    var PACE = 0.8; // vertical pixels scrolled per pixel of strip
    function dist() { return Math.max(0, track.scrollWidth - innerWidth); }
    function size() { gal.style.height = dist() * PACE + innerHeight + "px"; }
    function focus(e) { // keyboard: bring the focused photograph into view
      if (!e.target.matches(".shot:focus-visible")) return;
      $(".gal__stage").scrollLeft = 0;
      var y = gal.getBoundingClientRect().top + scrollY + PACE * Math.min(dist(), Math.max(0, e.target.offsetLeft - innerWidth / 3));
      lenis ? lenis.scrollTo(y, { immediate: true }) : scrollTo(0, y);
    }
    size();
    ScrollTrigger.addEventListener("refreshInit", size);
    track.addEventListener("focusin", focus);
    gsap.to(track, { x: function () { return -dist(); }, ease: "none", scrollTrigger: { trigger: gal, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true } });
    return function () {
      gal.classList.remove("is-driven");
      gal.style.height = "";
      ScrollTrigger.removeEventListener("refreshInit", size);
      track.removeEventListener("focusin", focus);
    };
  });

  // The street sign swings on its fixing.
  gsap.from(".visit__plate", { rotation: 9, duration: 2.4, ease: "elastic.out(1.2, 0.3)", transformOrigin: "0% 0%", scrollTrigger: { trigger: ".visit__plate", start: "top 80%" } });
  gsap.from(".foot__brand img", { rotation: -200, ease: "none", scrollTrigger: scrub(".foot", "top bottom", "bottom bottom") });

  addEventListener("load", function () {
    ScrollTrigger.refresh();
    var t = location.hash && document.getElementById(location.hash.slice(1));
    if (t) lenis ? lenis.scrollTo(t, { immediate: true }) : t.scrollIntoView();
  });
})();
