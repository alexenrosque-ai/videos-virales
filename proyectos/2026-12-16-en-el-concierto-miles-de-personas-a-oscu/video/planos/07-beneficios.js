// «Y además los hidrata, dura todo el concierto y les da volumen.»
// Sus labios de cerca, con el gloss, y el concierto detrás. Una sola cámara:
// - «hidrata»: un brillo corre por los labios y una gota: «hidrata».
// - «dura todo el concierto»: los haces barren y los labios siguen brillando: «dura».
// - «volumen»: la cámara entra a los labios, que brillan más: «volumen».
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { destello } from "#piezas/gloss-luz.js";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { velo, marca, escenario, haces } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, claves } = k;
const f7 = v.frase(7);
const T0 = f7.inicio, Thidrata = f7.t("hidrata"), Tdura = f7.t("dura"), Tconcierto = f7.t("concierto"), Tvolumen = f7.t("volumen"), Tfin = v.frase(8).inicio;
export const desde = (vv) => vv.frase(7).inicio;
export const momentos = { hidrata: Thidrata, dura: Tdura, volumen: Tvolumen };
const zoom = claves([[T0, 1.6], [Tdura, 1.6], [Tconcierto + 0.3, 1.25], [Tvolumen - 0.1, 1.25], [Tvolumen + 0.4, 2.1]]);

export function dibuja(g, t) {
  const Z = zoom(t), cy = mez(1180, 1295, tr(Z, 1.25, 2.1)), cx = 540;
  vista(g, Z, cx, cy);
  escenario(g, t, 0.7, 300);
  chicaFrente(g, t, { gloss: 1, cierra: pulso(t, Tdura + 0.1, 0.08) });
  const corre = tr(t, Thidrata - 0.1, Thidrata + 0.6);
  if (corre > 0 && corre < 1) { g.save(); g.globalCompositeOperation = "lighter"; const x = mez(400, 680, corre); const bg = g.createRadialGradient(x, 1300, 0, x, 1300, 70); bg.addColorStop(0, "rgba(255,255,255,0.8)"); bg.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = bg; g.fillRect(x - 70, 1230, 140, 140); g.restore(); }
  sinVista(g);
  g.fillStyle = "rgba(6,3,12,0.3)"; g.fillRect(0, 0, 1080, 1920);
  haces(g, t, 0.55 * su(tr(t, Tdura - 0.3, Tdura + 0.2)));
  const P = (x, y) => [(x - cx) * Z + 540, (y - cy) * Z + 960];
  const [lx, ly] = P(540, 1300);
  g.save(); g.globalCompositeOperation = "lighter"; const lg = g.createRadialGradient(lx, ly, 10, lx, ly, 260 * Z); lg.addColorStop(0, "rgba(255,190,220,0.22)"); lg.addColorStop(1, "rgba(255,150,200,0)"); g.fillStyle = lg; g.fillRect(0, 0, 1080, 1920); g.restore();
  const p1 = su(tr(t, Thidrata, Thidrata + 0.25)), p2 = su(tr(t, Tdura, Tdura + 0.25)), p3 = su(tr(t, Tvolumen, Tvolumen + 0.25));
  const sale = 1 - su(tr(t, Tfin - 0.35, Tfin - 0.05));
  if (p1 > 0.01) k.pastilla(g, 250, 1420, "hidrata", "", "255,214,240", p1 * sale, 70);
  if (p2 > 0.01) k.pastilla(g, 830, 1420, "dura", "", "255,214,240", p2 * sale, 70);
  if (p3 > 0.01) k.pastilla(g, 540, 1560, "volumen", "", "255,214,240", p3 * sale, 70);
  destello(g, lx - 40, ly, pulso(t, Thidrata + 0.3, 0.2), 260);
  destello(g, lx + 60, ly + 10, pulso(t, Tvolumen + 0.4, 0.22), 340);
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,190,220", 0.12);
  marca(g);
}
