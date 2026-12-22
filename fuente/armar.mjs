// Arma las páginas del sitio: cabecera + cuerpo + pie.
// Uso: node fuente/armar.mjs   (escribe las 5 páginas y las páginas de caso de casos.mjs en la carpeta del sitio)
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { casos } from "./casos.mjs";
import { portada } from "./portada.mjs";
const DIR = fileURLToPath(new URL(".", import.meta.url));
const DEST = fileURLToPath(new URL("..", import.meta.url));
// versión de CSS y JS por contenido: el navegador no usa una copia vieja guardada en caché
const ver = (f) => createHash("sha1").update(readFileSync(DEST + f)).digest("hex").slice(0, 8);
const vCss = ver("css/estilos.css"), vJs = ver("js/sitio.js");
const v3d = ver("js/simbolo3d.js"), vPor = ver("js/portada.js");
const THREE_V = "0.170.0";
const extraInicio = {
  head: `<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@${THREE_V}/build/three.module.min.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@${THREE_V}/examples/jsm/"}}</script>`,
  body: `<script src="js/portada.js?v=${vPor}" defer></script>
<script type="module" src="js/simbolo3d.js?v=${v3d}"></script>`,
};

const paginas = [
  { arch: "index.html", id: "inicio", titulo: "+creativos · Publicidad + software, en paralelo", desc: "Agencia de publicidad y desarrollo de software en Costa Rica. Diseñamos la idea y programamos el resto: campañas, contenido, video, sitios, automatizaciones, agentes y aplicaciones." },
  { arch: "servicios.html", id: "servicios", titulo: "Servicios · +creativos", desc: "Publicidad (estrategia, campañas, contenido, video, identidad) y software (sitios, aplicaciones, automatizaciones y agentes con IA), en un mismo equipo." },
  { arch: "software.html", id: "software", titulo: "Desarrollo de software a la medida en Costa Rica · +creativos", desc: "Sitios, aplicaciones web, automatizaciones y asistentes con IA para empresas de Costa Rica. Proceso claro, plazos de 2 a 10 semanas, un mes de ajustes sin costo y el código a su nombre." },
  { arch: "portafolio.html", id: "portafolio", titulo: "Portafolio · +creativos", desc: "Proyectos de +creativos: sistemas a la medida con su campaña en video, e identidad de marca con logo animado." },
  { arch: "nosotros.html", id: "nosotros", titulo: "Nosotros · +creativos", desc: "+creativos une la publicidad que conecta con las personas y el software que hace que las ideas funcionen. Hecho en Costa Rica." },
  { arch: "contacto.html", id: "contacto", titulo: "Contacto · +creativos", desc: "Cuéntenos su proyecto por WhatsApp o correo. +creativos, Costa Rica." },
];

const nav = [
  ["index.html", "inicio", "Inicio"],
  ["servicios.html", "servicios", "Servicios"],
  ["software.html", "software", "Software"],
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

// ---- Mockup 3D (laptop + celular) con capturas reales que se desplazan solas: <!--mockup:slug[:inv]-->
const MOCKS = {
  sebana: { pc: 2100, nombre: "Reservas del Centro de Recreo SEBANA" },
  mqp: { pc: 1604, nombre: "Más que Pollo" },
  alai: { pc: 2100, nombre: "Alai Boutique" },
  mariam: { pc: 2031, nombre: "Mariam Enfermera" },
  licitamas: { pc: 2100, nombre: "LicitaMás" },
};
const mockup = (slug, inv = false) => {
  const m = MOCKS[slug];
  const moverPc = ((1 - 0.625 / (m.pc / 1100)) * -100).toFixed(1);
  const moverCel = ((1 - (844 / 390) / (2500 / 450)) * -100).toFixed(1);
  return `<div class="mockup${inv ? " mk-inv" : ""}" role="img" aria-label="${esc(m.nombre)} en computadora y en celular">
        <div class="mk-escena">
          <div class="mk-laptop"><div class="mk-pantalla"><div class="mk-vista" style="--mover:${moverPc}%"><img src="img/mock/${slug}-pc.jpg" alt="" loading="lazy" width="1100" height="${m.pc}"></div></div><div class="mk-base" aria-hidden="true"></div></div>
          <div class="mk-cel"><div class="mk-vista" style="--mover:${moverCel}%"><img src="img/mock/${slug}-cel.jpg" alt="" loading="lazy" width="450" height="2500"></div></div>
        </div>
      </div>`;
};
const conMockups = (html) => html.replace(/<!--mockup:([a-z]+)(:inv)?-->/g, (_, slug, inv) => mockup(slug, !!inv));

// ---- Imágenes en WebP: si existe la versión .webp, la página la usa (las .jpg/.png quedan para og:image)
const aWebp = (html) => html
  .replace(/(src|poster)="(img\/[^"]+)\.(jpg|png)"/g, (m, at, base) => existsSync(DEST + base + ".webp") ? `${at}="${base}.webp"` : m)
  .replace(/url\(\.\.\/(img\/[^)]+)\.png\)/g, (m, base) => existsSync(DEST + base + ".webp") ? `url(../${base}.webp)` : m);

// color de cada cliente (clases .c-… en estilos.css)
const COLOR = { vigilante: "vigilante", licitamas: "azul", muebles: "muebles", "sebana-reservas": "sebana", "mas-que-pollo": "mqp", alai: "alai", mariam: "mariam" };

// ---- Páginas de caso (una por proyecto), con los datos de casos.mjs
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const medioCaso = (m) => m.video
  ? `<video controls preload="metadata" playsinline poster="${m.poster}" width="1280" height="720" aria-label="${esc(m.etiqueta)}"><source src="${m.video}" type="video/mp4"></video>`
  : `<img src="${m.img}" alt="${esc(m.alt)}" width="${m.ancho}" height="${m.alto}" fetchpriority="high">`;
const cuerpoCaso = (c, i) => {
  const sig = casos[(i + 1) % casos.length];
  return `<section class="cabeza-pag caso-cab ${c.mock ? "con-mock " : ""}c-${COLOR[c.slug]}">
  <div class="contenedor">
    <a class="volver" href="portafolio.html#${c.slug}"><span aria-hidden="true">&lt;</span> Portafolio</a>
    <div class="rej">
      <div>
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
  <div class="contenedor">${c.mock ? `<div class="caso-mock">${mockup(c.mock)}</div>` : `<div class="video revela"${c.medio.img ? ` style="aspect-ratio:${c.medio.ancho}/${c.medio.alto}"` : ""}>${medioCaso(c.medio)}</div>`}</div>
</section>

<div class="franja">
  <section class="carriles" aria-label="El caso">
    <div class="carril pub">
      <h2>El problema</h2>
      <p class="caso-texto">${esc(c.reto)}</p>
${c.pub ? `      <h2 class="caso-ojo2">Lo que se dijo</h2>
      <p class="caso-texto">${esc(c.pub)}</p>` : ""}
    </div>
    <div class="carril sw">
      <h2>Lo que construimos</h2>
      <p class="caso-texto">${esc(c.sw)}</p>
${c.sw2 ? `      <p class="caso-texto">${esc(c.sw2)}</p>` : ""}
    </div>
    <div class="costura" aria-hidden="true"><span>+</span></div>
  </section>
</div>

<section class="seccion caso-hoy">
  <div class="contenedor">
    <h2 class="titulo-sec">Cómo funciona hoy.</h2>${c.resultado ? `\n    <p class="resultado">${esc(c.resultado)}</p>` : ""}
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

<a class="siguiente c-${COLOR[sig.slug]}" href="caso-${sig.slug}.html"><span>Siguiente caso</span><b>${esc(sig.nombre)}&nbsp;<i aria-hidden="true">&gt;</i></b></a>

<section class="cierre">
  <div class="cierre-txt">
    <h2>${c.indice.startsWith("software") ? "¿Necesita un sistema así?" : "¿Qué idea quiere poner a funcionar?"}</h2>
    <div class="botones"><a class="btn btn-lima" href="contacto.html${c.indice.startsWith("software") ? "?tema=software" : ""}">${c.indice.startsWith("software") ? "Cotizar un sistema así" : "Cuéntenos su proyecto"} <span class="flecha">&gt;</span></a><a class="btn btn-linea" href="portafolio.html">Todos los trabajos</a></div>
  </div>
  <img class="cierre-simbolo" src="img/creativos-simbolo-color.svg" alt="" width="360" height="360" loading="lazy">
</section>`;
};

const todas = [
  ...paginas.map((p) => ({ ...p, cuerpo: conMockups(p.id === "inicio" ? portada : readFileSync(DIR + "cuerpos/" + p.id + ".html", "utf8")) })),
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
<link rel="stylesheet" href="css/estilos.css?v=${vCss}">${p.id === "inicio" ? "\n" + extraInicio.head : ""}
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
<script src="js/sitio.js?v=${vJs}" defer></script>${p.id === "inicio" ? "\n" + extraInicio.body : ""}
</body>
</html>
`;
  writeFileSync(DEST + p.arch, aWebp(html));
  console.log("ok", p.arch);
}
