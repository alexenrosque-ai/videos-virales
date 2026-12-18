// «Una pasada, y lista.»
// Sus labios de cerca, con la luz del gloss en la mesa de la novena. Una sola cámara:
// - «pasada»: la varita con su luz le pasa el gloss de un lado al otro.
// - «lista»: destello en los labios; la cámara se aleja un poco: «¡lista!».
import * as k from "#kit";
import { v } from "#voz";
import { tapa, destello } from "#piezas/gloss-luz.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, fondoSala } from "../mundo.js";
import { cara } from "./03-levanta.js";

const { suave: su, tramo: tr, mez, pulso, claves } = k;
const f5 = v.frase(5);
const T0 = f5.t("una"), Tpasada = f5.t("pasada"), Tlista = f5.t("lista"), Tfin = v.frase(6).inicio;
export const desde = (vv) => vv.frase(5).t("una");
export const momentos = { pasada: Tpasada, lista: Tlista };
const capa = claves([[T0, 0], [Tpasada - 0.1, 0], [Tpasada + 0.7, 1]]);
const zoom = claves([[T0, 2.4], [Tlista - 0.1, 2.4], [Tlista + 0.5, 1.5]]);

export function dibuja(g, t) {
  const Z = zoom(t), cx = 540, cy = mez(1280, 1150, tr(Z, 2.4, 1.5));
  vista(g, Z, cx, cy);
  fondoSala(g, t);
  cara(g, t, { gloss: capa(t), cierra: pulso(t, Tlista + 0.15, 0.08) });
  const vis = su(tr(t, T0, Tpasada - 0.15)) * (1 - su(tr(t, Tpasada + 0.7, Tlista)));
  if (vis > 0.01) {
    const u = su(tr(t, Tpasada - 0.15, Tpasada + 0.7)), p0 = 540 - 125, p1 = 540 + 125;
    const vx = mez(700, mez(p0, p1, u), su(tr(t, T0, Tpasada - 0.15))) + 300 * su(tr(t, Tpasada + 0.7, Tlista));
    tapa(g, vx, 1290, 0.42, 0.95, 0.5 * vis, t, "todo", "cromo");
  }
  sinVista(g);
  const P = (x, y) => [(x - cx) * Z + 540, (y - cy) * Z + 960];
  const [lx, ly] = P(540, 1280);
  const dg = g.createRadialGradient(lx, ly, 0, lx, ly, 340 * Z); dg.addColorStop(0, "rgba(20,8,6,0.04)"); dg.addColorStop(0.35, "rgba(20,8,6,0.2)"); dg.addColorStop(1, "rgba(20,8,6,0.7)");
  g.fillStyle = dg; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalCompositeOperation = "lighter"; const lg = g.createRadialGradient(lx, ly, 10, lx, ly, 260 * Z); lg.addColorStop(0, "rgba(255,190,220,0.22)"); lg.addColorStop(1, "rgba(255,150,200,0)"); g.fillStyle = lg; g.fillRect(0, 0, 1080, 1920); g.restore();
  destello(g, lx - 20, ly + 6, pulso(t, Tlista + 0.1, 0.22), 320);
  const l = su(tr(t, Tlista, Tlista + 0.25)) * (1 - su(tr(t, Tfin - 0.3, Tfin - 0.05)));
  if (l > 0.01) k.pastilla(g, 540, 1600, "¡lista!", "", "255,214,240", l, 80);
  velo(g, 0.45);
  marca(g);
}
