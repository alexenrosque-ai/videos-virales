// «¿Por qué en todas las fiestas hay una fila eterna para el baño?»
// El pasillo de la fiesta, con una sola cámara:
// - Fotograma 0: la cámara vuela a toda velocidad junto a la fila de mujeres a contraluz, con haces de colores.
// - «eterna»: sube y se ve la fila perdiéndose a lo lejos, hasta la puerta del baño, que brilla.
// - «baño»: se lanza hacia la puerta, que se abre con un golpe de luz blanca (y corta en «Y», ya en blanco).
import * as k from "#kit";
import { v } from "#voz";
import { FILA, PUERTA, NEON, haces, silueta, velo, f , marca } from "../mundo.js";

export const desde = 0;

const { suave: su, tramo: tr, mez, mezV } = k;
const f1 = f(1);
const Tfila = f1.t("fila"), Teterna = f1.t("eterna"), Tbano = f1.t("bano"), Tcorte = v.frase(2).inicio;
export const momentos = { fila: Tfila, eterna: Teterna, abre: Tbano + 0.25, blanco: Tcorte - 0.3 };

// La cámara: arranca lanzada y frena en «fila»; sube en «eterna»; se lanza a la puerta en «baño».
const A = { pos: [0.3, 1.45, -5], mira: [-0.45, 1.25, 6] };
function camara(t) {
  if (t <= Tfila) {
    const u = t / Tfila, z = -5 + 20 * (1 - (1 - u) * (1 - u));
    return { pos: [0.05, 1.5, z], mira: [-1.9, 1.15, z + 7] };
  }
  const B = { pos: [0.05, 1.5, 15], mira: [-1.9, 1.15, 22] };
  const C = { pos: [0.55, 3.3, 17], mira: [-0.5, 0.7, 58] };
  const D = { pos: [0.05, 1.45, PUERTA - 1.2], mira: [0.05, 1.3, PUERTA + 3] };
  const u1 = su(tr(t, Tfila, Teterna + 0.45));
  let P = { pos: mezV(B.pos, C.pos, u1), mira: mezV(B.mira, C.mira, u1) };
  const u2 = k.sale(tr(t, Tbano - 0.1, Tcorte - 0.25));
  return { pos: mezV(P.pos, D.pos, u2), mira: mezV(P.mira, D.mira, Math.min(1, u2 * 1.4)) };
}

const W0 = -2.0, W1 = 1.7, TECHO = 3.1;
function linea(g, cam, a, b, color, ancho) {
  // una línea del mundo, recortada si queda detrás de la cámara
  let A = a, B = b;
  const za = k.pto(k.res(A, cam.p), cam.e.f), zb = k.pto(k.res(B, cam.p), cam.e.f);
  if (za < 0.1 && zb < 0.1) return;
  if (za < 0.1) A = k.mezV(A, B, (0.1 - za) / (zb - za));
  if (zb < 0.1) B = k.mezV(B, A, (0.1 - zb) / (za - zb));
  const p = k.proyecta(cam, A), q = k.proyecta(cam, B);
  if (!p || !q) return;
  g.strokeStyle = color; g.lineWidth = ancho; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); g.stroke();
}

function pasillo(g, cam, t) {
  // el fondo: oscuro, violeta, con el resplandor de la puerta al fondo
  g.fillStyle = "#07030d"; g.fillRect(0, 0, 1080, 1920);
  const pp = k.proyecta(cam, [0, 1.1, PUERTA]);
  if (pp) {
    const r = Math.max(260, (k.F * 3) / pp.z);
    const gr = g.createRadialGradient(pp.x, pp.y, 0, pp.x, pp.y, r * 2.2);
    gr.addColorStop(0, "rgba(120,60,170,0.55)"); gr.addColorStop(1, "rgba(30,10,50,0)");
    g.fillStyle = gr; g.fillRect(0, 0, 1080, 1920);
  }
  // el suelo brillante: bandas que corren hacia la puerta
  g.save(); g.globalCompositeOperation = "lighter"; g.lineCap = "round";
  for (let z = Math.floor(cam.p[2]) - 1; z < PUERTA; z += 1.5) {
    linea(g, cam, [W0, 0, z], [W1, 0, z], "rgba(140,90,220,0.10)", 3);
  }
  // los neones del techo y de las paredes, que dan la velocidad
  for (const [x, y, c] of [[W0, TECHO - 0.3, NEON[0]], [W1, TECHO - 0.3, NEON[2]], ]) {
    linea(g, cam, [x, y, cam.p[2] - 2], [x, y, PUERTA], `rgba(${c},0.35)`, 26);
    linea(g, cam, [x, y, cam.p[2] - 2], [x, y, PUERTA], `rgba(${c},0.9)`, 7);
    linea(g, cam, [x, -y - 0.05, cam.p[2] - 2], [x, -y - 0.05, PUERTA], `rgba(${c},0.12)`, 20); // su reflejo en el suelo
  }
  // los focos del techo, cada 4 m, que pasan rápido
  for (let z = 2; z < PUERTA; z += 4) {
    const p = k.proyecta(cam, [-0.2, TECHO, z]);
    if (!p || p.z < 0.4) continue;
    k.brillo(g, p.x, p.y, Math.min(600, (k.F * 1.2) / p.z), "violeta" in k.COLORES ? "violeta" : "blanca", 0.5);
  }
  g.restore();
}

function puerta(g, cam, t) {
  const abre = su(tr(t, Tbano + 0.05, Tbano + 0.55));
  const P = [[-0.6, 0, PUERTA], [0.6, 0, PUERTA], [0.6, 2.2, PUERTA], [-0.6, 2.2, PUERTA]].map((X) => k.proyecta(cam, X));
  if (P.some((p) => !p)) return;
  // la luz de dentro, que se ve por las rendijas y luego entera
  g.save();
  g.fillStyle = "rgba(255,250,240,1)"; g.beginPath(); P.forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y))); g.closePath(); g.fill();
  // la hoja de la puerta: se abre hacia dentro (se estrecha hacia la izquierda)
  const ancho = 1 - abre;
  if (ancho > 0.01) {
    const Q = [[-0.6, 0.02], [-0.6 + 1.2 * ancho, 0.02], [-0.6 + 1.2 * ancho, 2.18], [-0.6, 2.18]].map(([x, y]) => k.proyecta(cam, [x + 0.02, y, PUERTA - 0.02 - 0.6 * abre * (x + 0.6)]));
    const gr = g.createLinearGradient(Q[0].x, 0, Q[1].x, 0); gr.addColorStop(0, "#2b1838"); gr.addColorStop(1, "#160b20");
    g.fillStyle = gr; g.beginPath(); Q.forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y))); g.closePath(); g.fill();
    // el letrero «BAÑO» en la puerta
    const c = k.proyecta(cam, [-0.6 + 0.6 * ancho, 1.55, PUERTA - 0.03]);
    const s = (k.F * 0.16) / c.z;
    if (s > 6) {
      g.save(); g.font = `800 ${s}px Figtree`; g.textAlign = "center"; g.textBaseline = "middle";
      g.shadowColor = "rgba(255,90,180,1)"; g.shadowBlur = s * 0.6; g.fillStyle = "rgba(255,210,235,1)";
      g.fillText("BAÑO", c.x, c.y); g.restore();
    }
  }
  // el resplandor de la luz que sale
  const c = k.proyecta(cam, [0, 1.1, PUERTA]);
  g.globalCompositeOperation = "lighter";
  const r = (k.F * (1.3 + 2 * abre)) / c.z;
  const gr = g.createRadialGradient(c.x, c.y, 0, c.x, c.y, r * 1.8);
  gr.addColorStop(0, `rgba(255,245,230,${0.35 + 0.5 * abre})`); gr.addColorStop(1, "rgba(255,200,230,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 1080, 1920);
  g.restore();
}

// La fila en su pasillo, con una cámara dada (la usa también el cierre). rosa (0..1): la luz rosa del gloss, que les
// llega desde la pista y les enciende el borde.
export function fila(g, t, pose, rosa = 0) {
  const cam = k.mira(pose.pos, pose.mira);
  pasillo(g, cam, t);
  puerta(g, cam, t);
  // la fila, de lejos a cerca
  const cosas = [];
  for (const m of FILA) {
    const pie = k.proyecta(cam, [m.x, 0, m.z]);
    if (!pie || pie.z < 0.35) continue;
    const cab = k.proyecta(cam, [m.x, m.alto, m.z]);
    const h = pie.y - cab.y;
    if (pie.x < -h * 0.4 || pie.x > 1080 + h * 0.4 || h < 3) continue;
    // la luz que la toca: un haz que recorre la fila
    const luz = Math.max(0, Math.sin(t * 2.2 - m.z * 0.35)) ** 6;
    cosas.push({ z: pie.z, dibuja: () => silueta(g, pie.x, pie.y, h, { ...m, luz: Math.max(luz, rosa), borde: rosa > 0.4 ? "255,130,195" : m.borde, cadera: Math.sin(t * 1.3 + m.fase) * 0.015 }) });
  }
  haces(g, t, 0.55);
  k.deLejosACerca(cosas);
}

export function dibuja(g, t) {
  fila(g, t, camara(t));
  // el blanco del final: la luz del baño llena la pantalla y reposa antes del corte
  const blanco = su(tr(t, Tcorte - 0.55, Tcorte - 0.25));
  if (blanco > 0) { g.fillStyle = `rgba(255,251,244,${blanco})`; g.fillRect(0, 0, 1080, 1920); }
  velo(g, 0.45);
  marca(g);
}
