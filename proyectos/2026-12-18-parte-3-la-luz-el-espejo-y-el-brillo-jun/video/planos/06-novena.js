// «Justo para la novena: te retocas donde estés, sin buscar luz.»
// La sala de la novena, a media luz, con el pesebre y las luces de colores; ella en la mesa. Una sola cámara:
// - «novena»: la sala aparece con sus luces: «la novena». «retocas»: la tapa con su luz le pasa el gloss.
// - «donde estés»: pastilla; «sin buscar luz»: la cámara se aleja un poco y la luz rosa sigue en su boca.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { tapa, destello } from "#piezas/gloss-luz.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, fondoSala, mesa } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, claves } = k;
const f = v.frase(8);
const T0 = f.inicio, Tnovena = f.t("novena"), Tretocas = f.t("retocas"), Tdonde = f.t("donde"), Tsin = f.t("sin"), Tluz = f.t("luz"), Tfin = v.frase(9).inicio;
export const desde = (vv) => vv.frase(8).inicio;
export const momentos = { novena: Tnovena, retocas: Tretocas, donde: Tdonde, sin: Tsin };
const zoom = claves([[T0, 1.05], [Tretocas - 0.3, 1.6], [Tdonde + 0.3, 1.6], [Tsin + 0.4, 1.15]]);

export function dibuja(g, t) {
  const Z = zoom(t), cx = 540, cy = mez(1150, 1270, tr(Z, 1.05, 1.6));
  vista(g, Z, cx, cy);
  fondoSala(g, t, 0.8);
  chicaFrente(g, t, { gloss: 1, cierra: pulso(t, T0 + 0.4, 0.08) + pulso(t, Tsin, 0.08) });
  const pasa = tr(t, Tretocas - 0.2, Tdonde + 0.2), vis = su(tr(t, Tretocas - 0.5, Tretocas - 0.2)) * (1 - su(tr(t, Tdonde + 0.2, Tdonde + 0.5)));
  if (vis > 0.01) tapa(g, mez(700, mez(415, 665, su(pasa)), su(tr(t, Tretocas - 0.5, Tretocas - 0.2))) + 300 * su(tr(t, Tdonde + 0.2, Tdonde + 0.5)), 1290, 0.42, 0.95, 0.6 * vis, t, "todo", "cromo");
  mesa(g, t, 1760);
  sinVista(g);
  const P = (x, y) => [(x - cx) * Z + 540, (y - cy) * Z + 960];
  const [lx, ly] = P(540, 1290);
  // la media luz de la sala, y la luz rosa en su boca
  const dg = g.createRadialGradient(lx, ly, 0, lx, ly, 360 * Z); dg.addColorStop(0, "rgba(20,8,6,0.02)"); dg.addColorStop(0.4, "rgba(20,8,6,0.22)"); dg.addColorStop(1, "rgba(20,8,6,0.55)");
  g.fillStyle = dg; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalCompositeOperation = "lighter"; const lg = g.createRadialGradient(lx, ly, 10, lx, ly, 240 * Z); lg.addColorStop(0, "rgba(255,190,220,0.2)"); lg.addColorStop(1, "rgba(255,150,200,0)"); g.fillStyle = lg; g.fillRect(0, 0, 1080, 1920); g.restore();
  destello(g, lx + 30, ly, pulso(t, Tdonde + 0.3, 0.22), 300);
  const a = su(tr(t, Tnovena, Tnovena + 0.2)) * (1 - su(tr(t, Tretocas - 0.2, Tretocas)));
  if (a > 0.01) k.pastilla(g, 540, 1640, "la novena", "", "255,220,160", a, 66);
  const b = su(tr(t, Tdonde, Tdonde + 0.2)) * (1 - su(tr(t, Tsin - 0.2, Tsin)));
  if (b > 0.01) k.pastilla(g, 540, 1640, "donde estés", "", "255,214,240", b, 66);
  const c = su(tr(t, Tsin, Tsin + 0.2)) * (1 - su(tr(t, Tfin - 0.25, Tfin - 0.03)));
  if (c > 0.01) k.pastilla(g, 540, 1640, "sin buscar luz", "", "255,214,240", c, 66);
  velo(g, 0.45);
  marca(g);
}
