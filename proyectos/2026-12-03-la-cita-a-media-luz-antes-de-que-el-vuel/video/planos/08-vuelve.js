// «Él vuelve, y no sabe por qué ella brilla más que la vela.»
// La mesa como al principio: ella al fondo, la vela, y él que vuelve. Una sola cámara:
// - «vuelve»: él baja a cuadro, de espaldas en primer plano (al revés que cuando se fue).
// - «no sabe por qué»: un «?» sobre su cabeza.
// - «brilla»: un destello en los labios de ella, más grande que la llama; «más que la vela»: la llama se achica un poco.
import * as k from "#kit";
import { v } from "#voz";
import { destello } from "#piezas/gloss-luz.js";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { velo, marca, restaurante, mesa, vela, luzVela, elEspalda } from "../mundo.js";
import { ella, VELA } from "./01-mesa.js";

const { suave: su, tramo: tr, mez, entra, pulso } = k;
const f8 = v.frase(8);
const T0 = f8.inicio, Tvuelve = f8.t("vuelve"), Tsabe = f8.t("sabe"), Tbrilla = f8.t("brilla"), Tvela = f8.t("vela"), Tfin = v.frase(9).inicio;
export const desde = (vv) => vv.frase(8).inicio;
export const momentos = { vuelve: Tvuelve, sabe: Tsabe, brilla: Tbrilla, vela: Tvela };

export function dibuja(g, t) {
  const Z = mez(1.05, 1.15, su(tr(t, T0, Tfin))), cy = 1240;
  vista(g, Z, 540, cy);
  restaurante(g, t);
  ella(g, t, 0.62, { gloss: 1, cierra: pulso(t, Tsabe + 0.2, 0.08) });
  mesa(g, 1560);
  const menos = su(tr(t, Tvela - 0.6, Tvela));
  vela(g, ...VELA, t, 2, mez(1, 0.6, menos));
  luzVela(g, VELA[0], VELA[1] - 300, t, mez(1, 0.85, menos), 1000);
  const baja = entra(tr(t, T0 - 0.1, Tvuelve + 0.4));
  elEspalda(g, mez(-260, 230, baja), mez(-500, 1380, baja), mez(1.5, 1.35, baja));
  sinVista(g);
  const P = (x, y) => [(x - 540) * Z + 540, (y - cy) * Z + 960];
  const q = su(tr(t, Tsabe - 0.1, Tsabe + 0.2));
  if (q > 0.01) { const [x, y] = P(230, 1100); k.pastilla(g, x, y - 12 * Math.abs(Math.sin((t - Tsabe) * 5)), "?", "", "255,214,140", q, 90); }
  const [lx, ly] = P(540, 1300);
  destello(g, lx + 10, ly + 4, pulso(t, Tbrilla + 0.1, 0.3), 360);
  g.save(); g.globalCompositeOperation = "lighter"; const b = su(tr(t, Tbrilla - 0.1, Tbrilla + 0.3)); const lg = g.createRadialGradient(lx, ly, 10, lx, ly, 260); lg.addColorStop(0, `rgba(255,200,230,${0.3 * b})`); lg.addColorStop(1, "rgba(255,150,200,0)"); g.fillStyle = lg; g.fillRect(0, 0, 1080, 1920); g.restore();
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,170,90", 0.12);
  marca(g);
}
