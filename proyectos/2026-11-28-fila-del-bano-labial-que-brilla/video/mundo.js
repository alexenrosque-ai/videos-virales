// Lo que comparten los planos de este vídeo: la mujer a contraluz (las de la fila y la pista), los haces de la
// fiesta y la fila entera (dónde está cada una).
import * as k from "#kit";
import { v } from "#voz";

const { azar } = k;

// Los colores de la fiesta (neón) y los de la marca.
export const NEON = ["255,70,170", "170,80,255", "60,200,255", "255,120,200", "120,90,255"];
export const ORO = "236,196,110", ROSA = "255,120,170", CREMA = "246,228,204";

// ---------------------------------------------------------------- la mujer a contraluz
// Una mujer de pie, de espaldas o de tres cuartos, en silueta oscura con un borde de luz de neón.
// x, y: los pies en pantalla; h: lo alto en píxeles. o: { pelo 0 largo | 1 moño | 2 rizos | 3 media melena,
// vestido "r,g,b", bolso -1 | 1, borde "r,g,b", luz 0..1 (cuánto la ilumina un haz), cadera (balanceo, rad) }.
const CUERPO = [
  // del cuello por el lado derecho, hasta los pies, y vuelta por el izquierdo (unidades: alto = 1, pies en 0)
  [0.03, -0.855], [0.115, -0.83], [0.135, -0.79], [0.12, -0.70], [0.085, -0.60], [0.075, -0.56], [0.12, -0.48],
  [0.16, -0.36], [0.17, -0.30], [0.07, -0.30], [0.055, -0.05], [0.07, -0.01], [0.035, -0.005], [0.028, -0.30],
  [-0.028, -0.30], [-0.035, -0.005], [-0.07, -0.01], [-0.055, -0.05], [-0.07, -0.30], [-0.17, -0.30], [-0.16, -0.36],
  [-0.12, -0.48], [-0.075, -0.56], [-0.085, -0.60], [-0.12, -0.70], [-0.135, -0.79], [-0.115, -0.83], [-0.03, -0.855],
];
// los brazos, caídos y un poco separados del cuerpo (el derecho, algo doblado hacia la cadera)
const BRAZO_D = [[0.112, -0.815], [0.15, -0.79], [0.165, -0.66], [0.175, -0.56], [0.17, -0.47], [0.15, -0.465], [0.145, -0.56], [0.125, -0.66], [0.105, -0.74]];
const BRAZO_I = BRAZO_D.map(([x, y]) => [-x, y]).reverse();
// el brazo derecho levantado, con el codo afuera, la mano junto a la boca (como quien se pinta los labios)
const BRAZO_ARRIBA = [[0.112, -0.815], [0.17, -0.80], [0.235, -0.77], [0.215, -0.83], [0.10, -0.905], [0.085, -0.895], [0.19, -0.80], [0.16, -0.785], [0.105, -0.77]];
function camino(g, P) {

  const n = P.length;
  g.moveTo((P[n - 1][0] + P[0][0]) / 2, (P[n - 1][1] + P[0][1]) / 2);
  for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
  g.closePath();
}
const PELOS = [
  [[0.075, -0.95], [0.07, -0.86], [0.09, -0.74], [0.0, -0.70], [-0.09, -0.74], [-0.07, -0.86], [-0.075, -0.95], [0, -0.995]], // largo
  [[0.065, -0.94], [0.06, -0.89], [-0.06, -0.89], [-0.065, -0.94], [-0.04, -0.98], [0, -0.99], [0.04, -0.98]], // moño (corto + bola)
  [[0.105, -0.93], [0.11, -0.85], [0.06, -0.81], [-0.06, -0.81], [-0.11, -0.85], [-0.105, -0.93], [-0.07, -1.0], [0.07, -1.0]], // rizos
  [[0.075, -0.94], [0.08, -0.84], [0.0, -0.82], [-0.08, -0.84], [-0.075, -0.94], [0, -0.99]], // media melena
];
export function silueta(g, x, y, h, o = {}) {
  const pelo = o.pelo ?? 0, borde = o.borde ?? NEON[0], luz = o.luz ?? 0, lado = o.bolso ?? 1, vest = o.vestido ?? "70,20,60";
  g.save(); g.translate(x, y); g.scale(h, h); g.rotate(o.cadera ?? 0);
  // el cuerpo, la cabeza y el pelo: una sola forma oscura
  const brazoD = (o.maquilla ?? 0) > 0 ? BRAZO_D.map((p, i) => [k.mez(p[0], BRAZO_ARRIBA[i][0], o.maquilla), k.mez(p[1], BRAZO_ARRIBA[i][1], o.maquilla)]) : BRAZO_D;
  const cuerpo = () => { g.beginPath(); camino(g, CUERPO); camino(g, brazoD); camino(g, BRAZO_I); };
  const cabeza = () => { g.beginPath(); g.ellipse(0, -0.915, 0.058, 0.07, 0, 0, Math.PI * 1.98); g.closePath(); };
  const peloF = () => { g.beginPath(); camino(g, PELOS[pelo]); if (pelo === 1) { g.moveTo(0.045, -1.0); g.ellipse(0, -1.0, 0.045, 0.04, 0, 0, Math.PI * 1.98); } };
  const todo = () => { cuerpo(); g.fill(); cabeza(); g.fill(); peloF(); g.fill(); };
  const gr = g.createLinearGradient(0, -1, 0, 0);
  gr.addColorStop(0, "#140a1c"); gr.addColorStop(0.35, `rgb(${vest.split(",").map((c) => Math.round(c * 0.35)).join(",")})`); gr.addColorStop(1, "#06030a");
  g.fillStyle = gr; todo();
  // el vestido: un brillo de su color en la tela, y la luz del haz que la toca
  g.save(); cuerpo(); g.clip();
  const tela = g.createLinearGradient(-0.17, 0, 0.17, 0);
  tela.addColorStop(0, `rgba(${vest},0)`); tela.addColorStop(0.75, `rgba(${vest},${0.16 + 0.5 * luz})`); tela.addColorStop(1, `rgba(${vest},0.1)`);
  g.fillStyle = tela; g.fillRect(-0.2, -0.86, 0.4, 0.56);
  g.restore();
  // el bolso al hombro: correa, bolso y su cierre dorado
  g.save(); g.scale(lado, 1);
  g.strokeStyle = "rgba(30,15,30,1)"; g.lineWidth = 0.008; g.beginPath(); g.moveTo(0.1, -0.82); g.lineTo(0.16, -0.55); g.stroke();
  const bg = g.createLinearGradient(0.12, -0.56, 0.24, -0.47); bg.addColorStop(0, "#2a1426"); bg.addColorStop(1, "#0c050c");
  g.fillStyle = bg; k.redondo(g, 0.115, -0.565, 0.11, 0.085, 0.018); g.fill();
  g.fillStyle = `rgba(${ORO},${0.55 + 0.45 * luz})`; g.fillRect(0.162, -0.548, 0.016, 0.012);
  g.restore();
  // el borde de luz (de un lado) y el pelo con su brillo
  const rim = (al, w) => {
    const s = g.createLinearGradient(-0.18, 0, 0.18, 0);
    s.addColorStop(0, `rgba(${borde},${0.25 * al})`); s.addColorStop(0.55, `rgba(${borde},0)`); s.addColorStop(1, `rgba(${borde},${al})`);
    g.strokeStyle = s; g.lineWidth = w; g.lineJoin = "round";
    cuerpo(); g.stroke(); cabeza(); g.stroke(); peloF(); g.stroke();
  };
  g.save(); g.globalCompositeOperation = "lighter"; rim(1, 0.009); g.globalAlpha *= 0.3; rim(1, 0.032); g.restore();
  if (luz > 0) { g.save(); g.globalCompositeOperation = "lighter"; peloF(); g.fillStyle = `rgba(${borde},${0.25 * luz})`; g.fill(); g.restore(); }
  g.restore();
}

// ---------------------------------------------------------------- la fila
// Cada mujer: dónde está (metros; la puerta del baño en z = PUERTA), su alto, su pelo, su vestido y su borde.
export const PUERTA = 60;
const azF = azar(808);
export const FILA = Array.from({ length: 84 }, (_, i) => ({
  x: -0.85 + (azF() - 0.5) * 0.25,
  z: 1.2 + i * 0.68 + azF() * 0.12,
  alto: 1.6 + azF() * 0.16,
  pelo: Math.floor(azF() * 4),
  vestido: ["200,40,120", "120,40,200", "40,120,200", "200,60,60", "230,150,60", "60,160,140"][Math.floor(azF() * 6)],
  borde: NEON[Math.floor(azF() * NEON.length)],
  bolso: azF() < 0.5 ? -1 : 1,
  fase: azF() * 6.28,
}));

// ---------------------------------------------------------------- los haces de la fiesta
// Haces de luz que barren desde el techo (en pantalla). n haces, cada uno con su color y su vaivén.
const azH = azar(77);
const HACES = Array.from({ length: 6 }, (_, i) => ({ x: 120 + i * 170 + azH() * 60, c: NEON[i % NEON.length], f: 0.6 + azH() * 0.8, fa: azH() * 6.28, abre: 0.12 + azH() * 0.08 }));
export function haces(g, t, al = 1, y0 = -40) {
  g.save(); g.globalCompositeOperation = "lighter";
  for (const h of HACES) {
    const a = Math.sin(t * h.f + h.fa) * 0.55, L = 2300;
    const x1 = h.x + Math.sin(a - h.abre) * L, y1 = y0 + Math.cos(a - h.abre) * L, x2 = h.x + Math.sin(a + h.abre) * L, y2 = y0 + Math.cos(a + h.abre) * L;
    const gr = g.createLinearGradient(h.x, y0, h.x + Math.sin(a) * L, y0 + Math.cos(a) * L);
    gr.addColorStop(0, `rgba(${h.c},${0.32 * al})`); gr.addColorStop(0.6, `rgba(${h.c},${0.08 * al})`); gr.addColorStop(1, `rgba(${h.c},0)`);
    g.fillStyle = gr; g.beginPath(); g.moveTo(h.x, y0); g.lineTo(x1, y1); g.lineTo(x2, y2); g.closePath(); g.fill();
  }
  g.restore();
}

// El velo oscuro detrás del subtítulo.
export function velo(g, al = 0.5) {
  const gr = g.createLinearGradient(0, 230, 0, 600);
  gr.addColorStop(0, `rgba(0,0,0,0)`); gr.addColorStop(0.35, `rgba(4,2,10,${al})`); gr.addColorStop(0.7, `rgba(4,2,10,${al})`); gr.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = gr; g.fillRect(0, 230, 1080, 370);
}

export const f = (n) => v.frase(n);

// ---------------------------------------------------------------- la marca de agua
// El logo de Innata (el SVG del creador), semitransparente, en todo el vídeo: abajo, en el centro.
// El logo ocupa en su SVG (1080 × 1080) de x 266 a 812 y de y 462 a 616.
import { loadImage } from "@napi-rs/canvas";
import { fileURLToPath } from "node:url";
const LOGO = await loadImage(fileURLToPath(new URL("./marca-innata.svg", import.meta.url)));
const REC = { x: 262, y: 458, w: 556, h: 162 };
export function marca(g, al = 0.32) {
  const w = 260, h = (w * REC.h) / REC.w, x = 540 - w / 2, y = 1490;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = al; g.globalCompositeOperation = "source-over";
  g.shadowColor = "rgba(0,0,0,0.35)"; g.shadowBlur = 6;
  g.drawImage(LOGO, REC.x, REC.y, REC.w, REC.h, x, y, w, h);
  g.restore();
}
