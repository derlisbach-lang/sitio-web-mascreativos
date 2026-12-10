// Arma las páginas del sitio: cabecera + cuerpo + pie.
// Uso: node fuente/armar.mjs   (escribe las 5 páginas en la carpeta del sitio)
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
const DIR = fileURLToPath(new URL(".", import.meta.url));
const DEST = fileURLToPath(new URL("..", import.meta.url));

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

for (const p of paginas) {
  const cuerpo = readFileSync(DIR + "cuerpos/" + p.id + ".html", "utf8");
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
<meta property="og:image" content="img/poster-logo.jpg">
<meta property="og:locale" content="es_CR">
<link rel="icon" href="img/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="img/favicon-32.png">
<link rel="apple-touch-icon" href="img/favicon-180.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/estilos.css">
<script>try{var t=localStorage.getItem("tema");if(t==="claro"||t==="oscuro")document.documentElement.dataset.tema=t}catch(e){}</script>
</head>
<body>
${cab(p.id)}
<main id="contenido">
${cuerpo.trim()}
</main>
${pie}
<script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js" defer></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js" defer></script>
<script src="js/sitio.js" defer></script>
</body>
</html>
`;
  writeFileSync(DEST + p.arch, html);
  console.log("ok", p.arch);
}
