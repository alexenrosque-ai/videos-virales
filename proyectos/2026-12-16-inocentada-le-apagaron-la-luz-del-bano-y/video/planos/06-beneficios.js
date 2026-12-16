// «Y además los hidrata, dura toda la fiesta y les da volumen.»
// Sus labios con gloss, de cerca, y detrás la fiesta que suena al otro lado de la puerta (luces de colores que se
// cuelan). Una sola cámara:
// - «hidrata»: un brillo corre por los labios; «dura toda la fiesta»: las luces de la fiesta pasan y el brillo sigue;
//   «volumen»: la cámara entra a los labios. Cada uno, su pastilla.
import * as k from "#kit";
import { v } from "#voz";
import { destello } from "#piezas/gloss-luz.js";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { velo, marca, banio, haces } from "../mundo.js";
import { cara } from "./03-adentro.js";

const { suave: su, tramo: tr, mez, pulso, claves } = k;
const f6 = v.frase(6);
const T0 = f6.inicio, Thidrata = f6.t("hidrata"), Tdura = f6.t("dura"), Tfiesta = f6.t("fiesta"), Tvolumen = f6.t("volumen"), Tfin = v.frase(7).inicio;
export const desde = (vv) => vv.frase(6).inicio;
export const momentos = { hidrata: Thidrata, dura: Tdura, volumen: Tvolumen };
const zoom = claves([[T0, 1.6], [Tvolumen - 0.1, 1.6], [Tvolumen + 0.4, 2.3]]);

export function dibuja(g, t) {
  const Z = zoom(t), cx = 540, cy = mez(1150, 1280, tr(Z, 1.6, 2.3));
  vista(g, Z, cx, cy);
  banio(g, t, 1);
  cara(g, t, { gloss: 1, cierra: pulso(t, Tdura + 0.1, 0.08) });
  const corre = tr(t, Thidrata - 0.1, Thidrata + 0.6);
  if (corre > 0 && corre < 1) { g.save(); g.globalCompositeOperation = "lighter"; const x = mez(420, 660, corre); const bg = g.createRadialGradient(x, 1282, 0, x, 1282, 60); bg.addColorStop(0, "rgba(255,255,255,0.8)"); bg.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = bg; g.fillRect(x - 60, 1222, 120, 120); g.restore(); }
  sinVista(g);
  g.fillStyle = "rgba(4,2,8,0.35)"; g.fillRect(0, 0, 1080, 1920);
  haces(g, t, 0.4 * su(tr(t, Tdura - 0.3, Tfiesta)) * (1 - su(tr(t, Tvolumen - 0.2, Tvolumen + 0.3))));
  const P = (x, y) => [(x - cx) * Z + 540, (y - cy) * Z + 960];
  const [lx, ly] = P(540, 1280);
  g.save(); g.globalCompositeOperation = "lighter"; const lg = g.createRadialGradient(lx, ly, 10, lx, ly, 260 * Z); lg.addColorStop(0, "rgba(255,190,220,0.2)"); lg.addColorStop(1, "rgba(255,150,200,0)"); g.fillStyle = lg; g.fillRect(0, 0, 1080, 1920); g.restore();
  const sale = 1 - su(tr(t, Tfin - 0.35, Tfin - 0.05));
  const p1 = su(tr(t, Thidrata, Thidrata + 0.25)), p2 = su(tr(t, Tdura, Tdura + 0.25)), p3 = su(tr(t, Tvolumen, Tvolumen + 0.25));
  if (p1 > 0.01) k.pastilla(g, 250, 1500, "hidrata", "", "255,214,240", p1 * sale, 66);
  if (p2 > 0.01) k.pastilla(g, 830, 1500, "dura", "", "255,214,240", p2 * sale, 66);
  if (p3 > 0.01) k.pastilla(g, 540, 1640, "volumen", "", "255,214,240", p3 * sale, 66);
  destello(g, lx - 40, ly, pulso(t, Thidrata + 0.3, 0.2), 260);
  destello(g, lx + 50, ly + 8, pulso(t, Tvolumen + 0.4, 0.22), 340);
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,190,220", 0.12);
  marca(g);
}
