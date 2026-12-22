// +creativos · el símbolo +> en 3D sobre la costura de la portada (Three.js). Ver DESIGN.md v2.8.
// Mismas medidas que el logo (viewBox 1172×286). Repite el latido del logo animado: el + gira 90° y late,
// el > avanza y vuelve (ciclo de 3 s); se inclina hacia el cursor y se separa en sus dos piezas al bajar.
// Sin WebGL o con «reducir movimiento» queda el símbolo fijo (la imagen que ya está en la página).
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const caja = document.querySelector(".simbolo3d");
const reducir = matchMedia("(prefers-reduced-motion: reduce)").matches;

function prueba() {
  try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch (e) { return false; }
}

if (caja && prueba()) iniciar();

function iniciar() {
  const ESC = 1 / 100; // unidades del logo → unidades 3D
  const CX = 153.7, CY = 149.35; // centro del símbolo en el logo

  // Punto del logo (y hacia abajo) → punto de la forma (y hacia arriba), centrado
  const P = (x, y) => new THREE.Vector2((x - CX) * ESC, (CY - y) * ESC);

  // + : unión de los dos rectángulos del logo, con las 8 esquinas de afuera redondeadas (rx 8.75)
  function formaMas() {
    const [hx0, hx1, hy0, hy1] = [53.12, 158.1, 127.48, 171.22];
    const [vx0, vx1, vy0, vy1] = [83.74, 127.48, 96.86, 201.84];
    const pts = [
      [vx0, vy0, 1], [vx1, vy0, 1], [vx1, hy0, 0], [hx1, hy0, 1], [hx1, hy1, 1], [vx1, hy1, 0],
      [vx1, vy1, 1], [vx0, vy1, 1], [vx0, hy1, 0], [hx0, hy1, 1], [hx0, hy0, 1], [vx0, hy0, 0],
    ];
    return redondeada(pts, 8.75);
  }

  function redondeada(pts, r) {
    const s = new THREE.Shape();
    const n = pts.length;
    for (let i = 0; i < n; i++) {
      const [x, y, red] = pts[i];
      const [px, py] = pts[(i - 1 + n) % n];
      const [nx, ny] = pts[(i + 1) % n];
      if (!red) { i === 0 ? s.moveTo(...P(x, y).toArray()) : s.lineTo(...P(x, y).toArray()); continue; }
      const d1 = Math.hypot(px - x, py - y), d2 = Math.hypot(nx - x, ny - y);
      const a = P(x + ((px - x) / d1) * r, y + ((py - y) / d1) * r);
      const b = P(x + ((nx - x) / d2) * r, y + ((ny - y) / d2) * r);
      const v = P(x, y);
      i === 0 ? s.moveTo(a.x, a.y) : s.lineTo(a.x, a.y);
      s.quadraticCurveTo(v.x, v.y, b.x, b.y);
    }
    s.closePath();
    return s;
  }

  // > : el trazo del logo (ancho 34.99, puntas y unión redondas) convertido en contorno
  function formaFlecha() {
    const A = [166.85, 88.11], B = [236.83, 149.35], C = [166.85, 210.59], r = 34.99 / 2;
    const u1 = norm([B[0] - A[0], B[1] - A[1]]), u2 = norm([C[0] - B[0], C[1] - B[1]]);
    const n1 = [-u1[1], u1[0]].map((v) => -v), n2 = [-u2[1], u2[0]].map((v) => -v); // lado de afuera
    const pts = [];
    const mas = (p, v, k) => [p[0] + v[0] * k, p[1] + v[1] * k];
    const arco = (c, a0, a1) => { for (let i = 0; i <= 16; i++) { const a = a0 + ((a1 - a0) * i) / 16; pts.push([c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r]); } };
    const ang = (v) => Math.atan2(v[1], v[0]);
    pts.push(mas(A, n1, r), mas(B, n1, r));
    arco(B, ang(n1), ang(n2)); // unión de afuera
    pts.push(mas(C, n2, r));
    arco(C, ang(n2), ang(n2) + Math.PI); // punta de abajo
    // esquina de adentro: cruce de los dos bordes interiores (por simetría, a la altura de B)
    const iA = mas(A, n1, -r);
    const t = (B[1] - iA[1]) / u1[1];
    pts.push([iA[0] + u1[0] * t, B[1]]);
    arco(A, ang(n1) + Math.PI, ang(n1) + 2 * Math.PI); // punta de arriba
    const s = new THREE.Shape(pts.map(([x, y]) => P(x, y)));
    return s;
  }
  function norm(v) { const l = Math.hypot(v[0], v[1]); return [v[0] / l, v[1] / l]; }

  const ext = { depth: 0.34, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.06, bevelSegments: 6, curveSegments: 24 };
  const gMas = new THREE.ExtrudeGeometry(formaMas(), ext);
  const gFle = new THREE.ExtrudeGeometry(formaFlecha(), ext);
  // centrar en profundidad y llevar el pivote del + a su centro (105.61, 149.35)
  const cMas = P(105.61, 149.35);
  gMas.translate(-cMas.x, -cMas.y, -ext.depth / 2);
  gFle.translate(0, 0, -ext.depth / 2);

  const mat = (hex) => new THREE.MeshPhysicalMaterial({ color: hex, roughness: 0.28, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.18 });
  const mas = new THREE.Mesh(gMas, mat(0xb8e02a));
  const flecha = new THREE.Mesh(gFle, mat(0x3d8bff));
  const piezaMas = new THREE.Group(); piezaMas.add(mas); piezaMas.position.set(cMas.x, cMas.y, 0);
  const piezaFle = new THREE.Group(); piezaFle.add(flecha);
  const simbolo = new THREE.Group(); simbolo.add(piezaMas, piezaFle);

  const escena = new THREE.Scene();
  escena.add(simbolo);
  const camara = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  camara.position.set(0, 0, 5.8);

  const render = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  render.setPixelRatio(Math.min(devicePixelRatio, 2));
  render.toneMapping = THREE.NeutralToneMapping;
  render.toneMappingExposure = 0.95;
  render.outputColorSpace = THREE.SRGBColorSpace;
  const pmrem = new THREE.PMREMGenerator(render);
  escena.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const luz = new THREE.DirectionalLight(0xffffff, 1.2); luz.position.set(2, 3, 4); escena.add(luz);

  caja.appendChild(render.domElement);
  caja.classList.add("listo");

  const medir = () => {
    const w = caja.clientWidth, h = caja.clientHeight;
    if (!w || !h) return;
    render.setSize(w, h, false);
    camara.aspect = w / h; camara.updateProjectionMatrix();
  };
  medir();
  new ResizeObserver(medir).observe(caja);

  // cursor y scroll
  let cx = 0, cy = 0, tx = 0, ty = 0;
  if (!reducir && matchMedia("(hover: hover)").matches) {
    addEventListener("pointermove", (e) => { tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5; }, { passive: true });
  }
  const portada = null; // el símbolo vive en el cierre: ya no se separa al bajar
  const avance = () => { if (!portada) return 0; const r = portada.getBoundingClientRect(); return Math.min(1, Math.max(0, -r.top / (r.height * 0.8))); };

  const suave = (t) => t * t * (3 - 2 * t);
  const tramo = (t, a, b) => suave(Math.min(1, Math.max(0, (t - a) / (b - a))));
  const reloj = new THREE.Clock();
  let visible = true, girosHechos = 0;

  function cuadro() {
    const t = reloj.getElapsedTime();
    const p = reducir ? 0 : avance();
    cx += (tx - cx) * 0.06; cy += (ty - cy) * 0.06;

    if (reducir) {
      simbolo.rotation.set(-0.12, -0.32, 0);
    } else {
      // latido del logo: ciclo de 3 s (empieza después de la pantalla de bienvenida)
      const c = (t % 3);
      const ciclo = Math.floor(t / 3);
      const giro = tramo(c, 0.55, 1.0);
      piezaMas.rotation.z = -(ciclo + giro) * (Math.PI / 2);
      const late = c > 1.0 && c < 1.2 ? 1 + Math.sin(((c - 1.0) / 0.2) * Math.PI) * 0.1 : 1;
      piezaMas.scale.setScalar(late);
      const av = c > 1.2 && c < 1.7 ? Math.sin(((c - 1.2) / 0.5) * Math.PI) * 0.12 : 0;
      // al bajar, las dos piezas se separan
      piezaFle.position.set(av + p * 0.3, p * -0.15, p * 0.4);
      piezaMas.position.set(cMas.x - p * 0.3, cMas.y + p * 0.25, p * 0.6);
      simbolo.rotation.y = -0.38 + Math.sin(t * 0.5) * 0.18 + cx * 0.7 + p * 0.6;
      simbolo.rotation.x = -0.1 + cy * 0.45 - p * 0.3;
    }
    render.render(escena, camara);
    if (visible && !reducir) requestAnimationFrame(cuadro);
  }

  if (reducir) { cuadro(); return; }
  new IntersectionObserver(([e]) => {
    const antes = visible; visible = e.isIntersecting;
    if (visible && !antes) requestAnimationFrame(cuadro);
  }).observe(caja);
  requestAnimationFrame(cuadro);
}
