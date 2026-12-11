// Arma las páginas del sitio: cabecera + cuerpo + pie.
// Uso: node fuente/armar.mjs   (escribe las 5 páginas y las páginas de caso de casos.mjs en la carpeta del sitio)
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { casos } from "./casos.mjs";
const DIR = fileURLToPath(new URL(".", import.meta.url));
const DEST = fileURLToPath(new URL("..", import.meta.url));
// versión de CSS y JS por contenido: el navegador no usa una copia vieja guardada en caché
const ver = (f) => createHash("sha1").update(readFileSync(DEST + f)).digest("hex").slice(0, 8);
const vCss = ver("css/estilos.css"), vJs = ver("js/sitio.js");

const paginas = [
  { arch: "index.html", id: "inicio", titulo: "+creativos · Publicidad + software, en paralelo", desc: "Agencia de publicidad y desarrollo de software en Costa Rica. Diseñamos la idea y programamos el resto: campañas, contenido, video, sitios, automatizaciones, agentes y aplicaciones." },
  { arch: "servicios.html", id: "servicios", titulo: "Servicios · +creativos", desc: "Publicidad (estrategia, campañas, contenido, video, identidad) y software (sitios, aplicaciones, automatizaciones y agentes con IA), en un mismo equipo." },
  { arch: "portafolio.html", id: "portafolio", titulo: "Portafolio · +creativos", desc: "Proyectos de +creativos: sistemas a la medida con su campaña en video, e identidad de marca con logo animado." },
  { arch: "nosotros.html", id: "nosotros", titulo: "Nosotros · +creativos", desc: "+creativos une la publicidad que conecta con las personas y el software que hace que las ideas funcionen. Hecho en Costa Rica." },
  { arch: "contacto.html", id: "contacto", titulo: "Contacto · +creativos", desc: "Cuéntenos su proyecto por WhatsApp o correo. +creativos, Costa Rica." },
];

const nav = [
  ["index.html", "inicio", "Inicio"],
  ["servicios.html", "servicios", "Servicios"],
  ["portafolio.html", "portafolio", "Portafolio"],
  ["nosotros.html", "nosotros", "Nosotros"],
];

const icoChat = `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.6 3.8c-.5.4-1.4.1-1.4-.6V5.5Z" fill="#B8E02A"/><path d="M8.5 9.5h7M8.5 12.5h4.5" stroke="#0A1A3F" stroke-width="1.8" stroke-linecap="round"/></svg>`;

const cab = (id) => `<a class="saltar" href="#contenido">Saltar al contenido</a>
<header class="cabecera">
  <div class="contenedor">
    <a class="logo" href="index.html" aria-label="+creativos, inicio"><picture class="logo-claro"><source media="(prefers-reduced-motion: reduce)" srcset="img/creativos-logo-color.svg"><img src="img/creativos-logo-animado.svg" alt="+creativos" width="140" height="34"></picture><picture class="logo-osc"><source media="(prefers-reduced-motion: reduce)" srcset="img/creativos-logo-color-sobre-oscuro.svg"><img src="img/creativos-logo-animado-sobre-oscuro.svg" alt="+creativos" width="140" height="34"></picture></a>
    <nav class="navegacion" id="navegacion" aria-label="Principal">
      <ul class="menu">
${nav.map(([h, k, t]) => `        <li><a href="${h}"${k === id ? ' aria-current="page"' : ""}>${t}</a></li>`).join("\n")}
        <li class="menu-cta"><a href="contacto.html"${id === "contacto" ? ' aria-current="page"' : ""}>Hablemos</a></li>
      </ul>
    </nav>
    <div class="acciones">
      <button class="btn-tema" type="button" aria-label="Cambiar el tema de color"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 1.5a6.5 6.5 0 0 1 0 13Z" fill="currentColor"/></svg><span>auto</span></button>
      <button class="btn-menu" type="button" aria-expanded="false" aria-controls="navegacion"><span>menú</span></button>
    </div>
  </div>
</header>`;

const pie = `<footer class="pie">
  <div class="contenedor">
    <div class="arriba">
      <div>
        <a class="logo" href="index.html"><picture><source media="(prefers-reduced-motion: reduce)" srcset="img/creativos-logo-color-sobre-oscuro.svg"><img src="img/creativos-logo-animado-sobre-oscuro.svg" alt="+creativos" width="148" height="36"></picture></a>
        <p class="lema">publicidad + software</p>
        <p style="margin-top:18px;max-width:34ch">Diseñamos la idea y programamos el resto. Desde Costa Rica.</p>
      </div>
      <div>
        <h4>SITIO</h4>
        <ul>
${nav.map(([h, , t]) => `          <li><a href="${h}">${t}</a></li>`).join("\n")}
          <li><a href="contacto.html">Contacto</a></li>
        </ul>
      </div>
      <div>
        <h4>CONTACTO</h4>
        <ul>
          <li><a href="https://wa.me/50687638970" target="_blank" rel="noopener">WhatsApp +506 8763-8970</a></li>
          <li><a href="tel:+50687638970">Llamar</a></li>
          <li><a href="mailto:derlis@mascreativoscom.com">derlis@mascreativoscom.com</a></li>
        </ul>
      </div>
    </div>
    <div class="abajo">
      <span>© <span data-anio>2026</span> +creativos · Costa Rica</span>
      <span>hecho en casa, con código propio_</span>
    </div>
  </div>
</footer>
<a class="wa" href="https://wa.me/50687638970?text=${encodeURIComponent("Hola, +creativos. Quiero contarles un proyecto.")}" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp">${icoChat}<span>Escríbanos</span></a>`;

// ---- Páginas de caso (una por proyecto), con los datos de casos.mjs
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const medioCaso = (m) => m.video
  ? `<video controls preload="metadata" playsinline poster="${m.poster}" width="1280" height="720" aria-label="${esc(m.etiqueta)}"><source src="${m.video}" type="video/mp4"></video>`
  : `<img src="${m.img}" alt="${esc(m.alt)}" width="${m.ancho}" height="${m.alto}" fetchpriority="high">`;
const cuerpoCaso = (c, i) => {
  const sig = casos[(i + 1) % casos.length];
  return `<section class="cabeza-pag caso-cab">
  <div class="contenedor">
    <a class="volver" href="portafolio.html#${c.slug}"><span aria-hidden="true">&lt;</span> Portafolio</a>
    <div class="rej">
      <div>
        <span class="indice">${esc(c.indice)}</span>
        <h1>${esc(c.nombre)}</h1>
      </div>
      <p class="entrada">${esc(c.entrada)}</p>
    </div>
    <dl class="ficha">
${c.ficha.map(([k, v, url]) => `      <div><dt>${esc(k)}</dt><dd>${url ? `<a class="enlace" href="${url}" target="_blank" rel="noopener">${esc(v)} <span class="flecha" aria-hidden="true">&gt;</span></a>` : esc(v)}</dd></div>`).join("\n")}
    </dl>
  </div>
</section>

<section class="caso-medio">
  <div class="contenedor"><div class="video revela"${c.medio.img ? ` style="aspect-ratio:${c.medio.ancho}/${c.medio.alto}"` : ""}>${medioCaso(c.medio)}</div></div>
</section>

<div class="franja">
  <section class="carriles" aria-label="El caso">
    <div class="carril pub">
      <p class="ojo">el punto de partida</p>
      <p class="caso-texto">${esc(c.reto)}</p>
${c.pub ? `      <p class="ojo caso-ojo2">lo que se dijo</p>
      <p class="caso-texto">${esc(c.pub)}</p>` : ""}
    </div>
    <div class="carril sw">
      <p class="ojo">lo que se programó</p>
      <p class="caso-texto">${esc(c.sw)}</p>
${c.sw2 ? `      <p class="caso-texto">${esc(c.sw2)}</p>` : ""}
    </div>
    <div class="costura" aria-hidden="true"><span>+</span></div>
  </section>
</div>

<section class="seccion caso-hoy">
  <div class="contenedor">
    <h2 class="titulo-sec">Cómo funciona hoy.</h2>
    <ul class="filas">
${c.hoy.map((h) => `      <li><p>${esc(h)}</p></li>`).join("\n")}
    </ul>
  </div>
</section>

<section class="caso-galeria" aria-label="Más imágenes del proyecto">
  <div class="contenedor galeria">
${c.galeria.map((g) => `    <figure class="revela${g.ancho / g.alto > 2 ? " ancha" : ""}"><img src="${g.img}" alt="${esc(g.alt)}" loading="lazy" width="${g.ancho}" height="${g.alto}"></figure>`).join("\n")}
  </div>
</section>

<section class="seccion osc">
  <div class="contenedor llamado">
    <div>
      <a class="siguiente" href="caso-${sig.slug}.html"><span class="ojo">siguiente caso</span><span class="sig-nombre">${esc(sig.nombre)} <span class="flecha" aria-hidden="true">&gt;</span></span></a>
      <div class="botones"><a class="btn btn-lima" href="contacto.html">Cuéntenos su proyecto <span class="flecha">&gt;</span></a><a class="btn btn-linea" href="portafolio.html">Todos los trabajos</a></div>
    </div>
    <div class="patron" aria-hidden="true"></div>
  </div>
</section>`;
};

const todas = [
  ...paginas.map((p) => ({ ...p, cuerpo: readFileSync(DIR + "cuerpos/" + p.id + ".html", "utf8") })),
  ...casos.map((c, i) => ({ arch: `caso-${c.slug}.html`, id: "portafolio", titulo: `${c.nombre} · Caso · +creativos`, desc: c.desc, og: c.medio.poster || c.medio.img, cuerpo: cuerpoCaso(c, i) })),
];

for (const p of todas) {
  const cuerpo = p.cuerpo;
  const html = `<!DOCTYPE html>
<html lang="es-CR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.titulo}</title>
<meta name="description" content="${p.desc}">
<meta name="theme-color" content="#0A1A3F">
<meta property="og:title" content="${p.titulo}">
<meta property="og:description" content="${p.desc}">
<meta property="og:image" content="${p.og || "img/poster-logo.jpg"}">
<meta property="og:locale" content="es_CR">
<link rel="icon" href="img/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="img/favicon-32.png">
<link rel="apple-touch-icon" href="img/favicon-180.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/estilos.css?v=${vCss}">
<script>try{var t=localStorage.getItem("tema");if(t==="claro"||t==="oscuro")document.documentElement.dataset.tema=t}catch(e){}</script>
<script>try{if(!sessionStorage.getItem("splash")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("con-splash");sessionStorage.setItem("splash","1")}}catch(e){}</script>
</head>
<body>
<div class="splash" aria-hidden="true"><img src="img/creativos-logo-animado-sobre-oscuro.svg" alt="" width="1172" height="286"><span class="splash-lema">publicidad <b>+</b> software</span></div>
${cab(p.id)}
<main id="contenido">
${cuerpo.trim()}
</main>
${pie}
<script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js" defer></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js" defer></script>
<script src="js/sitio.js?v=${vJs}" defer></script>
</body>
</html>
`;
  writeFileSync(DEST + p.arch, html);
  console.log("ok", p.arch);
}
