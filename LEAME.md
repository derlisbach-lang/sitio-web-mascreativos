# Sitio web de +creativos

Sitio estático (HTML + CSS + un poco de JS, sin framework). Para verlo: doble clic en `index.html`.
Para publicarlo: subir **toda la carpeta** a cualquier hosting estático (Netlify, GitHub Pages, cPanel o el VPS).

- Páginas: `index.html`, `servicios.html`, `portafolio.html`, `nosotros.html`, `contacto.html`.
- Diseño: `DESIGN.md` manda (tokens OKLCH, modo oscuro, firma «la costura +»). Estilos: `css/estilos.css`. Script: `js/sitio.js`.
- Animaciones con GSAP + ScrollTrigger (desde jsDelivr). Sin internet o con «reducir movimiento» el sitio se ve completo, solo que sin animar.
- Botón «tema» en la cabecera: auto → claro → oscuro (se recuerda en el navegador).
- Logo y favicons: copiados sin cambios de `Diseño marca MÁS CREATIVOS/02 Logo definitivo`.
- Videos del portafolio: versiones livianas (720p) de `Videos Más Creativos` y de la animación del logo.
- Contacto: WhatsApp y correo de la firma (+506 8763-8970, derlis@mascreativoscom.com), en `js/sitio.js` y en el pie de cada página.
- El formulario no usa servidor: arma el mensaje y lo abre en WhatsApp o en el correo de la persona.
- Las páginas se arman con `node fuente/armar.mjs`: la cabecera y el pie están en ese archivo y el contenido de cada página en `fuente/cuerpos/`. Edite ahí y vuelva a correrlo (no edite los .html de la raíz a mano, se sobrescriben).
- Para verlo en http://localhost:8765: `python -m http.server 8765 --bind 127.0.0.1`.
