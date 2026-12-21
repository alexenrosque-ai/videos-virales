// «¿Y también sirve para tu tío?»
// Corta a la mamá de cerca (la hija y el perfume asoman a la izquierda), que ladea la cabeza, curiosa; «tío»: le salta un «?».
import * as k from "#kit";
import { v } from "#voz";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, dos } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra } = k;
const f4 = v.frase(4), T0 = f4.inicio, Ttio = f4.t("tio"), Tfin = v.frase(5).t("señalo");
export const desde = (vv) => vv.frase(4).inicio;
export const momentos = { tio: Ttio };

export function dibuja(g, t) {
  const u = su(tr(t, T0, Tfin));
  vista(g, mez(1.5, 1.62, u), mez(720, 730, u), mez(860, 840, u));
  dos(g, t, { ladeo: -0.08 * su(tr(t, T0 + 0.2, T0 + 0.6)) });
  // el «?»
  const q = entra(tr(t, Ttio - 0.1, Ttio + 0.25));
  if (q > 0.01) {
    g.save(); g.translate(800, 520 - 30 * q); g.rotate(0.15 * Math.sin(t * 5)); g.scale(q, q);
    g.font = "900 220px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
    g.lineWidth = 16; g.strokeStyle = "#2a0d0a"; g.strokeText("?", 0, 0); g.fillStyle = "#ffd36b"; g.fillText("?", 0, 0);
    g.restore();
  }
  sinVista(g);
  velo(g, 0.45);
  marca(g);
}
