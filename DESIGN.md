# DESIGN.md · sitio web de +creativos

Fuente única de verdad del diseño. Si el CSS se aparta de este archivo, manda este archivo.
Base: libro de marca v1 (2026), en `Diseño marca MÁS CREATIVOS/03 Libro de marca`.

## 1. Descubrimiento

- **Qué es:** sitio de marca y portafolio de una agencia (5 páginas estáticas: inicio, servicios, portafolio, nosotros, contacto).
- **Para quién:** pymes e instituciones de Costa Rica que necesitan publicidad, software o las dos cosas.
- **Acción principal:** escribir por WhatsApp (o por el formulario, que abre WhatsApp o correo).
- **Posicionamiento:** técnico + creativo, cercano, costarricense. Ni corporativo frío ni «startup» genérica.
- **Adjetivos (del libro de marca):** cercana · ingeniosa · confiable · técnica sin ser fría.
- **Esencia en 3 palabras:** idea, código, paralelo.

## 2. Dirección estética

**«Dos carriles».** La marca dice «publicidad + software, en paralelo» y «el trabajo es 50/50». El sitio lo dibuja literalmente: la pantalla se parte en dos carriles, el de **publicidad** (claro, hueso) y el de **software** (oscuro, tinta), separados por una **costura** vertical. Lo editorial vive en la tipografía grande y en las filas con regla, no en tarjetas iguales.

Candidatos considerados: (a) editorial claro con tarjetas, el diseño anterior (demasiado parecido a cualquier plantilla); (b) «terminal» todo oscuro (pierde la mitad publicitaria); (c) **dos carriles** (sale del propio concepto de la marca). Se eligió (c).

### Firma (signature move)

**La costura se mueve (v4.0).** La portada son dos capas completas, clara (publicidad) y oscura (software), recortadas por la misma línea. El + lima es el tirador: al arrastrarlo (mouse, dedo o flechas del teclado) se ve el mismo proyecto real por sus dos lados. En las demás páginas la costura une **pares**: cada servicio de publicidad con uno de software, y cada problema con su solución.

**Cada cliente, con su propio color.** Placas del inicio y de Software, proyectos del Portafolio y cabeceras de caso usan el color del cliente (clases `.c-…` en `estilos.css`). Un proyecto nuevo necesita su clase y su entrada en `COLOR` (`fuente/armar.mjs`).

## 3. Tipografía

- **Space Grotesk** (títulos y texto) y **JetBrains Mono** (etiquetas, datos, código). Son las letras **obligatorias del libro de marca**. La pauta anti-IA desaconseja Space Grotesk «por reflejo»; aquí no es reflejo, es la marca, y el carácter lo dan el contraste con la mono, la escala y la composición.
- Escala modular **1,333 (cuarta justa)**, base 18 px: 18 · 24 · 32 · 42 · 57 · 76; portada hasta 128 px con `clamp()`.
- Titulares grandes (v4.0): hasta 136 px, interletrado −0,04 a −0,05 em e interlineado 0,92 a 0,98. Títulos pequeños, −0,02 em.
- JetBrains Mono queda para el +, el > y datos sueltos. **Sin rótulos «> texto»** encima de los títulos.
- Texto corrido: 18 px, interlineado 1,6, medida máxima 62 ch.

## 4. Color (OKLCH)

Paleta oficial convertida a OKLCH. 60-30-10: hueso/tinta como dominantes (los dos carriles), azul código como acento de interacción, **lima como chispa** (el +, botón principal); como superficie, solo en la placa del Vigilante, la de LicitaMás y el último paso del proceso.

| Rol | Claro | Oscuro |
|---|---|---|
| `--bg` (carril publicidad) | hueso `oklch(97.3% .006 264)` | `oklch(21% .03 264)` |
| `--surface` | blanco `oklch(100% 0 0)` | `oklch(25% .035 264)` |
| `--fg` | tinta `oklch(23% .074 264)` | `oklch(94% .01 264)` |
| `--muted` | `oklch(48% .045 262)` | `oklch(74% .03 262)` |
| `--border` | `oklch(89% .012 264)` | `oklch(33% .03 264)` |
| `--carril-sw` (software) | tinta `oklch(23% .074 264)` | `oklch(15.5% .045 265)` |
| `--accent` (azul código) | `oklch(52% .2 260)` como texto · `oklch(64.8% .189 258.5)` en superficies | `oklch(72% .14 258)` |
| `--lima` | `oklch(84.8% .196 122)` (siempre con texto tinta encima) | `oklch(84% .17 122)` |
| `--mas-claro` (+ sobre claro) | `oklch(58% .15 124)` | — |
| `--error` | `oklch(52% .19 28)` | `oklch(72% .15 28)` |
| `--ok` | `oklch(55% .14 150)` | `oklch(78% .13 150)` |

- El azul de marca (#3D8BFF) no llega a 4,5:1 sobre hueso, así que para **texto** en claro se usa un hermano más oscuro (L 52 %).
- Nunca gris sobre tinta: sobre tinta, el texto secundario es tinta muy clara del mismo tono (`--sw-muted`).

## 5. Tokens

- Espaciado: base 8 px. Escala `--e-1..--e-9` = 4, 8, 12, 16, 24, 32, 48, 72, 120 px. Apretado dentro de un grupo, generoso entre secciones (`--sec` = clamp 80–150 px).
- Radios: **dos valores**: `--r-grande` 28 px (paneles grandes: video, código, bloques; el libro pide 24–32 px) y `--r-chico` 10 px (campos, etiquetas). Botones y etiquetas en píldora.
- Sombra: **una sola** forma, elevación suave solo en el panel de código y en el botón flotante. Nada de borde fino + sombra en el mismo elemento.
- Movimiento: `--dur-1` 140 ms, `--dur-2` 220 ms, `--dur-3` 480 ms; `--ease-out: cubic-bezier(.23,1,.32,1)`.

## 6. Capa de oficio

- **Maquetación:** carriles 50/50 a sangre en portada y servicios; placas de proyectos en 7/5 y 5/7; listas editoriales con regla en vez de rejillas de tarjetas; pasos del proceso como cuatro chevrones grandes que encajan.
- **Componentes:** botón principal lima (uno por vista), secundario con borde, terciario como enlace. Estados: hover, active (escala .97), focus visible (anillo azul de 3 px), deshabilitado. Formulario con etiquetas visibles y error en línea que conserva lo escrito.
- **Movimiento (GSAP + ScrollTrigger):** solo donde comunica algo: (1) la costura de la portada se mueve una vez al cargar, para mostrar que se arrastra; (2) el + gira sobre la costura al recorrer los carriles; (3) los videos del portafolio se descubren con una máscara de abajo hacia arriba; (4) el + de cada par gira 90° al llegar. Solo `transform`, `opacity` y `clip-path`. Con `prefers-reduced-motion: reduce` no hay movimiento. Si GSAP no carga, todo se ve igual, sin animar (el contenido nunca queda oculto).
- **Íconos:** pocos y propios (chat, teléfono, correo) en una rejilla de 24 px, rellenos, con las esquinas de la marca. El + y el > hacen de viñetas.
- **Imágenes:** solo material real de la agencia: fotogramas y videos de sus trabajos y la animación del logo. Sin fotos de stock.
- **Modo oscuro:** diseñado, no invertido. Fondo casi negro con tinte tinta, elevación por claridad, acentos aclarados y menos saturados. Sigue al sistema y tiene un botón «tema» (auto → claro → oscuro) que se recuerda.
- **Accesibilidad:** WCAG 2.2 AA; foco visible; objetivos ≥ 44 px; «saltar al contenido»; el color nunca es la única señal; textos alternativos en las imágenes.

## 7. Auditoría anti-IA

Ver el final del archivo («Registro»).

## Registro

- **v2.8 · 10 dic 2026:** (1) **símbolo +> en 3D** (Three.js 0.170 por CDN, `js/simbolo3d.js`, solo en inicio) sobre la costura de la portada: las formas salen de las medidas exactas del logo, extruidas con bisel y laca; repite el latido del logo (el + gira 90° y late, el > avanza), se inclina hacia el cursor y sus dos piezas se separan al bajar. Sin WebGL o con «reducir movimiento» queda el símbolo fijo. Se pausa fuera de pantalla. (2) **Mockups 3D** (CSS 3D, sin librerías) de laptop + celular con capturas reales que se recorren solas mientras están a la vista; se inclinan hacia el cursor y giran con el scroll. En el portafolio y en los casos de SEBANA, Más que Pollo, Alai, Mariam y LicitaMás. (3) **LicitaMás** entra al portafolio y tiene su caso (`caso-licitamas.html`), con textos tomados de licitamascr.com.
- **v2.9 · 14 dic 2026 (revisión UI/UX):** símbolo 3D más chico y el código apartado (ya no se tocan); en el celular se oculta el bloque de código y el video sube de 1225 a 901 px; fondo del reel sin la raya suelta; espacio en el pie para el botón de WhatsApp; enlaces de contacto y del pie con área de toque de 44 px; casos de la portada en 16:9 sin recortar las medidas; **4 casos destacados** (Vigilante, LicitaMás y SEBANA con mockup, Muebles) y enlace a los 8 proyectos; **filtros por categoría** en el portafolio (Software, Sitios web, Video, Marca; sin JS se ven todos); el + de la costura gira de a 90° (nunca queda como «×»); «Paso a paso» entra completo en menos de un segundo; video liviano para celular (783 KB, `reel-portada-movil.mp4`); imágenes en WebP (armar.mjs usa la .webp si existe; las JPG/PNG quedan para og:image); el titular se lee una sola vez en lectores de pantalla.
- **v3.0 · 21 dic 2026 (vender software):** página **«Software a la medida»** (`software.html`, en el menú): titular de venta, franja de confianza (7 sistemas en producción, 1 mes de ajustes sin costo, código y datos del cliente, 2–10 semanas), problemas → cómo los resolvimos con enlace a cada caso, tipos de proyecto con plazo (sitio 2–3 sem, app 6–10, automatización 1–3), proceso en 4 etapas, soporte (1 mes + plan mensual opcional), tecnologías, 4 sistemas con mockup y preguntas frecuentes. Casos con «el problema → lo que construimos → el resultado» (campo opcional `resultado` en casos.mjs) y botón «Cotizar un sistema así». Formulario con presupuesto aproximado (4 rangos) y plazo; `contacto.html?tema=software` marca «Aplicación o sistema». Solo datos confirmados por Derlis.
- **v2.7 · 10 dic 2026:** pantalla de bienvenida con el logo animado (+ gira y late, > avanza) sobre tinta honda y el lema «publicidad + software»; dura 2,1 s y se desvanece en 0,5 s. Sale una vez por visita (sessionStorage) y nunca con «reducir movimiento»; la entrada de la portada y el código que se escribe esperan a que se vaya. CSS y JS llevan `?v=<hash>` para que el navegador no use una copia vieja.
- **v2.6 · 10 dic 2026:** tras comparar con Clay, KOTA, Noomo y BASIC/DEPT: (1) **reel de portada** de 23 s, sin sonido, hecho con material real (Vigilante, Muebles, capturas de SEBANA, Más que Pollo, Alai y Mariam, y el logo), que cruza la costura de la portada; se reproduce solo si no hay «reducir movimiento», se pausa fuera de pantalla y tiene botón de pausa (WCAG 2.2.2). Solo MP4 H.264 (un WebM VP9 dio error de decodificación y el navegador no pasaba al MP4). (2) **La cinta de clientes sube** justo debajo del reel, sin cifras (la persona pidió solo los logos). (3) **Una página por caso** (`caso-<slug>.html`, generadas desde `fuente/casos.mjs`): ficha, medio grande, «el punto de partida» y «lo que se dijo» en el carril claro y «lo que se programó» en el oscuro con la costura +, «Cómo funciona hoy», galería y «siguiente caso». Solo hechos de cada proyecto: sin métricas inventadas.
- **v2.5 · 9 dic 2026:** el logo animado del sitio usa la misma animación del ícono de la firma de correo (ciclo de 3 s: el + gira 90° y late; el > avanza y vuelve). Con movimiento reducido se ve el logo fijo.
- **v2.4 · 9 dic 2026:** portafolio: Más que Pollo (pedidos + panel), Alai Boutique y Mariam Enfermera, con capturas reales de cada sitio. Cliente nuevo en la cinta: LicitaMás.
- **v2.3 · 9 dic 2026:** portafolio: «Reservas del Centro de Recreo SEBANA» (captura del sitio y arte de Hazel encimado, recurso editorial). Clientes: se suma Mariam Enfermera a la cinta.
- **v2.2 · 9 dic 2026:** a pedido de la persona, los clientes pasan como cinta de logos de derecha a izquierda, sin detalle (logos en un solo color con máscara, siguen el tema; pausa al pasar el cursor o enfocar; con «reducir movimiento» quedan quietos). La pauta desaconseja cintas que se desplazan solas: se hizo porque lo pidió la persona. Logo de +creativos animado en cabecera y pie, con la misma coreografía que LicitaMás (`img/creativos-logo-animado*.svg`, SMIL); con «reducir movimiento» se muestra el fijo.
- **v2.1 · 9 dic 2026:** sección «Clientes» en inicio (Más que Pollo, SEBANA, Dorking Soluciones, Alai Boutique) como lista tipográfica con regla, cada cliente con su carril (publicidad, software o los dos), sin muro de logos.
- **v2 · 9 dic 2026:** rediseño con la pauta deslop. Firma «la costura +», tokens OKLCH, modo oscuro, GSAP con medida. Se quitaron: rejillas de tarjetas iguales, el zoom de las imágenes al pasar el cursor, la aparición idéntica en todas las secciones, el cursor parpadeante en títulos que no se escriben, los números de sección que no eran secuencia y el patrón de + con brillo radial.
  - Puntaje: 9/10.
  - Pendiente consciente: Space Grotesk como única letra de texto (lo manda la marca).
- **v1 · 9 dic 2026:** primera versión.
- **v4.0 (22 dic 2026).** Estilo «la costura viva» en todo el sitio. Portada nueva (`fuente/portada.mjs`, `js/portada.js`) con Más que Pollo, LicitaMás y SEBANA; pares en Servicios y Software (en el celular cada problema queda junto a su solución); Nosotros con 50 + 50; Contacto partido por la costura; Portafolio y casos con el color de cada cliente. Se retiraron el bloque de código que se escribe solo, los rótulos «> …» y el patrón de +. Captura nueva de Mariam Enfermera (la anterior mostraba la pantalla de carga).
- **v4.1 (30 dic 2026).** Botones y enlaces al pasar el mouse, tocar o enfocar con teclado (CSS §21 y `js/sitio.js`), de 0,14 a 0,28 s. **Principal** (`.btn-lima` y «Hablemos»): sigue al cursor hasta 6 px, solo con mouse; la flecha avanza 6 px. **Secundario** (`.btn-linea`): relleno circular que nace donde entra el cursor y se recoge por donde sale. **Menú, pie y enlaces de texto:** subrayado de izquierda a derecha; el menú deja la píldora solo para la página actual y los `.enlace` conservan una línea de 1 px en reposo. **Botón sobre video:** vidrio con velo de 70 % o más. En la portada, los estados se copian al botón gemelo de la capa oscura (`.es-encima`, `.es-foco`, `.es-pulsado`). Con «reducir movimiento» solo cambia el color, sin desplazamientos.
- **v4.2 (31 dic 2026).** «Escríbanos» flotante: a los 3 s late con un aro lima y mueve el ícono, cuatro veces en unos 30 s, y luego queda quieto para no estorbar la lectura. Al pasar el mouse, tocar o enfocar: se eleva 4 px, se rellena de lima desde el cursor y el ícono saluda. Sin movimiento con «reducir movimiento».
