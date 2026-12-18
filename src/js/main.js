(function () {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  };

  requestAnimationFrame(() => document.body.classList.add("ready"));

  /* ---------- Washi Day / Inkstone Night ---------- */
  const themeBtn = document.querySelector(".theme-toggle");
  const syncTheme = () =>
    themeBtn?.setAttribute("aria-label", root.dataset.theme === "night" ? "Switch to Washi Day" : "Switch to Inkstone Night");
  syncTheme();
  themeBtn?.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "night" ? "day" : "night";
    store.set("theme", root.dataset.theme);
    syncTheme();
  });

  /* ---------- Quick Brief / Scroll Journey ---------- */
  const modeBtn = document.querySelector(".mode-toggle");
  const setBrief = (on) => {
    root.classList.toggle("brief", on);
    modeBtn?.setAttribute("aria-pressed", String(on));
    store.set("mode", on ? "brief" : "journey");
    if (on) revealAll();
  };
  modeBtn?.setAttribute("aria-pressed", String(root.classList.contains("brief")));
  modeBtn?.addEventListener("click", () => setBrief(!root.classList.contains("brief")));
  document.querySelectorAll(".brief-jump").forEach((b) =>
    b.addEventListener("click", () => { setBrief(true); window.scrollTo({ top: 0 }); })
  );

  /* ---------- Mobile nav ---------- */
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("nav");
  navToggle?.addEventListener("click", () => {
    const open = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!open));
    nav.classList.toggle("open", !open);
  });
  nav?.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => { navToggle?.setAttribute("aria-expanded", "false"); nav.classList.remove("open"); })
  );

  /* ---------- Scroll: top bar, current chapter, rail progress, ridge parallax ---------- */
  const topbar = document.querySelector(".topbar");
  const rail = document.querySelector(".rail");
  const navLinks = [...document.querySelectorAll(".nav a, .rail a")];
  const chapterIds = ["top", "projects", "hackathon", "skills", "beyond", "contact"];
  const chapters = chapterIds.map((id) => document.getElementById(id)).filter(Boolean);
  const ridges = document.querySelectorAll(".ridge");
  let ticking = false;

  function onScroll() {
    const y = window.scrollY;
    topbar?.classList.toggle("solid", y > 30);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    rail?.style.setProperty("--progress", max > 0 ? Math.min(1, y / max).toFixed(4) : 0);
    if (!reduceMotion && !root.classList.contains("brief") && y < window.innerHeight * 1.2) {
      ridges.forEach((r) => { r.style.transform = `translateY(${y * parseFloat(r.dataset.depth)}px)`; });
    }
    let current = "top";
    chapters.forEach((c) => { if (c.offsetParent !== null && c.getBoundingClientRect().top < window.innerHeight * 0.4) current = c.id; });
    navLinks.forEach((a) => {
      const id = (a.getAttribute("href") || "").split("#")[1];
      a.classList.toggle("is-current", id === current);
      if (id === current) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
    });
    ticking = false;
  }
  window.addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();

  /* ---------- Reveals: fades, folio unrolling, brush dividers ---------- */
  const revealables = document.querySelectorAll(".reveal, .folio, .divider, .plaque");
  function revealAll() { revealables.forEach((el) => el.classList.add("in")); }
  if ("IntersectionObserver" in window && !reduceMotion && !root.classList.contains("brief")) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
    revealables.forEach((el) => io.observe(el));
  } else {
    revealAll();
  }

  /* ---------- Dossier dialogs ("Open scroll") ---------- */
  document.querySelectorAll("[data-dialog]").forEach((link) => {
    const dlg = document.getElementById(link.dataset.dialog);
    if (!dlg || typeof dlg.showModal !== "function") return; // falls back to the project page
    link.addEventListener("click", (e) => {
      e.preventDefault();
      dlg.showModal();
      dlg.querySelector(".dossier-close")?.focus();
    });
  });
  document.querySelectorAll("dialog.dossier").forEach((dlg) => {
    dlg.querySelector(".dossier-close")?.addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); }); // click on backdrop
  });

  /* ---------- Hanko: "Leave your seal" (remembered on this device) ---------- */
  let seals = [];
  try { seals = JSON.parse(store.get("seals") || "[]"); } catch (e) { seals = []; }
  document.querySelectorAll(".hanko").forEach((btn) => {
    const id = btn.dataset.seal;
    if (seals.includes(id)) btn.setAttribute("aria-pressed", "true");
    btn.addEventListener("click", () => {
      const on = btn.getAttribute("aria-pressed") !== "true";
      btn.setAttribute("aria-pressed", String(on));
      seals = on ? [...new Set([...seals, id])] : seals.filter((s) => s !== id);
      store.set("seals", JSON.stringify(seals));
    });
  });

  /* ---------- Copy email with a "Copied" seal ---------- */
  document.querySelectorAll(".copy-email").forEach((btn) =>
    btn.addEventListener("click", async () => {
      const status = document.getElementById("copy-status");
      try {
        await navigator.clipboard.writeText(btn.dataset.email);
        btn.classList.add("copied");
        if (status) status.textContent = "Email address copied";
        setTimeout(() => { btn.classList.remove("copied"); if (status) status.textContent = ""; }, 1800);
      } catch (e) {
        window.location.href = "mailto:" + btn.dataset.email;
      }
    })
  );

  /* ---------- Bamboo slip draw ---------- */
  const drawBtn = document.querySelector(".omi-draw");
  const slip = document.querySelector(".omi-slip");
  let slips = [];
  try { slips = JSON.parse(document.getElementById("slips")?.textContent || "[]"); } catch (e) {}
  let bag = [];
  drawBtn?.addEventListener("click", () => {
    if (!slips.length) return;
    if (!bag.length) bag = slips.map((_, i) => i).sort(() => Math.random() - 0.5);
    const s = slips[bag.pop()];
    slip.classList.remove("show");
    drawBtn.classList.remove("shaking");
    void drawBtn.offsetWidth; // restart the shake animation
    drawBtn.classList.add("shaking");
    setTimeout(() => {
      slip.querySelector(".omi-kind").textContent = s.kind;
      slip.querySelector(".omi-message").textContent = s.text;
      slip.classList.add("show");
      drawBtn.querySelector(".omi-title").textContent = "Draw another slip";
    }, reduceMotion ? 0 : 550);
  });

  /* ---------- 3D: hero art follows the pointer; folios tilt under it ---------- */
  const art = document.querySelector(".art-3d");
  const hero = document.querySelector(".hero");
  if (art && hero && finePointer && !reduceMotion) {
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = null;
    const step = () => {
      cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
      art.style.setProperty("--rx", cy.toFixed(2) + "deg");
      art.style.setProperty("--ry", cx.toFixed(2) + "deg");
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.01 ? requestAnimationFrame(step) : null;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(step); };
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 16;
      ty = -((e.clientY - r.top) / r.height - 0.5) * 12;
      kick();
    });
    hero.addEventListener("pointerleave", () => { tx = 0; ty = 0; kick(); });
  }
  if (finePointer && !reduceMotion) {
    document.querySelectorAll(".folio").forEach((card) => {
      const paper = card.querySelector(".folio-paper");
      card.addEventListener("pointermove", (e) => {
        if (root.classList.contains("brief")) return;
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        card.classList.add("tilting");
        card.style.setProperty("--ty", ((px - 0.5) * 8).toFixed(2) + "deg");
        card.style.setProperty("--tx", (-(py - 0.5) * 6).toFixed(2) + "deg");
        paper?.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
        paper?.style.setProperty("--my", (py * 100).toFixed(1) + "%");
      });
      card.addEventListener("pointerleave", () => {
        card.classList.remove("tilting");
        card.style.setProperty("--tx", "0deg");
        card.style.setProperty("--ty", "0deg");
      });
    });
  }

  /* ---------- Sakura petal trail behind the cursor (mouse users only) ---------- */
  const trail = document.querySelector(".sakura-trail");
  if (trail && finePointer && !reduceMotion) {
    const tctx = trail.getContext("2d");
    const pinks = ["#F6B8C8", "#F2A3B8", "#FAD0DB", "#EE8FAA"];
    const bits = [];
    let last = null, looping = false;
    const fit = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      trail.width = innerWidth * dpr; trail.height = innerHeight * dpr;
      tctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    fit();
    window.addEventListener("resize", fit);

    window.addEventListener("pointermove", (e) => {
      if (last && Math.hypot(e.clientX - last.x, e.clientY - last.y) < 14) return; // one petal every ~14px
      last = { x: e.clientX, y: e.clientY };
      if (bits.length > 45) bits.shift();
      bits.push({
        x: e.clientX, y: e.clientY, r: 4.5 + Math.random() * 4,
        vx: (Math.random() - 0.5) * 0.9, vy: 0.3 + Math.random() * 0.6,
        a: Math.random() * Math.PI * 2, va: (Math.random() - 0.5) * 0.12,
        life: 1, c: pinks[(Math.random() * pinks.length) | 0],
      });
      if (!looping) { looping = true; requestAnimationFrame(tick); }
    }, { passive: true });

    function tick() {
      tctx.clearRect(0, 0, innerWidth, innerHeight);
      for (let i = bits.length - 1; i >= 0; i--) {
        const b = bits[i];
        b.life -= 0.016;
        if (b.life <= 0) { bits.splice(i, 1); continue; }
        b.vy += 0.015; b.x += b.vx + Math.sin(b.a) * 0.3; b.y += b.vy; b.a += b.va;
        tctx.save();
        tctx.globalAlpha = b.life * 0.9;
        tctx.translate(b.x, b.y); tctx.rotate(b.a);
        tctx.scale(1, 0.5 + 0.5 * Math.abs(Math.cos(b.a * 1.5)));
        tctx.fillStyle = b.c;
        tctx.beginPath();
        tctx.moveTo(0, b.r);
        tctx.bezierCurveTo(-b.r, b.r * 0.2, -b.r * 0.7, -b.r, 0, -b.r * 0.7);
        tctx.bezierCurveTo(b.r * 0.7, -b.r, b.r, b.r * 0.2, 0, b.r);
        tctx.fill();
        tctx.restore();
      }
      if (bits.length) requestAnimationFrame(tick);
      else { looping = false; tctx.clearRect(0, 0, innerWidth, innerHeight); }
    }
  }

  /* ---------- Plum petals and ink flecks (low count, paused offscreen) ---------- */
  const canvas = document.querySelector(".petals");
  if (canvas && hero && !reduceMotion) {
    const ctx = canvas.getContext("2d");
    const colors = ["#EFB5C3", "#F4C6D0", "#E79AAD", "#F8D6DC"];
    let W = 0, H = 0, running = false, inkColor = "#1D1917";
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = hero.clientWidth; H = hero.clientHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const make = (anywhere) => {
      const fleck = Math.random() < 0.3;
      return {
        fleck, x: Math.random() * W * 1.2 - W * 0.2, y: anywhere ? Math.random() * H : -20,
        r: fleck ? 1 + Math.random() * 1.6 : 4 + Math.random() * 5,
        vx: 0.25 + Math.random() * 0.5, vy: 0.35 + Math.random() * 0.6,
        a: Math.random() * Math.PI * 2, va: (Math.random() - 0.5) * 0.04, phase: Math.random() * Math.PI * 2,
        c: colors[(Math.random() * colors.length) | 0],
      };
    };
    resize();
    const petals = Array.from({ length: W < 700 ? 8 : 16 }, () => make(true));
    window.addEventListener("resize", resize);

    function draw(p) {
      if (p.fleck) {
        ctx.fillStyle = inkColor;
        ctx.globalAlpha = 0.35;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 0.8;
        return;
      }
      ctx.save();
      ctx.translate(p.x, p.y); ctx.rotate(p.a);
      ctx.scale(1, 0.45 + 0.55 * Math.abs(Math.cos(p.a * 1.7)));
      ctx.fillStyle = p.c;
      ctx.beginPath();
      ctx.moveTo(0, p.r);
      ctx.bezierCurveTo(-p.r, p.r * 0.2, -p.r * 0.7, -p.r, 0, -p.r * 0.7);
      ctx.bezierCurveTo(p.r * 0.7, -p.r, p.r, p.r * 0.2, 0, p.r);
      ctx.fill();
      ctx.restore();
    }
    function frame() {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      inkColor = getComputedStyle(root).getPropertyValue("--ink").trim();
      ctx.globalAlpha = 0.8;
      for (const p of petals) {
        p.phase += 0.012;
        p.x += p.vx + Math.sin(p.phase) * 0.5;
        p.y += p.vy; p.a += p.va;
        if (p.y > H + 20 || p.x > W + 20) Object.assign(p, make(false));
        draw(p);
      }
      requestAnimationFrame(frame);
    }
    new IntersectionObserver(([e]) => {
      const was = running;
      running = e.isIntersecting && !root.classList.contains("brief");
      if (running && !was) requestAnimationFrame(frame);
    }).observe(hero);
  }
})();
