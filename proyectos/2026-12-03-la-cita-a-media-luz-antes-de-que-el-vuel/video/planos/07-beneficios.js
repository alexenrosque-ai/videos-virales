// «Y además los hidrata, dura toda la cena y les da volumen.»
// Su cara de cerca, a la luz de la vela, con los labios ya con gloss. Una sola cámara:
// - «hidrata»: un brillo corre por los labios: «hidrata». «dura toda la cena»: la vela tiembla y el brillo sigue: «dura».
// - «volumen»: la cámara entra a los labios, que brillan más: «volumen».
import * as k from "#kit";
import { v } from "#voz";
import { destello } from "#piezas/gloss-luz.js";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { velo, marca, restaurante, mesa, vela, luzVela } from "../mundo.js";
import { ella, VELA } from "./01-mesa.js";

const { suave: su, tramo: tr, mez, pulso, claves } = k;
const f7 = v.frase(7);
const T0 = f7.inicio, Thidrata = f7.t("hidrata"), Tdura = f7.t("dura"), Tcena = f7.t("cena"), Tvolumen = f7.t("volumen"), Tfin = v.frase(8).inicio;
export const desde = (vv) => vv.frase(7).inicio;
export const momentos = { hidrata: Thidrata, dura: Tdura, volumen: Tvolumen };
const zoom = claves([[T0, 2.1], [Tvolumen - 0.1, 2.1], [Tvolumen + 0.4, 2.8]]);

export function dibuja(g, t) {
  const Z = zoom(t), cx = 540, cy = mez(1240, 1300, tr(Z, 2.1, 2.8));
  vista(g, Z, cx, cy);
  restaurante(g, t);
  ella(g, t, 0.62, { gloss: 1, cierra: pulso(t, Tdura + 0.1, 0.08) });
  const corre = tr(t, Thidrata - 0.1, Thidrata + 0.6);
  if (corre > 0 && corre < 1) { g.save(); g.globalCompositeOperation = "lighter"; const x = mez(470, 610, corre); const bg = g.createRadialGradient(x, 1305, 0, x, 1305, 40); bg.addColorStop(0, "rgba(255,255,255,0.8)"); bg.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = bg; g.fillRect(x - 40, 1265, 80, 80); g.restore(); }
  mesa(g, 1560);
  vela(g, ...VELA, t, 2);
  luzVela(g, VELA[0], VELA[1] - 300, t, 1, 1000);
  sinVista(g);
  const P = (x, y) => [(x - cx) * Z + 540, (y - cy) * Z + 960];
  const [lx, ly] = P(540, 1300);
  g.save(); g.globalCompositeOperation = "lighter"; const lg = g.createRadialGradient(lx, ly, 10, lx, ly, 160 * Z); lg.addColorStop(0, "rgba(255,190,220,0.2)"); lg.addColorStop(1, "rgba(255,150,200,0)"); g.fillStyle = lg; g.fillRect(0, 0, 1080, 1920); g.restore();
  const sale = 1 - su(tr(t, Tfin - 0.35, Tfin - 0.05));
  const p1 = su(tr(t, Thidrata, Thidrata + 0.25)), p2 = su(tr(t, Tdura, Tdura + 0.25)), p3 = su(tr(t, Tvolumen, Tvolumen + 0.25));
  if (p1 > 0.01) k.pastilla(g, 250, 1500, "hidrata", "", "255,214,240", p1 * sale, 66);
  if (p2 > 0.01) k.pastilla(g, 830, 1500, "dura", "", "255,214,240", p2 * sale, 66);
  if (p3 > 0.01) k.pastilla(g, 540, 1640, "volumen", "", "255,214,240", p3 * sale, 66);
  destello(g, lx - 30, ly, pulso(t, Thidrata + 0.3, 0.2), 240);
  destello(g, lx + 40, ly + 6, pulso(t, Tvolumen + 0.4, 0.22), 320);
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,190,220", 0.12);
  marca(g);
}
