// «Y mira lo que tienen en el bolso. El mismo labial de siempre: opaco, que con esta luz ni se nota.»
// La fila otra vez, a la altura de los bolsos, con una sola cámara:
// - «Y mira»: la cámara pasa por delante de las caderas de la fila; en «bolso», los bolsos se abren uno a uno.
// - «mismo»: de cada bolso sale el mismo labial genérico, todos iguales.
// - «opaco»: la cámara se acerca a uno: su barra es mate, sin brillo.
// - «ni se nota»: la luz baja y su color se pierde en la oscuridad; reposa antes del corte.
import * as k from "#kit";
import { v } from "#voz";
import { velo, f, NEON, ORO , marca } from "../mundo.js";
import { vista, sinVista, camino2D, golpeLuz } from "#piezas/estudio.js";

export const desde = (vv) => vv.frase(5).inicio;

const { suave: su, tramo: tr, mez, azar } = k;
const f5 = f(5), f6 = f(6);
const T0 = f5.inicio, Tbolso = f5.t("bolso"), Tmismo = f6.t("mismo"), Topaco = f6.t("opaco"), Tni = f6.t("ni"), Tnota = f6.t("nota"), Tfin = v.frase(7).inicio;

// Cinco mujeres de la fila, vistas de la cintura a las rodillas; cada una con su bolso (x en el mundo).
const azB = azar(5150);
const BOLSOS = [
  { x: 0, piel: "#c98f6a", vestido: "200,40,120", cuero: ["#2a2a2e", "#0b0b0e"] },
  { x: 620, piel: "#8a5a3c", vestido: "120,40,200", cuero: ["#6b1d32", "#2c0a14"] },
  { x: 1240, piel: "#e0b08c", vestido: "40,120,200", cuero: ["#d9c1a2", "#8e7458"] },
  { x: 1860, piel: "#b07a55", vestido: "230,150,60", cuero: ["#c25b86", "#5e1d3b"] },
  { x: 2480, piel: "#d7a37f", vestido: "60,160,140", cuero: ["#4b2a6b", "#1d0f2c"] },
].map((b, i) => ({ ...b, abre: Tbolso - 0.25 + i * 0.12, sale: Tmismo - 0.25 + i * 0.07, fase: azB() * 6 }));
export const momentos = { abre: BOLSOS.map((b) => b.abre), sale: BOLSOS.map((b) => b.sale), opaco: Topaco };
const CENTRO = BOLSOS[2];

// La cámara (2D): pasa de izquierda a derecha y frena en el del centro; en «opaco» se acerca a su labial.
const cam = camino2D([
  [T0, [0.75, 300, 820]], [Tbolso + 0.4, [0.68, 1000, 800]], [Tmismo + 0.3, [0.62, 1300, 700]],
  [Topaco - 0.1, [1.9, 1370, 430]], [Tni, [2.0, 1370, 420]], [Tfin, [2.05, 1370, 420]],
]);

function cadera(g, b, t) {
  // el vestido (cintura a rodilla), el brazo y la mano, a contraluz con su borde de neón
  const s = Math.sin(t * 1.3 + b.fase) * 6;
  g.save(); g.translate(b.x + s, 0);
  const vg = g.createLinearGradient(-260, 0, 260, 0);
  vg.addColorStop(0, `rgba(${b.vestido.split(",").map((c) => Math.round(c * 0.25)).join(",")},1)`);
  vg.addColorStop(0.7, `rgba(${b.vestido.split(",").map((c) => Math.round(c * 0.6)).join(",")},1)`);
  vg.addColorStop(1, `rgba(${b.vestido.split(",").map((c) => Math.round(c * 0.3)).join(",")},1)`);
  g.fillStyle = vg;
  g.beginPath(); g.moveTo(-150, -700); g.quadraticCurveTo(-120, -100, -170, 300); g.quadraticCurveTo(-260, 700, -290, 2600); g.lineTo(290, 2600); g.quadraticCurveTo(260, 700, 170, 300); g.quadraticCurveTo(120, -100, 150, -700); g.closePath(); g.fill();
  // los pliegues de la tela
  g.strokeStyle = "rgba(0,0,0,0.25)"; g.lineWidth = 18;
  for (const px of [-120, 40, 150]) { g.beginPath(); g.moveTo(px * 0.6, 500); g.quadraticCurveTo(px, 1000, px * 1.2, 1500); g.stroke(); }
  // el borde de neón
  g.save(); g.globalCompositeOperation = "lighter"; g.strokeStyle = `rgba(${NEON[(BOLSOS.indexOf(b) + 1) % NEON.length]},0.7)`; g.lineWidth = 10;
  g.beginPath(); g.moveTo(150, -700); g.quadraticCurveTo(120, -100, 170, 300); g.quadraticCurveTo(260, 700, 290, 2600); g.stroke(); g.restore();
  g.restore();
}

function labial(g, x, y, esc, t, oscuro) {
  // el labial genérico: estuche negro de plástico, sin marca, y su barra mate de color apagado (malva grisáceo)
  g.save(); g.translate(x, y); g.scale(esc, esc);
  // la barra, con el corte en diagonal
  const bar = g.createLinearGradient(-38, 0, 38, 0);
  bar.addColorStop(0, "#5a3b40"); bar.addColorStop(0.5, "#8a6067"); bar.addColorStop(1, "#4a3034");
  g.fillStyle = bar; g.beginPath(); g.moveTo(-38, -120); g.lineTo(38, -170); g.lineTo(38, 0); g.lineTo(-38, 0); g.closePath(); g.fill();
  // su textura de polvo (mate)
  g.fillStyle = "rgba(255,255,255,0.05)";
  for (let i = 0; i < 40; i++) { const a = (i * 37) % 70 - 35, b = -((i * 53) % 150); g.fillRect(a, b, 3, 3); }
  // el estuche: el anillo y el cuerpo, negro plástico sin brillo fuerte
  const es = g.createLinearGradient(-48, 0, 48, 0);
  es.addColorStop(0, "#151517"); es.addColorStop(0.4, "#3a3a40"); es.addColorStop(1, "#0e0e10");
  g.fillStyle = es; k.redondo(g, -46, 0, 92, 40, 6); g.fill();
  g.fillStyle = es; k.redondo(g, -50, 40, 100, 320, 10); g.fill();
  g.fillStyle = "rgba(255,255,255,0.08)"; g.fillRect(-22, 48, 8, 300);
  g.restore();
  // la oscuridad que se lo come en «ni se nota»
  if (oscuro > 0) { }
}

function bolso(g, b, t) {
  // el bolso colgando a la altura de la cadera: cuerpo de cuero, solapa que se abre y cierre dorado
  const abre = su(tr(t, b.abre, b.abre + 0.35));
  const sale = k.entra(tr(t, b.sale, b.sale + 0.55));
  const x = b.x + 120, y = 900;
  // la correa
  g.strokeStyle = "#1a1014"; g.lineWidth = 14; g.beginPath(); g.moveTo(x - 60, 300); g.lineTo(x - 120, y - 150); g.moveTo(x + 40, 300); g.lineTo(x + 140, y - 150); g.stroke();
  // el interior (oscuro), y el labial que sale de dentro (detrás del frente del bolso)
  g.fillStyle = "#0a0608"; g.beginPath(); g.ellipse(x, y - 150, 175, 40 * abre + 4, 0, 0, Math.PI * 1.98); g.fill();
  if (sale > 0) labial(g, x + 10, y - 150 - 480 * sale + 120, 1, t, 0);
  // el cuerpo del bolso
  const cg = g.createLinearGradient(x - 200, y - 160, x + 200, y + 160);
  cg.addColorStop(0, b.cuero[0]); cg.addColorStop(1, b.cuero[1]);
  g.fillStyle = cg; k.redondo(g, x - 200, y - 150, 400, 300, 40); g.fill();
  // las costuras y el brillo del cuero
  g.strokeStyle = "rgba(255,255,255,0.12)"; g.setLineDash([10, 10]); g.lineWidth = 3; k.redondo(g, x - 185, y - 135, 370, 270, 30); g.stroke(); g.setLineDash([]);
  g.fillStyle = "rgba(255,255,255,0.10)"; g.beginPath(); g.ellipse(x - 90, y - 70, 90, 26, -0.3, 0, Math.PI * 1.98); g.fill();
  // la solapa: se levanta desde arriba (se ve su revés al abrirse)
  g.save(); g.translate(x, y - 150); g.scale(1, mez(1, -0.55, abre));
  const sg = g.createLinearGradient(0, 0, 0, 170); sg.addColorStop(0, b.cuero[0]); sg.addColorStop(1, b.cuero[1]);
  g.fillStyle = abre > 0.5 ? "#1a0f14" : sg; g.beginPath(); g.moveTo(-205, 0); g.lineTo(205, 0); g.lineTo(205, 90); g.quadraticCurveTo(0, 190, -205, 90); g.closePath(); g.fill();
  g.fillStyle = `rgb(${ORO})`; k.redondo(g, -28, 120, 56, 30, 6); g.fill();                     // el cierre
  g.fillStyle = "rgba(255,255,255,0.6)"; g.fillRect(-20, 124, 30, 6);
  g.restore();
}

export function dibuja(g, t) {
  // el fondo: la fiesta oscura, con luces desenfocadas
  g.fillStyle = "#08040e"; g.fillRect(0, 0, 1080, 1920);
  const bokeh = azar(9);
  g.save(); g.globalCompositeOperation = "lighter";
  for (let i = 0; i < 22; i++) { const bx = bokeh() * 1080, by = 600 + bokeh() * 1100, r = 40 + bokeh() * 90, c = NEON[i % NEON.length]; const gr = g.createRadialGradient(bx, by, 0, bx, by, r); gr.addColorStop(0, `rgba(${c},0.25)`); gr.addColorStop(1, `rgba(${c},0)`); g.fillStyle = gr; g.fillRect(bx - r, by - r, 2 * r, 2 * r); }
  g.restore();
  const [Z, cx, cy] = cam(t);
  vista(g, Z, cx, cy);
  for (const b of BOLSOS) cadera(g, b, t);
  for (const b of BOLSOS) bolso(g, b, t);
  sinVista(g);
  // «opaco»: la luz cae encima del labial del centro, y se ve mate; «ni se nota»: se apaga
  const foco = su(tr(t, Topaco - 0.3, Topaco + 0.2)) * (1 - su(tr(t, Tni - 0.1, Tnota + 0.2)));
  const apaga = su(tr(t, Tni - 0.1, Tnota + 0.2));
  if (foco > 0) { g.save(); g.globalCompositeOperation = "lighter"; const gr = g.createRadialGradient(540, 760, 0, 540, 760, 600); gr.addColorStop(0, `rgba(255,240,230,${0.18 * foco})`); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  if (apaga > 0) {
    g.fillStyle = `rgba(6,3,12,${0.82 * apaga})`; g.fillRect(0, 0, 1080, 1920);
  }
  velo(g, 0.4);
  golpeLuz(g, t, T0, "255,70,170", 0.25);
  marca(g);
}
