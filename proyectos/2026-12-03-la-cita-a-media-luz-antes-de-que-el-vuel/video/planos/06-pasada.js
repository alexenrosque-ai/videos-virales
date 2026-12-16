// «Una pasada, y lista, sin levantarse de la mesa.»
// Sus labios de cerca, con la luz del gloss y la vela. Una sola cámara:
// - «pasada»: la varita con su luz le pasa el gloss de un lado al otro.
// - «lista»: destello en los labios; el reloj vuelve: le sobra tiempo.
// - «sin levantarse de la mesa»: la cámara se aleja hasta verla sentada a la mesa, con la vela.
import * as k from "#kit";
import { v } from "#voz";
import { tapa, destello } from "#piezas/gloss-luz.js";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { velo, marca, restaurante, mesa, vela, luzVela } from "../mundo.js";
import { ella, VELA, reloj } from "./01-mesa.js";

const { suave: su, tramo: tr, mez, pulso, claves } = k;
const f6 = v.frase(6);
const T0 = f6.inicio, Tpasada = f6.t("pasada"), Tlista = f6.t("lista"), Tsin = f6.t("sin"), Tmesa = f6.t("mesa"), Tfin = v.frase(7).inicio;
export const desde = (vv) => vv.frase(6).inicio;
export const momentos = { pasada: Tpasada, lista: Tlista, mesa: Tsin };
const capa = claves([[T0, 0], [Tpasada - 0.1, 0], [Tpasada + 0.7, 1]]);
const zoom = claves([[T0, 2.5], [Tlista, 2.5], [Tmesa + 0.3, 1.05], [Tfin + 1, 1.05]]);

export function dibuja(g, t) {
  const Z = zoom(t), cy = mez(1300, 1230, tr(Z, 2.5, 1.05)), cx = 540;
  vista(g, Z, cx, cy);
  restaurante(g, t);
  ella(g, t, 0.62, { gloss: capa(t), cierra: pulso(t, Tlista + 0.2, 0.08) });
  const vis = su(tr(t, T0, Tpasada - 0.15)) * (1 - su(tr(t, Tpasada + 0.7, Tlista)));
  if (vis > 0.01) {
    const p0 = 540 - 130, p1 = 540 + 130, u = su(tr(t, Tpasada - 0.15, Tpasada + 0.7));
    const vx = mez(640, mez(p0, p1, u), su(tr(t, T0, Tpasada - 0.15))) + 300 * su(tr(t, Tpasada + 0.7, Tlista));
    tapa(g, vx, 1312, 0.45 * 0.62, 0.95, 0.45 * vis, t, "todo", "cromo");
  }
  mesa(g, 1560);
  vela(g, ...VELA, t, 2);
  luzVela(g, VELA[0], VELA[1] - 300, t, 1, 1000);
  sinVista(g);
  const P = (x, y) => [(x - cx) * Z + 540, (y - cy) * Z + 960];
  const [lx, ly] = P(540, 1300);
  g.save(); g.globalCompositeOperation = "lighter"; const lg = g.createRadialGradient(lx, ly, 10, lx, ly, 200 * Z); lg.addColorStop(0, "rgba(255,190,220,0.24)"); lg.addColorStop(1, "rgba(255,150,200,0)"); g.fillStyle = lg; g.fillRect(0, 0, 1080, 1920); g.restore();
  destello(g, lx - 20, ly + 6, pulso(t, Tlista + 0.1, 0.22), 320);
  const r = su(tr(t, Tlista - 0.1, Tlista + 0.2));
  if (r > 0.01) reloj(g, t, 860, 660, r);
  const l = su(tr(t, Tlista, Tlista + 0.25)) * (1 - su(tr(t, Tsin, Tsin + 0.3)));
  if (l > 0.01) k.pastilla(g, 540, 1600, "¡lista!", "", "255,214,240", l, 80);
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,190,220", 0.12);
  marca(g);
}
