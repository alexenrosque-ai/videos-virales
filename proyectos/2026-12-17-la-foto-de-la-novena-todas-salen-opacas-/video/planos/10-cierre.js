// «Envíaselo a tu amiga que siempre sale opaca en la foto de la novena.»
// Vuelve el visor del principio: las tres frente al pesebre (enlaza con el primer fotograma). Una sola cámara:
// - «amiga»: un aro marca a la de la izquierda. «opaca»: se apaga otra vez: «opaca».
// - «novena»: la cámara se aleja un poco hasta el encuadre del principio.
import * as k from "#kit";
import { v } from "#voz";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca } from "../mundo.js";
import { grupo, GRUPO } from "./01-foto.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f10 = v.frase(10);
const T0 = f10.inicio, Tamiga = f10.t("amiga"), Topaca = f10.t("opaca"), Tnovena = f10.t("novena");
export const desde = (vv) => vv.frase(10).inicio;
export const momentos = { amiga: Tamiga, opaca: Topaca, novena: Tnovena };

export function dibuja(g, t) {
  const Z = mez(1.12, 1, su(tr(t, T0, Tnovena + 0.4)));
  vista(g, Z, 540, 1100);
  grupo(g, t, su(tr(t, Topaca - 0.15, Topaca + 0.35)));
  sinVista(g);
  const P = (x, y) => [(x - 540) * Z + 540, (y - 1100) * Z + 960];
  const [ax, ay] = P(GRUPO[0][0], GRUPO[0][1]);
  const a = su(tr(t, Tamiga - 0.1, Tamiga + 0.25));
  if (a > 0.01) { g.save(); g.strokeStyle = `rgba(255,214,140,${0.9 * a})`; g.lineWidth = 7; g.beginPath(); g.ellipse(ax, ay - 190 * Z, 190 * Z, 280 * Z, 0, 0, Math.PI * 1.98); g.stroke(); g.restore(); }
  const p = su(tr(t, Topaca, Topaca + 0.25));
  if (p > 0.01) k.pastilla(g, ax, ay + 170 * Z, "opaca", "", "230,230,230", p, 62);
  g.save(); g.strokeStyle = "rgba(255,255,255,0.85)"; g.lineWidth = 7;
  for (const [x, y, dx, dy] of [[90, 680, 1, 1], [990, 680, -1, 1], [90, 1660, 1, -1], [990, 1660, -1, -1]]) { g.beginPath(); g.moveTo(x, y + 90 * dy); g.lineTo(x, y); g.lineTo(x + 90 * dx, y); g.stroke(); }
  g.fillStyle = `rgba(255,60,60,${0.5 + 0.5 * Math.sin(t * 8)})`; g.beginPath(); g.arc(130, 1720, 14, 0, Math.PI * 1.98); g.fill();
  g.restore();
  velo(g, 0.45);
  marca(g);
}
