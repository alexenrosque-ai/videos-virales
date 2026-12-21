// «Envíaselo a tu amiga que siempre sale pálida en la foto de las doce.»
// Vuelve la foto de familia (enlaza con el hook): todos pálidos menos la mamá. Una sola cámara:
// - «amiga»: un aro dorado marca a la hija, pálida. «pálida»: «pálida».
// - «doce»: la cámara se aleja hasta la foto entera, y vuelve el visor con «24 DIC · 12:00».
import * as k from "#kit";
import { v } from "#voz";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, fotoFamilia, visor, FAMILIA } from "../mundo.js";

const { suave: su, tramo: tr, mez } = k;
const f9 = v.frase(9);
const T0 = f9.inicio, Tamiga = f9.t("amiga"), Tpalida = f9.t("pálida"), Tdoce = f9.t("doce");
export const desde = (vv) => vv.frase(9).inicio;
export const momentos = { amiga: Tamiga, palida: Tpalida, doce: Tdoce };

export function dibuja(g, t) {
  const [, hx, hy, hs] = FAMILIA[2];
  const aleja = su(tr(t, Tdoce - 0.4, Tdoce + 0.5));
  const Z = mez(mez(1.25, 1.45, su(tr(t, T0, Tamiga + 0.3))), 1, aleja), cx = mez(mez(600, hx - 60, su(tr(t, T0, Tamiga + 0.3))), 540, aleja), cy = mez(1180, 1060, aleja);
  vista(g, Z, cx, cy);
  fotoFamilia(g, t, 1);
  sinVista(g);
  const P = (x, y) => [(x - cx) * Z + 540, (y - cy) * Z + 960];
  const [ax, ay] = P(hx, hy + 40 * hs);
  const a = su(tr(t, Tamiga - 0.1, Tamiga + 0.25)) * (1 - aleja);
  if (a > 0.01) { g.save(); g.strokeStyle = `rgba(255,214,140,${0.9 * a})`; g.lineWidth = 8; g.beginPath(); g.ellipse(ax, ay, 170 * hs * Z, 210 * hs * Z, 0, 0, Math.PI * 1.98); g.stroke(); g.restore(); }
  const p = su(tr(t, Tpalida - 0.05, Tpalida + 0.25));
  if (p > 0.01) k.pastilla(g, mez(ax, 760, aleja), mez(ay + 280 * hs * Z, 1560, aleja), "pálida", "", "225,225,230", p, 66);
  visor(g, t, aleja, "24 DIC · 12:00");
  velo(g, 0.45);
  marca(g);
}
