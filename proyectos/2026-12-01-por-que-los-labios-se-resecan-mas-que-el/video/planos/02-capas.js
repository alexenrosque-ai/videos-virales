// «La piel de tu cara tiene hasta veinte capas que la protegen. La de tus labios, apenas cinco.»
// Dos pilas de capas de piel, como láminas finas, en un fondo cálido. Una sola cámara:
// - «piel»: las capas de la cara caen una sobre otra, rápido, y la pila sube; el contador llega a 20 en «veinte».
//   La de arriba tiene la piel de la cara.
// - «labios»: la cámara se corre a la derecha y caen las de los labios: solo 5, en «cinco»; la de arriba, rosa.
//   La pila queda bajita al lado de la otra.
import * as k from "#kit";
import { v } from "#voz";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, sale } = k;
const f2 = v.frase(2);
const T0 = f2.inicio, Tpiel = f2.t("piel"), Tveinte = f2.t("veinte"), Tprotegen = f2.t("protegen"), Tlabios = f2.t("labios"), Tcinco = f2.t("cinco");
export const desde = (vv) => vv.frase(2).inicio;
const CARA = Array.from({ length: 20 }, (_, i) => mez(Tpiel - 0.1, Tveinte + 0.05, i / 19));
const LAB = Array.from({ length: 5 }, (_, i) => mez(Tlabios + 0.15, Tcinco + 0.05, i / 4));
export const momentos = { cara: CARA, labios: LAB };
const H = 26, W = 300, D = 110; // alto de una capa, ancho y fondo

function capa(g, x, y, i, n, rosa, u) {
  // una lámina con su cara de arriba (en perspectiva) y su canto
  const yy = y - i * H - (1 - u) * 900, al = Math.min(1, u * 3);
  if (u <= 0) return;
  g.save(); g.globalAlpha *= al;
  const arriba = i === n - 1;
  const base = rosa && arriba ? ["#e86a98", "#b8406b"] : [`hsl(22,${55 - i}%,${78 - i * 1.4}%)`, `hsl(18,${50 - i}%,${62 - i * 1.4}%)`];
  // canto
  const cg = g.createLinearGradient(x - W / 2, 0, x + W / 2, 0); cg.addColorStop(0, base[1]); cg.addColorStop(0.5, base[0]); cg.addColorStop(1, base[1]);
  g.fillStyle = cg; g.fillRect(x - W / 2, yy - H, W, H);
  g.strokeStyle = "rgba(120,50,30,0.35)"; g.lineWidth = 2; g.strokeRect(x - W / 2, yy - H, W, H);
  // cara de arriba
  g.beginPath(); g.moveTo(x - W / 2, yy - H); g.lineTo(x - W / 2 + D * 0.6, yy - H - D * 0.5); g.lineTo(x + W / 2 + D * 0.6, yy - H - D * 0.5); g.lineTo(x + W / 2, yy - H); g.closePath();
  const tg = g.createLinearGradient(0, yy - H - D * 0.5, 0, yy - H); tg.addColorStop(0, base[0]); tg.addColorStop(1, base[1]);
  g.fillStyle = tg; g.fill(); g.stroke();
  if (arriba) { g.globalCompositeOperation = "lighter"; g.fillStyle = "rgba(255,240,235,0.25)"; g.fill(); }
  // lado
  g.globalCompositeOperation = "source-over";
  g.beginPath(); g.moveTo(x + W / 2, yy - H); g.lineTo(x + W / 2 + D * 0.6, yy - H - D * 0.5); g.lineTo(x + W / 2 + D * 0.6, yy - D * 0.5); g.lineTo(x + W / 2, yy); g.closePath();
  g.fillStyle = base[1]; g.globalAlpha *= 0.85; g.fill();
  g.restore();
}

export function dibuja(g, t) {
  // el fondo cálido
  const bg = g.createRadialGradient(540, 1100, 80, 540, 1100, 1200); bg.addColorStop(0, "#5a2a2e"); bg.addColorStop(1, "#1c0a10");
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  const mueve = su(tr(t, Tlabios - 0.45, Tlabios + 0.2));
  const Z = mez(1.25, 1.0, mueve), cx = mez(330, 540, mueve), cy = 1080;
  g.save(); g.translate(540, 960); g.scale(Z, Z); g.translate(-cx, -cy);
  // el suelo
  g.fillStyle = "rgba(0,0,0,0.35)"; g.beginPath(); g.ellipse(540, 1420, 560, 70, 0, 0, Math.PI * 1.98); g.fill();
  const xs = [300, 790], y = 1420;
  // la pila de la cara
  CARA.forEach((tc, i) => capa(g, xs[0], y, i, 20, false, entra(tr(t, tc - 0.18, tc))));
  // la pila de los labios
  LAB.forEach((tc, i) => capa(g, xs[1], y, i, 5, true, entra(tr(t, tc - 0.22, tc))));
  g.restore();
  const P = (x, yy) => [(x - cx) * Z + 540, (yy - cy) * Z + 960];
  // los contadores
  const nC = CARA.filter((tc) => t >= tc).length, nL = LAB.filter((tc) => t >= tc).length;
  if (nC > 0) { const [px, py] = P(xs[0] + 30, y - 20 * H - 170); k.pastilla(g, px, py, String(nC), "capas · tu cara", "255,190,150", 1, 90); }
  if (nL > 0) { const [px, py] = P(xs[1] + 30, y - 5 * H - 170); k.pastilla(g, px, py, String(nL), "capas · tus labios", "255,110,170", 1, 90); }
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,200,170", 0.15);
  marca(g);
}
