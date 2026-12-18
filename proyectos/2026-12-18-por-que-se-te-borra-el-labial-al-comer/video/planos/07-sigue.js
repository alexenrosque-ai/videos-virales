// «Sin pararte, sin ir al baño, y sigues comiendo.»
// Sus labios con gloss en el comedor. «sin pararte», «sin ir al baño»: sus pastillas. «comiendo»: otro mordisco a la
// empanada… y el brillo sigue ahí: destello.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { destello } from "#piezas/gloss-luz.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, comedor, empanada, ROJO } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f = v.frase(8);
const T0 = f.inicio, Tparar = f.t("pararte"), Tbano = f.t("bano"), Tsigues = f.t("sigues"), Tcom = f.t("comiendo"), Tfin = v.frase(9).inicio;
export const desde = (vv) => vv.frase(8).inicio;
export const momentos = { pararte: Tparar, bano: Tbano, bocado: Tcom + 0.15, brillo: Tcom + 0.6 };

export function dibuja(g, t) {
  const Z = mez(1.5, 1.75, su(tr(t, T0, Tfin))), cx = 540, cy = 1240;
  vista(g, Z, cx, cy);
  comedor(g, t);
  chicaFrente(g, t, { cierra: pulso(t, Tparar + 0.3, 0.08) + pulso(t, Tcom + 0.7, 0.08), labial: ROJO, gloss: 1 });
  const b = su(tr(t, Tcom - 0.3, Tcom + 0.15)) * (1 - su(tr(t, Tcom + 0.25, Tcom + 0.6)));
  empanada(g, mez(780, 745, b), mez(1480, 1305, b), 0.7, { mordida: 0.4 + 0.6 * su(tr(t, Tcom + 0.15, Tcom + 0.2)), mancha: 0, ang: -0.08 });
  sinVista(g);
  const P = (x, y) => [(x - cx) * Z + 540, (y - cy) * Z + 960];
  const [lx, ly] = P(540, 1295);
  destello(g, lx + 40, ly - 5, pulso(t, Tcom + 0.65, 0.3), 380);
  const a = su(tr(t, Tparar, Tparar + 0.2)) * (1 - su(tr(t, Tsigues - 0.2, Tsigues)));
  if (a > 0.01) k.pastilla(g, 300, 1640, "sin pararte", "", "255,214,240", a, 54);
  const c = su(tr(t, Tbano, Tbano + 0.2)) * (1 - su(tr(t, Tsigues - 0.2, Tsigues)));
  if (c > 0.01) k.pastilla(g, 780, 1640, "sin ir al baño", "", "255,214,240", c, 54);
  const d = su(tr(t, Tcom + 0.5, Tcom + 0.7)) * (1 - su(tr(t, Tfin - 0.2, Tfin)));
  if (d > 0.01) k.pastilla(g, 540, 1640, "y el brillo sigue", "", "255,214,240", d, 62);
  velo(g, 0.45);
  marca(g);
}
