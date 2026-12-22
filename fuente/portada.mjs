// Portada (v4.0): la costura se arrastra y muestra el mismo proyecto por sus dos lados.
// Las dos capas (clara y oscura) salen de la misma función: un texto se cambia una sola vez.
const cinta = `<div class="cinta">
    <ul class="cinta-pista"><li class="logo-cli logo-mas-que-pollo"><span role="img" aria-label="Más que Pollo" style="--img:url(../img/clientes/mas-que-pollo.png);aspect-ratio:444/200"></span></li><li class="logo-cli logo-sebana"><span role="img" aria-label="SEBANA" style="--img:url(../img/clientes/sebana.png);aspect-ratio:1444/200"></span></li><li class="logo-cli logo-dorking"><span role="img" aria-label="Dorking Soluciones" style="--img:url(../img/clientes/dorking.png);aspect-ratio:709/200"></span></li><li class="logo-cli logo-alai"><span role="img" aria-label="Alai Boutique" style="--img:url(../img/clientes/alai.png);aspect-ratio:318/200"></span></li><li class="logo-cli logo-mariam"><span role="img" aria-label="Mariam Enfermera" style="--img:url(../img/clientes/mariam-enfermera.png);aspect-ratio:472/200"></span></li><li class="logo-cli logo-licitamas"><span role="img" aria-label="LicitaMás" style="--img:url(../img/clientes/licitamas.svg);aspect-ratio:1177/250"></span></li><li class="logo-cli logo-mas-que-pollo" aria-hidden="true"><span role="img" aria-label="Más que Pollo" style="--img:url(../img/clientes/mas-que-pollo.png);aspect-ratio:444/200"></span></li><li class="logo-cli logo-sebana" aria-hidden="true"><span role="img" aria-label="SEBANA" style="--img:url(../img/clientes/sebana.png);aspect-ratio:1444/200"></span></li><li class="logo-cli logo-dorking" aria-hidden="true"><span role="img" aria-label="Dorking Soluciones" style="--img:url(../img/clientes/dorking.png);aspect-ratio:709/200"></span></li><li class="logo-cli logo-alai" aria-hidden="true"><span role="img" aria-label="Alai Boutique" style="--img:url(../img/clientes/alai.png);aspect-ratio:318/200"></span></li><li class="logo-cli logo-mariam" aria-hidden="true"><span role="img" aria-label="Mariam Enfermera" style="--img:url(../img/clientes/mariam-enfermera.png);aspect-ratio:472/200"></span></li><li class="logo-cli logo-licitamas" aria-hidden="true"><span role="img" aria-label="LicitaMás" style="--img:url(../img/clientes/licitamas.svg);aspect-ratio:1177/250"></span></li><li class="logo-cli logo-mas-que-pollo" aria-hidden="true"><span role="img" aria-label="Más que Pollo" style="--img:url(../img/clientes/mas-que-pollo.png);aspect-ratio:444/200"></span></li><li class="logo-cli logo-sebana" aria-hidden="true"><span role="img" aria-label="SEBANA" style="--img:url(../img/clientes/sebana.png);aspect-ratio:1444/200"></span></li><li class="logo-cli logo-dorking" aria-hidden="true"><span role="img" aria-label="Dorking Soluciones" style="--img:url(../img/clientes/dorking.png);aspect-ratio:709/200"></span></li><li class="logo-cli logo-alai" aria-hidden="true"><span role="img" aria-label="Alai Boutique" style="--img:url(../img/clientes/alai.png);aspect-ratio:318/200"></span></li><li class="logo-cli logo-mariam" aria-hidden="true"><span role="img" aria-label="Mariam Enfermera" style="--img:url(../img/clientes/mariam-enfermera.png);aspect-ratio:472/200"></span></li><li class="logo-cli logo-licitamas" aria-hidden="true"><span role="img" aria-label="LicitaMás" style="--img:url(../img/clientes/licitamas.svg);aspect-ratio:1177/250"></span></li><li class="logo-cli logo-mas-que-pollo" aria-hidden="true"><span role="img" aria-label="Más que Pollo" style="--img:url(../img/clientes/mas-que-pollo.png);aspect-ratio:444/200"></span></li><li class="logo-cli logo-sebana" aria-hidden="true"><span role="img" aria-label="SEBANA" style="--img:url(../img/clientes/sebana.png);aspect-ratio:1444/200"></span></li><li class="logo-cli logo-dorking" aria-hidden="true"><span role="img" aria-label="Dorking Soluciones" style="--img:url(../img/clientes/dorking.png);aspect-ratio:709/200"></span></li><li class="logo-cli logo-alai" aria-hidden="true"><span role="img" aria-label="Alai Boutique" style="--img:url(../img/clientes/alai.png);aspect-ratio:318/200"></span></li><li class="logo-cli logo-mariam" aria-hidden="true"><span role="img" aria-label="Mariam Enfermera" style="--img:url(../img/clientes/mariam-enfermera.png);aspect-ratio:472/200"></span></li><li class="logo-cli logo-licitamas" aria-hidden="true"><span role="img" aria-label="LicitaMás" style="--img:url(../img/clientes/licitamas.svg);aspect-ratio:1177/250"></span></li></ul>
  </div>`;
const reel = `<section class="reel" aria-label="Trabajos en video">
  <div class="reel-marco">
    <video class="reel-video" muted loop playsinline preload="none" poster="img/poster-reel.jpg" width="1280" height="720" aria-label="Video de 23 segundos con trabajos de +creativos: Vigilante SICOP, Reservas SEBANA, Muebles en melamina, Más que Pollo, Alai Boutique y Mariam Enfermera">
      <source src="video/reel-portada-movil.mp4" type="video/mp4" media="(max-width: 820px)">
      <source src="video/reel-portada.mp4" type="video/mp4">
    </video>
    <span class="reel-etiqueta" aria-hidden="true">trabajos reales</span>
    <button class="reel-btn" type="button" aria-pressed="false" hidden><span>pausa</span></button>
  </div>
</section>`;

const P = [
  { id: "mqp", nombre: "Más que Pollo", pub: "El sitio de pedidos, con la marca que también diseñamos.", sw: "El panel de ventas, cajas, inventario y cierre diario.", altPub: "Sitio de pedidos de Más que Pollo", altSw: "Ingreso al panel administrativo de Más que Pollo", caso: "caso-mas-que-pollo.html" },
  { id: "licitamas", nombre: "LicitaMás", pub: "La marca y el sitio donde se explica y se vende.", sw: "La oferta económica que el sistema calcula.", altPub: "Portada del sitio de LicitaMás", altSw: "Ejemplo de oferta económica calculada por LicitaMás", caso: "caso-licitamas.html" },
  { id: "sebana", nombre: "SEBANA", pub: "El sitio del Centro de Recreo, con la imagen de SEBANA.", sw: "Las reservas y el pago en línea, con tarifa por tipo de visitante.", altPub: "Portada del sitio del Centro de Recreo SEBANA", altSw: "Reserva de ranchos con su capacidad, tarifas y botón para reservar", caso: "caso-sebana-reservas.html" },
];
const capa = (osc) => `<div class="pt-capa ${osc ? "pt-osc" : "pt-cla"}"${osc ? ' aria-hidden="true" inert' : ""}>
    <div class="pt-texto">
      <${osc ? "p" : 'h1 id="pt-titular" aria-label="Publicidad + software, en paralelo."'} class="pt-titular"><span class="a">Publicidad</span> <span class="m">+</span> <span class="b">software,</span> <span class="c">en paralelo.</span></${osc ? "p" : "h1"}>
      <div class="pt-fila">
        <p class="pt-entrada">Una agencia en Costa Rica que diseña la idea y programa el resto: la campaña, el video y el sistema que los hace funcionar.</p>
        <div class="botones"><a class="btn btn-lima" href="contacto.html">Cuéntenos su proyecto <span class="flecha">&gt;</span></a><a class="btn btn-linea" href="portafolio.html">Ver trabajos</a></div>
      </div>
    </div>
    <div class="pt-escena">${P.map((p, i) => `<img class="pt-toma${i ? "" : " activa"}" data-p="${p.id}" src="img/portada/${p.id}-${osc ? "sw" : "pub"}.webp" alt="${osc ? "" : p.altPub + ". Del otro lado: " + p.altSw[0].toLowerCase() + p.altSw.slice(1)}" width="1600" height="900"${i ? ' loading="lazy"' : ' fetchpriority="high"'}>`).join("")}</div>
    <div class="pt-pie">
      <p class="pt-nota izq">${P.map((p, i) => `<span data-p="${p.id}"${i ? " hidden" : ""}>${p.pub}</span>`).join("")}</p>
      <p class="pt-nota der">${P.map((p, i) => `<span data-p="${p.id}"${i ? " hidden" : ""}>${p.sw}</span>`).join("")}</p>
      <div class="pt-tabs"${osc ? "" : ' role="group" aria-label="Elegir proyecto"'}>${P.map((p, i) => `<button type="button" data-p="${p.id}" aria-pressed="${!i}">${p.nombre}</button>`).join("")}</div>
    </div>
  </div>`;

const pares = [
  ["Identidad de marca", "Logo, paleta, tono de voz y libro de marca.", "Sitios y tiendas", "Rápidos, en su dominio y listos para el celular."],
  ["Campañas", "A quién le hablamos y con qué mensaje, con metas que se miden.", "Aplicaciones web", "Sistemas a la medida, con usuarios, permisos y su marca."],
  ["Contenido para redes", "Publicaciones, reels y estados con una sola línea gráfica.", "Automatizaciones", "Avisos, reportes y tareas repetitivas que se hacen solas."],
  ["Video animado", "Con personaje, voz y subtítulos.", "Agentes con IA", "Leen documentos, responden y le preparan el trabajo."],
];
const placas = [
  ["hazel", "caso-sebana-reservas.html", "Hazel, de SEBANA", "El asistente que responde por WhatsApp qué ranchos están libres. Ejemplo ilustrativo.", "Conversación de ejemplo con el asistente Hazel: antes enviaba a revisar el sistema; ahora responde qué ranchos están libres", 900, 872],
  ["alai", "caso-alai.html", "Alai Boutique", "Una tienda propia, con catálogo, favoritos y carrito.", "Tienda en línea de Alai Boutique", 1600, 794],
  ["mariam", "caso-mariam.html", "Mariam Enfermera", "Servicios de enfermería a domicilio, con citas en línea.", "Sitio de Mariam Enfermera", 1600, 900],
  ["vigilante", "caso-vigilante.html", "Vigilante SICOP", "Encuentra las licitaciones que le sirven a cada empresa.", "Escena del video del Vigilante SICOP", 1280, 720],
];
const pasos = [["Escuchamos", "Qué vende, a quién y qué le quita tiempo hoy."], ["Diseñamos", "Mensaje, imagen y herramienta en una sola propuesta."], ["Programamos", "Con avances que usted puede probar."], ["Lanzamos", "Salimos al aire, vemos los números y ajustamos."]];

export const portada = `<section class="pt-portada" aria-labelledby="pt-titular">
  ${capa(false)}
  ${capa(true)}
  <div class="pt-arrastre"><span class="pt-linea"></span><button class="pt-tirador" type="button" role="slider" aria-label="Mover la costura entre publicidad y software" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"><svg viewBox="0 0 72 72" aria-hidden="true"><path d="M16 29l-7 7 7 7M56 29l7 7-7 7" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M36 25v22M25 36h22" stroke="currentColor" stroke-width="7" stroke-linecap="round"/></svg></button></div>
</section>

<section class="clientes" aria-label="Clientes">${cinta}</section>

<section class="pares" aria-labelledby="pt-t-pares">
  <h2 class="pares-tit" id="pt-t-pares"><span>Lo que conecta con las personas</span> <span>y lo que hace que funcione.</span></h2>
  <ul>${pares.map(([a, b, c, d]) => `<li><div class="l"><h3>${a}</h3><p>${b}</p></div><i aria-hidden="true">+</i><div class="r"><h3>${c}</h3><p>${d}</p></div></li>`).join("")}</ul>
  <div class="pares-pie"><a class="enlace" href="servicios.html">Todos los servicios <span class="flecha" aria-hidden="true">&gt;</span></a><a class="enlace" href="software.html">Proceso, plazos y soporte <span class="flecha" aria-hidden="true">&gt;</span></a></div>
</section>

<section class="obra" aria-labelledby="pt-t-obra">
  <div class="obra-cab"><h2 id="pt-t-obra">Cada cliente, con su propio color.</h2><a class="btn btn-linea" href="portafolio.html">Ver los 8 proyectos <span class="flecha">&gt;</span></a></div>
  <div class="placas">${placas.map(([id, h, n, t, alt, w, hh]) => `<a class="placa c-${id}" href="${h}"><div><h3>${n} <span aria-hidden="true">&gt;</span></h3><p>${t}</p></div><img src="${id === "vigilante" ? "img/caso-vigilante.webp" : `img/portada/${id}.webp`}" alt="${alt}" loading="lazy" width="${w}" height="${hh}"></a>`).join("")}</div>
</section>

${reel}

<section class="pasos" aria-labelledby="pt-t-pasos">
  <h2 id="pt-t-pasos">De la primera conversación al lanzamiento.</h2>
  <ol>${pasos.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join("")}</ol>
</section>

<section class="cierre">
  <div class="cierre-txt">
    <h2>¿Qué idea quiere poner a funcionar?</h2>
    <div class="botones"><a class="btn btn-lima" href="https://wa.me/50687638970" target="_blank" rel="noopener">Escribir por WhatsApp <span class="flecha">&gt;</span></a><a class="btn btn-linea" href="contacto.html">Otras formas de contacto</a></div>
  </div>
  <div class="simbolo3d" aria-hidden="true"><img src="img/creativos-simbolo-color.svg" alt="" width="200" height="200"></div>
</section>`;
