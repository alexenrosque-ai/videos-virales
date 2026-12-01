// «Y con esas luces de colores, tú no ves nada.»
// Ella de frente (#piezas/chica-frente.js) en la pista: el neón le tiñe la cara de rojo, azul y verde, uno tras otro;
// en «nada», todo se oscurece y apenas se adivina su cara.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca, pista, haces } from "../mundo.js";

const { suave: su, tramo: tr, mez, claves } = k;
const f3 = v.frase(3);
const T0 = f3.inicio, Tluces = f3.t("luces"), Tcolores = f3.t("colores"), Tnada = f3.t("nada"), Tfin = v.frase(4).inicio;
export const desde = (vv) => vv.frase(3).inicio;
export const momentos = { luces: Tluces, colores: Tcolores, nada: Tnada };
const R = claves([[T0, 255], [Tluces, 255], [Tluces + 0.4, 60], [Tcolores + 0.3, 80], [Tnada, 140]]);
const G = claves([[T0, 60], [Tluces, 60], [Tluces + 0.4, 120], [Tcolores + 0.3, 255], [Tnada, 90]]);
const B = claves([[T0, 140], [Tluces, 140], [Tluces + 0.4, 255], [Tcolores + 0.3, 120], [Tnada, 200]]);

export function dibuja(g, t) {
  const Z = mez(1.0, 1.2, su(tr(t, T0, Tnada)));
  g.save(); g.translate(540, 1060); g.scale(Z, Z); g.translate(-540, -1060);
  pista(g, t);
  chicaFrente(g, t, { labial: ["#c4405e", "#93263f"] });
  g.restore();
  // el neón le tiñe la cara
  g.save(); g.globalCompositeOperation = "multiply"; g.fillStyle = `rgb(${Math.round(R(t))},${Math.round(G(t))},${Math.round(B(t))})`; g.fillRect(0, 0, 1080, 1920); g.restore();
  haces(g, t, 0.8);
  // «nada»: se oscurece
  const osc = su(tr(t, Tnada - 0.2, Tnada + 0.3));
  if (osc > 0) { g.fillStyle = `rgba(4,2,8,${0.7 * osc})`; g.fillRect(0, 0, 1080, 1920); }
  velo(g, 0.45);
  golpeLuz(g, t, T0, "60,200,255", 0.2);
  marca(g);
}
