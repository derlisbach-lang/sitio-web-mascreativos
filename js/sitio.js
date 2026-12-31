// +creativos · sitio web: menú, tema claro/oscuro, formulario y movimiento con GSAP (ver DESIGN.md §6).
(function () {
  const WHATSAPP = "50687638970";
  const CORREO = "derlis@mascreativoscom.com";
  const raiz = document.documentElement;
  const reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Si se muestra la pantalla de bienvenida, la portada empieza a moverse cuando se va.
  const espera = raiz.classList.contains("con-splash") ? 2400 : 0;
  if (espera) setTimeout(() => raiz.classList.remove("con-splash"), espera + 200);

  // ---- Menú en celular
  const btn = document.querySelector(".btn-menu");
  const nav = document.querySelector(".navegacion");
  if (btn && nav) {
    btn.addEventListener("click", () => {
      const abierto = nav.classList.toggle("abierta");
      btn.setAttribute("aria-expanded", String(abierto));
      btn.querySelector("span").textContent = abierto ? "cerrar" : "menú";
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("abierta")) { btn.click(); btn.focus(); }
    });
  }

  // ---- Tema: auto → claro → oscuro (se recuerda)
  const btnTema = document.querySelector(".btn-tema");
  if (btnTema) {
    const orden = ["auto", "claro", "oscuro"];
    const pintar = () => {
      const t = raiz.dataset.tema || "auto";
      btnTema.querySelector("span").textContent = t;
      btnTema.setAttribute("aria-label", `Tema de color: ${t}. Cambiar`);
    };
    pintar();
    btnTema.addEventListener("click", () => {
      const sig = orden[(orden.indexOf(raiz.dataset.tema || "auto") + 1) % orden.length];
      if (sig === "auto") delete raiz.dataset.tema; else raiz.dataset.tema = sig;
      try { sig === "auto" ? localStorage.removeItem("tema") : localStorage.setItem("tema", sig); } catch (e) {}
      pintar();
    });
  }

  // ---- Borde de la cabecera al bajar
  const cab = document.querySelector(".cabecera");
  const marcar = () => cab && cab.classList.toggle("con-borde", window.scrollY > 8);
  marcar();
  window.addEventListener("scroll", marcar, { passive: true });

  // ---- Formulario de contacto: arma el mensaje y lo abre en WhatsApp o en el correo.
  const form = document.querySelector("#form-contacto");
  if (form) {
    const err = form.querySelector(".error");
    // contacto.html?tema=software marca de una vez «Aplicación o sistema»
    if (new URLSearchParams(location.search).get("tema") === "software") {
      const c = form.querySelector('input[name="tema"][value="aplicación o sistema"]');
      if (c) c.checked = true;
    }
    const marcarCampo = (el, mal) => el.setAttribute("aria-invalid", mal ? "true" : "false");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const d = new FormData(form);
      const nombre = String(d.get("nombre") || "").trim();
      const empresa = String(d.get("empresa") || "").trim();
      const temas = d.getAll("tema").join(", ");
      const mensaje = String(d.get("mensaje") || "").trim();
      marcarCampo(form.nombre, !nombre); marcarCampo(form.mensaje, !mensaje);
      if (!nombre || !mensaje) {
        err.textContent = !nombre && !mensaje ? "Falta su nombre y contarnos un poco del proyecto." : !nombre ? "Falta su nombre." : "Cuéntenos un poco del proyecto.";
        (nombre ? form.mensaje : form.nombre).focus();
        return;
      }
      err.textContent = "";
      let t = `Hola, +creativos. Soy ${nombre}${empresa ? `, de ${empresa}` : ""}.\n`;
      if (temas) t += `Me interesa: ${temas}.\n`;
      const presupuesto = String(d.get("presupuesto") || ""), plazo = String(d.get("plazo") || "");
      if (presupuesto) t += `Presupuesto aproximado: ${presupuesto}.\n`;
      if (plazo) t += `Para cuándo: ${plazo.toLowerCase()}.\n`;
      t += `\n${mensaje}`;
      if (e.submitter && e.submitter.value === "correo") {
        location.href = `mailto:${CORREO}?subject=${encodeURIComponent("Proyecto: " + nombre)}&body=${encodeURIComponent(t)}`;
      } else {
        window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`, "_blank", "noopener");
      }
    });
    ["nombre", "mensaje"].forEach((n) => form[n].addEventListener("input", () => { if (form[n].value.trim()) marcarCampo(form[n], false); }));
  }

  // ---- Reel de portada: se reproduce solo (sin sonido) si la persona no pidió menos movimiento;
  // se pausa fuera de pantalla y tiene botón de pausa (WCAG 2.2.2).
  const reel = document.querySelector(".reel-video");
  const reelBtn = document.querySelector(".reel-btn");
  if (reel && reelBtn) {
    let pausadoPorPersona = reducir;
    const pintarBtn = () => {
      reelBtn.setAttribute("aria-pressed", String(pausadoPorPersona));
      reelBtn.querySelector("span").textContent = pausadoPorPersona ? "ver video" : "pausa";
      reelBtn.setAttribute("aria-label", pausadoPorPersona ? "Reproducir el video" : "Pausar el video");
    };
    const intentar = () => { if (!pausadoPorPersona) reel.play().catch(() => {}); };
    reelBtn.hidden = false;
    pintarBtn();
    reelBtn.addEventListener("click", () => {
      pausadoPorPersona = !pausadoPorPersona;
      pausadoPorPersona ? reel.pause() : reel.play().catch(() => {});
      pintarBtn();
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([e]) => { e.isIntersecting ? intentar() : reel.pause(); }, { threshold: 0.25 }).observe(reel);
    } else intentar();
  }

  // ---- Mockups 3D: se inclinan hacia el cursor y sus capturas se recorren solo mientras se ven.
  document.querySelectorAll(".mockup").forEach((mk) => {
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([e]) => mk.classList.toggle("en-vista", e.isIntersecting), { threshold: 0.2 }).observe(mk);
    }
    if (reducir || !window.matchMedia("(hover: hover)").matches) return;
    mk.addEventListener("pointermove", (e) => {
      const r = mk.getBoundingClientRect();
      mk.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      mk.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
    mk.addEventListener("pointerleave", () => { mk.style.setProperty("--px", 0); mk.style.setProperty("--py", 0); });
  });

  // ---- Filtros del portafolio (sin JS se ven todos los proyectos)
  const filtrosCaja = document.querySelector(".filtros-caja");
  if (filtrosCaja) {
    const proyectos = [...document.querySelectorAll(".proyecto[data-cat]")];
    const cuenta = filtrosCaja.querySelector(".filtros-cuenta");
    const botones = [...filtrosCaja.querySelectorAll("[data-filtro]")];
    filtrosCaja.hidden = false;
    const aplicar = (f) => {
      let n = 0, primero = true;
      proyectos.forEach((pr) => {
        const ve = !f || pr.dataset.cat.split(" ").includes(f);
        pr.hidden = !ve;
        pr.classList.toggle("primero-visible", ve && primero);
        if (ve) { n++; primero = false; }
      });
      botones.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filtro === f)));
      cuenta.textContent = f ? `${n} de ${proyectos.length} proyectos` : "";
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    };
    botones.forEach((b) => b.addEventListener("click", () => aplicar(b.dataset.filtro)));
  }

  // ---- Botones (v4.1). La portada tiene dos capas iguales y la oscura no recibe el mouse:
  // lo que pasa en un botón de la capa clara se copia en su gemelo de la capa oscura.
  const claros = [...document.querySelectorAll(".pt-cla .btn")], oscuros = [...document.querySelectorAll(".pt-osc .btn")];
  const conMouse = window.matchMedia("(hover: hover) and (pointer: fine)");
  const ambos = (b) => { const g = oscuros[claros.indexOf(b)]; return g ? [b, g] : [b]; };
  const poner = (b, k, v) => ambos(b).forEach((x) => x.style.setProperty(k, v));
  const copiar = (b, clase, si) => { const g = ambos(b)[1]; if (g) g.classList.toggle(clase, si); };
  document.querySelectorAll(".btn, .menu-cta a, .wa").forEach((b) => {
    const linea = b.matches(".btn-linea, .wa"); // los que se rellenan desde el cursor
    const origen = (e) => {
      const r = b.getBoundingClientRect();
      const pct = (v) => `${(Math.max(0, Math.min(1, v)) * 100).toFixed(1)}%`;
      poner(b, "--x", pct((e.clientX - r.left) / r.width));
      poner(b, "--y", pct((e.clientY - r.top) / r.height));
    };
    b.addEventListener("pointerenter", (e) => { if (linea) origen(e); if (e.pointerType === "mouse") copiar(b, "es-encima", true); });
    // al tocar: la clase va también en el botón, porque no todos los celulares activan :active enseguida
    let suelta;
    const tocar = (si) => ambos(b).forEach((x) => { x.classList.toggle("es-encima", si); x.classList.toggle("es-pulsado", si); });
    b.addEventListener("pointerdown", (e) => { if (e.pointerType === "mouse") return copiar(b, "es-pulsado", true); clearTimeout(suelta); if (linea) origen(e); tocar(true); });
    ["pointerup", "pointercancel"].forEach((n) => b.addEventListener(n, (e) => { if (e.pointerType === "mouse") return copiar(b, "es-pulsado", false); suelta = setTimeout(tocar, 280, false); }));
    b.addEventListener("pointerleave", (e) => {
      if (e.pointerType !== "mouse") return;
      if (linea) origen(e); // el relleno se recoge hacia donde sale el cursor
      copiar(b, "es-encima", false); copiar(b, "es-pulsado", false);
      if (!linea) { poner(b, "--mx", "0px"); poner(b, "--my", "0px"); }
    });
    b.addEventListener("focus", () => { if (!b.matches(":focus-visible")) return; if (linea && !b.matches(":hover")) { poner(b, "--x", "50%"); poner(b, "--y", "50%"); } copiar(b, "es-foco", true); });
    b.addEventListener("blur", () => copiar(b, "es-foco", false));
    // magnético: solo el principal, solo con mouse y como máximo 6 px
    if (!linea && !reducir) b.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse" || !conMouse.matches) return;
      const r = b.getBoundingClientRect(), t = getComputedStyle(b).translate.split(" ").map(parseFloat);
      const dx = e.clientX - (r.left + r.width / 2 - (t[0] || 0)), dy = e.clientY - (r.top + r.height / 2 - (t[1] || 0));
      const tope = (v) => Math.max(-6, Math.min(6, v)).toFixed(1) + "px";
      poner(b, "--mx", tope(dx * 0.09)); poner(b, "--my", tope(dy * 0.2));
    });
  });

  const anio = document.querySelector("[data-anio]");
  if (anio) anio.textContent = new Date().getFullYear();

  // ---- Movimiento con GSAP: solo si cargó y si la persona no pidió menos movimiento.
  // El contenido está visible de entrada; GSAP solo anima la llegada.
  (() => {
    if (!window.gsap || !window.ScrollTrigger) return;
    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    const salida = "expo.out";

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // 2. El + de la costura gira mientras se recorren los carriles.
      document.querySelectorAll(".carriles").forEach((sec) => {
        const mas = sec.querySelector(".costura span");
        // gira de a 90° (como el logo), nunca queda a medio camino en forma de «×»
        if (mas) {
          let paso = 0;
          ScrollTrigger.create({ trigger: sec, start: "top center", end: "bottom center", onUpdate: (st) => {
            const p = Math.round(st.progress * 2);
            if (p !== paso) { paso = p; gsap.to(mas, { rotate: p * 90, duration: 0.45, ease: "back.out(1.6)", overwrite: true }); }
          } });
        }
        // las filas de cada carril llegan en orden, una vez
        sec.querySelectorAll(".filas").forEach((lista) => {
          gsap.from(lista.children, { y: 14, opacity: 0, duration: 0.45, stagger: 0.05, ease: salida, scrollTrigger: { trigger: lista, start: "top 85%", once: true } });
        });
      });

      // 2b. El + de cada par gira 90° al llegar.
      gsap.utils.toArray(".pares li i").forEach((i) => gsap.from(i, { rotate: -90, scale: 0.6, duration: 0.6, ease: "back.out(1.6)", scrollTrigger: { trigger: i, start: "top 85%", once: true } }));

      // 3. Imágenes y videos de trabajos: se descubren de abajo hacia arriba.
      gsap.utils.toArray(".revela").forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(18% 0% 0% 0% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 28px)", duration: 0.9, ease: salida, scrollTrigger: { trigger: el, start: "top 88%", once: true } });
      });

      // 3b. Los mockups giran un poco mientras se recorren con el scroll.
      gsap.utils.toArray(".mockup").forEach((mk) => {
        const s = mk.closest(".proyecto.inv") ? -1 : 1;
        gsap.fromTo(mk, { "--giro": `${-12 * s}deg` }, { "--giro": `${8 * s}deg`, ease: "none", scrollTrigger: { trigger: mk, start: "top bottom", end: "bottom top", scrub: 0.6 } });
      });

    });
  })();
})();
