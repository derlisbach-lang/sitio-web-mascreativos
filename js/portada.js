// Portada: la costura entre publicidad y software se arrastra con mouse, dedo o teclado.
(() => {
  const s = document.querySelector(".pt-portada"); if (!s) return;
  const zona = s.querySelector(".pt-arrastre"), tir = s.querySelector(".pt-tirador");
  const reducir = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let val = 50, tocado = false, raf = 0;
  // 0 = todo publicidad a la vista … se mide sobre la escena, no sobre la ventana
  const poner = (v) => {
    val = Math.min(100, Math.max(0, v));
    const e = s.querySelector(".pt-escena").getBoundingClientRect(), w = s.getBoundingClientRect();
    s.style.setProperty("--c", (e.left - w.left + e.width * val / 100).toFixed(1) + "px");
    tir.setAttribute("aria-valuenow", Math.round(val));
    tir.setAttribute("aria-valuetext", `${Math.round(val)} % publicidad, ${Math.round(100 - val)} % software`);
  };
  const ir = (a, ms, luego) => { cancelAnimationFrame(raf); const de = val, t0 = performance.now(); const f = (t) => { const k = Math.min(1, (t - t0) / ms), q = 1 - Math.pow(1 - k, 4); poner(de + (a - de) * q); if (k < 1) raf = requestAnimationFrame(f); else if (luego) luego(); }; raf = requestAnimationFrame(f); };
  poner(50); addEventListener("resize", () => poner(val));
  const mover = (x) => { const e = s.querySelector(".pt-escena").getBoundingClientRect(); poner((x - e.left) / e.width * 100); };
  let act = false;
  zona.addEventListener("pointerdown", (ev) => { if (ev.button) return; act = tocado = true; cancelAnimationFrame(raf); zona.setPointerCapture(ev.pointerId); if (!ev.target.closest(".pt-tirador")) mover(ev.clientX); });
  zona.addEventListener("pointermove", (ev) => { if (act) mover(ev.clientX); });
  ["pointerup", "pointercancel"].forEach((n) => zona.addEventListener(n, () => { act = false; }));
  tir.addEventListener("keydown", (ev) => { const d = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5, PageDown: -20, PageUp: 20 }[ev.key]; const f = ev.key === "Home" ? 0 : ev.key === "End" ? 100 : d ? val + d : null; if (f === null) return; ev.preventDefault(); tocado = true; cancelAnimationFrame(raf); poner(f); });
  // muestra una vez que la costura se mueve; si la persona la toca, manda ella
  if (!reducir) setTimeout(() => { if (!tocado && scrollY < 200) ir(66, 900, () => !tocado && ir(36, 1200, () => !tocado && ir(50, 900))); }, document.documentElement.classList.contains("con-splash") ? 3000 : 900);
  // proyectos
  s.querySelectorAll(".pt-cla .pt-tabs button").forEach((b) => b.addEventListener("click", () => {
    const id = b.dataset.p;
    s.querySelectorAll(".pt-toma").forEach((i) => { i.loading = "eager"; i.classList.toggle("activa", i.dataset.p === id); });
    s.querySelectorAll(".pt-nota span").forEach((n) => { n.hidden = n.dataset.p !== id; });
    s.querySelectorAll(".pt-tabs button").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.p === id)));
  }));
})();
