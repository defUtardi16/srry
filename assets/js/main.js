/* =====================================================================
   sebuah surat — semua gerak & fitur
   (teks diatur di assets/js/config.js)
   ===================================================================== */
(function () {
  "use strict";
  const C = window.CONFIG;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const hasG = !!(window.gsap && window.ScrollTrigger) && !reduce;
  if (hasG) gsap.registerPlugin(ScrollTrigger);
  else document.documentElement.classList.add("no-gsap");

  /* ------------------------------------------------ util teks */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const SVG = {
    circle: '<svg viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" vector-effect="non-scaling-stroke" d="M66 6 C 30 2, 5 14, 6 32 C 7 50, 40 57, 70 54 C 100 51, 117 40, 114 25 C 111 10, 86 3, 50 9"/></svg>',
    under:  '<svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" vector-effect="non-scaling-stroke" d="M3 12 C 38 5, 92 3, 140 6 C 164 7.5, 184 9, 197 7"/><path pathLength="1" vector-effect="non-scaling-stroke" d="M16 17 C 64 12, 122 11, 186 13"/></svg>',
    strike: '<svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" vector-effect="non-scaling-stroke" d="M2 11 C 50 7, 120 13, 198 6"/><path pathLength="1" vector-effect="non-scaling-stroke" d="M8 15 C 70 9, 140 14, 192 10"/></svg>',
    check:  '<svg viewBox="0 0 36 36" aria-hidden="true"><path pathLength="1" d="M5 19 C 9 22, 12 26, 14 30 C 19 18, 25 10, 33 3"/></svg>',
    star:   '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2 C21 14 26 19 38 20 C26 21 21 26 20 38 C19 26 14 21 2 20 C14 19 19 14 20 2Z"/></svg>',
    heart:  '<svg class="orn heart-doodle" viewBox="0 0 60 54" aria-hidden="true"><path class="stroke" d="M30 50 C 8 34, 2 22, 8 12 C 14 2, 26 4, 30 14 C 34 4, 46 2, 52 12 C 58 22, 52 34, 30 50Z"/></svg>',
  };
  const mark = s => esc(s)
    .replace(/==(.+?)==/g, '<span class="mk mk-hl">$1</span>')
    .replace(/\+\+(.+?)\+\+/g, '<span class="mk mk-hl pink">$1</span>')
    .replace(/\(\((.+?)\)\)/g, '<span class="mk mk-circle">$1' + SVG.circle + "</span>")
    .replace(/__(.+?)__/g, '<span class="mk mk-under">$1' + SVG.under + "</span>")
    .replace(/~~(.+?)~~/g, '<span class="mk mk-strike">$1' + SVG.strike + "</span>");

  function split(el) {
    const text = el.textContent; el.textContent = ""; let i = 0;
    text.split(/(\s+)/).forEach(tok => {
      if (!tok) return;
      if (/^\s+$/.test(tok)) { el.appendChild(document.createTextNode(" ")); return; }
      const w = document.createElement("span"); w.className = "w"; w.setAttribute("aria-hidden", "true");
      [...tok].forEach(c => { const ch = document.createElement("span"); ch.className = "ch"; ch.textContent = c; ch.style.setProperty("--i", i++); w.appendChild(ch); });
      el.appendChild(w);
    });
    el.setAttribute("aria-label", text);
  }
  const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
  const tanggal = d => d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });

  /* ------------------------------------------------ isi dari CONFIG */
  $$("[data-c]").forEach(e => { e.textContent = C[e.dataset.c] || ""; });
  const H = C.hero;
  set("heroKicker", H.kicker); set("heroAtas", H.atas); set("heroKata", H.kata); set("heroBawah", H.bawah);
  set("heroLede", H.lede); set("heroCatatan", H.catatan); set("heroTempel", H.tempel);
  [0, 1, 2].forEach(k => {
    const f = C.foto[k]; if (!f) { const fig = document.getElementById("h" + (k + 1) + "img"); if (fig) fig.closest("figure").remove(); return; }
    const img = document.getElementById("h" + (k + 1) + "img");
    img.src = f.src; img.alt = f.caption || ""; if (f.pos) img.style.objectPosition = f.pos;
    set("h" + (k + 1) + "cap", f.caption || "");
  });

  // ticker
  const words = ["maaf", "sorry", "gomen ne", "mianhae", "pardon", "aku salah", "maafin aku", "lo siento"];
  const tk = words.map(w => `<span>${esc(w)}</span><b>✿</b>`).join("");
  $("#ticker").innerHTML = tk + tk + tk + tk;

  // 01 pengakuan
  set("pgJudul", C.pengakuan.judul); set("pgBisik", C.pengakuan.bisik);
  $("#confess").innerHTML = C.pengakuan.baris.map((b, i) =>
    `<li class="rv"><span class="mono">— ${String(i + 1).padStart(2, "0")}</span><p>${mark(b)}</p></li>`).join("");

  // selingan
  set("ilWord", C.selingan);

  // 02 galeri
  const tapes = ["", "pink", "lav"];
  $("#galTrack").innerHTML = C.foto.map((f, i) => `
    <figure class="gcard polaroid" data-i="${i}" tabindex="0" role="button" aria-label="lihat foto: ${esc(f.caption || "")}">
      ${i % 2 ? '<span class="pin"></span>' : `<span class="tape ${tapes[i % 3]}"></span>`}
      <span class="ph-img"><img src="${esc(f.src)}" alt="${esc(f.caption || "")}" loading="lazy" style="object-position:${esc(f.pos || "50% 50%")}"></span>
      <figcaption class="hand">${esc(f.caption || "")}</figcaption>
      <span class="mono tag">${esc(f.tanggal || "")}</span>
    </figure>`).join("") +
    `<div class="gal-end">${SVG.heart}<p>${esc(C.galeriPenutup)}</p><span class="hand">— ${esc(C.dari)}</span></div>`;
  $$(".gcard img").forEach(img => {
    const chk = () => { if (img.naturalWidth > img.naturalHeight) img.closest(".gcard").classList.add("land"); if (hasG) ScrollTrigger.refresh(); };
    img.complete ? chk() : img.addEventListener("load", chk, { once: true });
  });

  // 03 alasan
  set("alJudul", C.alasan.judul); set("alBisik", C.alasan.bisik);
  const pastel = ["var(--peach)", "var(--lavender)", "var(--sage)", "var(--blush)", "var(--butter)", "var(--sky)"];
  const tilt = [-2, 1.5, -1, 2, -1.5, 1];
  $("#cards").innerHTML = C.alasan.kartu.map((k, i) => `
    <button class="flip rv" style="--c:${pastel[i % 6]};--r:${tilt[i % 6]}deg" aria-label="${esc(k.depan)}">
      <span class="flip-inner">
        <span class="face front"><span class="mono num">alasan ${String(i + 1).padStart(2, "0")}</span><span class="word">${esc(k.depan)}</span><span class="tap">ketuk ↺</span>${SVG.star}</span>
        <span class="face back"><span class="mono">no. ${String(i + 1).padStart(2, "0")} · ${esc(k.depan)}</span><span class="hand">${esc(k.belakang)}</span><span class="mono">♡</span></span>
      </span>
    </button>`).join("");

  // 04 janji
  set("jnJudul", C.janji.judul); set("jnBisik", C.janji.bisik); set("today", tanggal(new Date()));
  $("#promises").innerHTML = C.janji.daftar.map(t =>
    `<li class="rv"><span class="box">${SVG.check.replace("<svg", '<svg class="draw"')}</span><span class="p-text">${mark(t)}</span></li>`).join("");

  // 05 surat
  const S = C.surat;
  set("letterDate", tanggal(new Date())); set("letterHead", S.pembuka); set("letterSign", C.dari); set("letterPs", S.ps);
  const lb = $("#letterBody"); const letterWords = [];
  S.isi.forEach(par => {
    const p = document.createElement("p");
    par.split(" ").forEach((w, i, a) => { const s = document.createElement("span"); s.className = "w"; s.textContent = w + (i < a.length - 1 ? " " : ""); p.appendChild(s); letterWords.push(s); });
    lb.appendChild(p);
  });

  // 06 tanya
  const T = C.tanya;
  set("askTitle", T.judul); set("askBisik", T.bisik); set("yesBtn", T.ya); set("noBtn", T.tidak);

  // footer
  set("footSign", C.penutup + " " + C.dari + " ♡");
  let days = 0;
  if (C.sejak) {
    const d0 = new Date(C.sejak + "T00:00:00");
    days = Math.max(0, Math.floor((Date.now() - d0) / 864e5));
    set("sinceText", tanggal(d0));
  } else $("#counterWrap").remove();

  // pecah huruf untuk judul
  $$(".split-me").forEach(split);

  /* ------------------------------------------------ kelopak (canvas) */
  const cv = $("#petals"), cx = cv.getContext("2d"), DPR = Math.min(devicePixelRatio || 1, 2); let W, Hh;
  const resize = () => { W = cv.width = innerWidth * DPR; Hh = cv.height = innerHeight * DPR; };
  resize(); addEventListener("resize", resize);
  const COL = ["#F6CDB6", "#F3D3D6", "#DCD3EE", "#D2DFC8", "#F7E6B0", "#EBA58F"];
  const pick = a => a[(Math.random() * a.length) | 0];
  const ambient = reduce ? [] : Array.from({ length: 16 }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: Math.random() * 6 + 4, vy: Math.random() * .5 + .25, sw: Math.random() * 6, rot: Math.random() * 6, vr: (Math.random() - .5) * .03, c: pick(COL) }));
  let parts = [];
  function burst(x, y, n = 80, power = 1) {
    if (reduce) return;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, sp = (Math.random() * 9 + 3) * power;
      parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 4 * power, r: (Math.random() * 7 + 4) * Math.max(power, .6), rot: Math.random() * 6, vr: (Math.random() - .5) * .2, c: pick(COL), life: 1, heart: Math.random() < .3 });
    }
  }
  function petal(p) {
    cx.save(); cx.translate(p.x * DPR, p.y * DPR); cx.rotate(p.rot);
    if (p.heart) { cx.fillStyle = "#E08A78"; cx.font = `${p.r * 2.3 * DPR}px serif`; cx.textAlign = "center"; cx.textBaseline = "middle"; cx.fillText("♥", 0, 0); }
    else { cx.fillStyle = p.c; cx.beginPath(); cx.ellipse(0, 0, p.r * DPR, p.r * .55 * DPR, 0, 0, Math.PI * 2); cx.fill(); }
    cx.restore();
  }
  (function loop() {
    cx.clearRect(0, 0, W, Hh);
    cx.globalAlpha = .55;
    for (const p of ambient) { p.y += p.vy; p.sw += .015; p.x += Math.sin(p.sw) * .45; p.rot += p.vr; if (p.y > innerHeight + 20) { p.y = -20; p.x = Math.random() * innerWidth; } petal(p); }
    parts = parts.filter(p => p.life > 0);
    for (const p of parts) { p.x += p.vx; p.y += p.vy; p.vy += .16; p.vx *= .985; p.rot += p.vr; p.life -= .009; cx.globalAlpha = Math.max(p.life, 0); petal(p); }
    cx.globalAlpha = 1;
    requestAnimationFrame(loop);
  })();

  /* ------------------------------------------------ kursor + klik berbunga */
  if (fine && !reduce) {
    const cur = $(".cursor"); let tx = innerWidth / 2, ty = innerHeight / 2, x = tx, y = ty;
    addEventListener("mousemove", e => { tx = e.clientX; ty = e.clientY; });
    (function follow() { x += (tx - x) * .2; y += (ty - y) * .2; cur.style.transform = `translate(${x}px,${y}px)`; requestAnimationFrame(follow); })();
    document.addEventListener("mouseover", e => cur.classList.toggle("big", !!e.target.closest("a,button,.gcard,.flip,textarea")));
    addEventListener("mousedown", () => cur.classList.add("down"));
    addEventListener("mouseup", () => cur.classList.remove("down"));
  }
  addEventListener("click", e => { if (document.body.classList.contains("open") && !e.target.closest("button,a,textarea,.gcard")) burst(e.clientX, e.clientY, 10, .5); });

  /* ------------------------------------------------ musik */
  const bgm = $("#bgm"), musicBtn = $("#music"), L = C.lagu || {};
  let musicOk = !!L.file;
  set("musicTitle", [L.judul, L.penyanyi].filter(Boolean).join(" — "));
  if (musicOk) { bgm.src = L.file; bgm.addEventListener("error", () => { musicOk = false; musicBtn.classList.remove("ready"); }); }
  function fadeTo(v, ms = 2500) {
    const start = bgm.volume, t0 = performance.now();
    (function step(t) { const k = Math.min((t - t0) / ms, 1); bgm.volume = start + (v - start) * k; if (k < 1) requestAnimationFrame(step); else if (v === 0) bgm.pause(); })(t0);
  }
  const setState = on => { musicBtn.classList.toggle("on", on); set("musicState", ""); $(".music-state").textContent = on ? "sedang diputar" : "dijeda"; };
  function playMusic() {
    if (!musicOk) return;
    bgm.volume = 0;
    bgm.play().then(() => { musicBtn.classList.add("ready"); setState(true); fadeTo(L.volume ?? .6); })
      .catch(() => { if (musicOk) { musicBtn.classList.add("ready"); setState(false); } });
  }
  musicBtn.addEventListener("click", () => {
    if (bgm.paused) { bgm.play(); fadeTo(L.volume ?? .6, 800); setState(true); }
    else { fadeTo(0, 600); setState(false); }
  });

  /* ------------------------------------------------ intro: loader + amplop */
  const intro = $("#intro");
  (function load() {
    const t0 = performance.now(), dur = 1500;
    const ready = document.fonts ? document.fonts.ready : Promise.resolve();
    (function tick(t) {
      const k = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - k, 3);
      set("loadPct", Math.round(e * 100) + "%");
      if (k < 1) requestAnimationFrame(tick); else ready.then(() => intro.classList.add("ready"));
    })(t0);
  })();

  $("#openBtn").addEventListener("click", () => {
    intro.classList.add("opening");
    playMusic();
    const r = $("#openBtn").getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 50, .9);
    setTimeout(() => intro.classList.add("close"), 1500);
    setTimeout(() => {
      document.body.classList.remove("locked"); document.body.classList.add("open");
      window.scrollTo(0, 0);
      intro.classList.add("gone");
      start();
    }, 2350);
    setTimeout(() => intro.remove(), 3500);
  }, { once: true });

  /* ------------------------------------------------ mulai semua gerak */
  function start() {
    // hero berurutan
    const seq = [
      [0, () => $(".kicker").classList.add("in")],
      [150, () => $("#heroAtas").classList.add("in")],
      [450, () => { $("#heroKata").classList.add("in"); $("#heroBawah").classList.add("in"); }],
      [1100, () => $(".u-svg").classList.add("on")],
      [700, () => $("#heroStack").classList.add("in")],
      [1000, () => $(".lede").classList.add("in")],
      [1300, () => $(".hand-note").classList.add("in")],
      [1500, () => $(".hero-cta").classList.add("in")],
      [2200, () => $(".annot svg").classList.add("on")],
    ];
    seq.forEach(([t, f]) => setTimeout(f, t));

    // tampil saat digulir (berurutan dalam satu kelompok)
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in"); io.unobserve(e.target);
    }), { rootMargin: "0px 0px -10% 0px", threshold: .12 });
    const groups = new Map();
    $$(".rv, .split-me").forEach(el => {
      if (el.closest(".hero")) return;
      if (el.classList.contains("rv")) { const p = el.parentNode, i = groups.get(p) || 0; groups.set(p, i + 1); el.style.setProperty("--d", Math.min(i, 5) * 90 + "ms"); }
      io.observe(el);
    });

    // header ringkas + progress + paralaks
    const top = $("#top-bar"), prog = $("#progress"), par = $$("[data-speed]");
    let queued = false;
    function frame() {
      queued = false;
      top.classList.toggle("is-scrolled", scrollY > 12);
      const max = document.documentElement.scrollHeight - innerHeight;
      prog.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      if (!reduce) {
        const mid = innerHeight / 2;
        par.forEach(el => {
          const r = el.parentElement.getBoundingClientRect();
          if (r.bottom < -100 || r.top > innerHeight + 100) return;
          el.style.translate = `0 ${((r.top + r.height / 2 - mid) * parseFloat(el.dataset.speed)).toFixed(1)}px`;
        });
      }
    }
    addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(frame); } }, { passive: true });
    frame();

    // paralaks mouse di hero
    const stack = $("#heroStack");
    $$(".layer", stack).forEach(l => l.style.setProperty("--dp", (parseFloat(l.dataset.depth) || 10) / 30));
    if (fine && !reduce) {
      addEventListener("mousemove", e => {
        stack.style.setProperty("--mx", ((e.clientX / innerWidth - .5) * -30).toFixed(2));
        stack.style.setProperty("--my", ((e.clientY / innerHeight - .5) * -30).toFixed(2));
      });
    }

    // penanda bab + menu aktif
    const chap = $("#chapter"), navLinks = $$(".nav a");
    const cio = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      const s = e.target;
      set("chapNo", s.dataset.chapter); set("chapName", s.dataset.name);
      chap.classList.remove("chg"); void chap.offsetWidth; chap.classList.add("chg");
      navLinks.forEach(a => a.classList.toggle("act", a.getAttribute("href") === "#" + s.id));
    }), { threshold: 0, rootMargin: "-45% 0px -45% 0px" });
    $$("[data-chapter]").forEach(s => cio.observe(s));

    // penghitung hari
    const dc = $("#dayCount");
    if (dc) {
      const dio = new IntersectionObserver(es => es.forEach(e => {
        if (!e.isIntersecting) return; dio.disconnect();
        const t0 = performance.now();
        (function tick(t) { const k = Math.min((t - t0) / 2200, 1); dc.textContent = Math.round(days * (1 - Math.pow(1 - k, 4))).toLocaleString("id-ID"); if (k < 1) requestAnimationFrame(tick); })(t0);
      }), { threshold: .6 });
      dio.observe(dc);
    }

    if (hasG) scrollAnims(); else letterWords.forEach(w => (w.style.opacity = 1));
  }

  /* ------------------------------------------------ animasi GSAP (scrub) */
  function scrollAnims() {
    // hero: tumpukan foto naik pelan, judul sedikit bergeser
    gsap.to("#heroStack", { yPercent: -14, rotate: -2, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".hero-text", { y: -60, opacity: .2, ease: "none", scrollTrigger: { trigger: ".hero", start: "40% top", end: "bottom top", scrub: true } });

    // selingan: tulisan besar "ditulis" saat digulir
    const il = gsap.timeline({ scrollTrigger: { trigger: "#interlude", start: "top top", end: "bottom bottom", scrub: 1 } });
    il.fromTo(".il-top", { opacity: 0, y: 20, letterSpacing: "1em" }, { opacity: 1, y: 0, letterSpacing: ".22em", duration: .4 }, 0)
      .fromTo("#ilWord", { clipPath: "inset(-30% 120% -30% -20%)", scale: 1.15 }, { clipPath: "inset(-30% -20% -30% -20%)", scale: 1, duration: 1.4, ease: "power1.inOut" }, .1)
      .fromTo(".il-f1", { scale: 0, rotate: -180 }, { scale: 1, rotate: 0, duration: .8, ease: "back.out(2)" }, .6)
      .fromTo(".il-s1", { scale: 0, rotate: 90 }, { scale: 1, rotate: 0, duration: .8, ease: "back.out(2)" }, .8)
      .fromTo(".il-h1", { scale: 0, y: 40 }, { scale: 1, y: 0, duration: .8, ease: "back.out(2)" }, 1)
      .to({}, { duration: .8 })
      .to(["#ilWord", ".il-top"], { opacity: 0, y: -60, filter: "blur(10px)", duration: .7 })
      .to([".il-f1", ".il-s1", ".il-h1"], { scale: 0, duration: .5 }, "<");

    // galeri horizontal
    const track = $("#galTrack");
    const dist = () => Math.max(0, track.scrollWidth - innerWidth);
    gsap.to(track, {
      x: () => -dist(), ease: "none",
      scrollTrigger: { trigger: "#kenangan", start: "top top", end: () => "+=" + dist(), pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1 },
    });

    // surat: kata menyala satu per satu
    gsap.fromTo(letterWords, { opacity: .14 }, {
      opacity: 1, stagger: .1, ease: "none",
      scrollTrigger: { trigger: "#letterBody", start: "top 72%", end: "bottom 48%", scrub: true },
    });

    ScrollTrigger.refresh();
  }

  /* ------------------------------------------------ tautan menu: gulir halus lewat JS
     (bukan CSS scroll-behavior, karena itu bikin perhitungan ScrollTrigger meleset) */
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute("href").slice(1);
    const el = id === "top" ? document.body : document.getElementById(id); if (!el) return;
    e.preventDefault();
    const y = id === "top" ? 0 : el.getBoundingClientRect().top + scrollY - 60;
    window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
  });

  /* ------------------------------------------------ kartu bolak-balik */
  $("#cards").addEventListener("click", e => {
    const f = e.target.closest(".flip"); if (!f) return;
    f.classList.toggle("flipped");
    if (f.classList.contains("flipped")) { const r = f.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 3, 14, .55); }
  });

  /* ------------------------------------------------ lightbox */
  const lbox = $("#lightbox");
  function openLb(i) {
    const f = C.foto[i]; if (!f) return;
    $("#lbImg").src = f.src; $("#lbImg").alt = f.caption || "";
    set("lbCap", f.caption || ""); set("lbTag", f.tanggal || "");
    lbox.classList.add("open"); lbox.setAttribute("aria-hidden", "false");
  }
  const closeLb = () => { lbox.classList.remove("open"); lbox.setAttribute("aria-hidden", "true"); };
  $("#galTrack").addEventListener("click", e => { const g = e.target.closest(".gcard"); if (g) openLb(+g.dataset.i); });
  $("#galTrack").addEventListener("keydown", e => { const g = e.target.closest(".gcard"); if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openLb(+g.dataset.i); } });
  $$(".hero-stack .polaroid").forEach((p, i) => p.addEventListener("click", () => openLb(i)));
  lbox.addEventListener("click", e => { if (!e.target.closest(".lb-card")) closeLb(); });
  $("#lbClose").addEventListener("click", closeLb);
  addEventListener("keydown", e => { if (e.key === "Escape") closeLb(); });

  /* ------------------------------------------------ jawaban */
  let lastAnswer = null;
  function answer(yes) {
    lastAnswer = yes;
    const ghOk = !!(C.github && C.github.user && C.github.repo);
    const r = $("#result"), d = yes ? C.hasilYa : C.hasilTidak;
    r.classList.remove("yes", "no"); r.classList.add("show", yes ? "yes" : "no"); r.setAttribute("aria-hidden", "false");
    set("resTag", (yes ? "jawaban: dimaafin" : "jawaban: belum") + " · " + tanggal(new Date()));
    set("resTitle", d.judul); set("resText", d.teks); set("sendNote", "");
    const showGh = ghOk && (yes || C.simpanJugaKalauTidak), showWa = !!C.whatsapp;
    $("#sendGh").hidden = !showGh; $("#sendWa").hidden = !showWa;
    $("#sendbox").classList.toggle("on", showGh || showWa);
    document.body.classList.add("locked");
    if (yes) for (let i = 0; i < 5; i++) setTimeout(() => burst(Math.random() * innerWidth, innerHeight * (.2 + Math.random() * .4), 70), i * 280);
    else if (musicOk && !bgm.paused) fadeTo((L.volume ?? .6) * .4, 2000);
    if (hasG) {
      gsap.fromTo("#resTitle", { clipPath: "inset(-30% 120% -30% -20%)" }, { clipPath: "inset(-30% -20% -30% -20%)", duration: 2, ease: "power2.inOut", delay: .3 });
      gsap.fromTo(["#resText", "#sendbox", "#again"], { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .9, stagger: .2, delay: 1.2 });
    }
  }
  $("#yesBtn").addEventListener("click", () => answer(true));
  $("#noBtn").addEventListener("click", () => answer(false));

  const replyText = () => {
    const ans = lastAnswer ? "DIMAAFIN 🤍" : "BELUM DIMAAFIN";
    const msg = $("#msg").value.trim();
    return { ans, msg, body: `**jawaban:** ${ans}\n**waktu:** ${new Date().toLocaleString("id-ID")}\n\n**pesan:**\n${msg || "(tidak ada pesan)"}` };
  };
  $("#sendGh").addEventListener("click", () => {
    const t = replyText();
    const url = `https://github.com/${encodeURIComponent(C.github.user)}/${encodeURIComponent(C.github.repo)}/issues/new?title=${encodeURIComponent("[JAWABAN] " + t.ans)}&body=${encodeURIComponent(t.body)}`;
    const w = window.open(url, "_blank"); if (w) w.opener = null;
    set("sendNote", 'tinggal klik tombol hijau "create" di github ya 🤍');
  });
  $("#sendWa").addEventListener("click", () => {
    const t = replyText();
    const text = `${t.ans}\n\n${t.msg || ""}`.trim();
    const w = window.open(`https://wa.me/${C.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`, "_blank"); if (w) w.opener = null;
    set("sendNote", "whatsapp kebuka, tinggal kirim ya 🤍");
  });
  $("#again").addEventListener("click", () => {
    $("#result").classList.remove("show"); $("#result").setAttribute("aria-hidden", "true");
    document.body.classList.remove("locked");
    if (musicOk && !bgm.paused) fadeTo(L.volume ?? .6, 1500);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();
