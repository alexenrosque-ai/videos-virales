// «Por eso necesitas un brillo que dure: el lip gloss de Innata hidrata, dura y da volumen.»
// Sus labios borrados. «brillo»: la varita con luz del gloss le pasa una capa nueva; el lip gloss de Innata entra a su
// lado con su nombre; «hidrata», «dura», «volumen»: sus pastillas, y la cámara entra a los labios.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { gloss, tapa, destello } from "#piezas/gloss-luz.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, comedor, borrado, ROJO } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, claves } = k;
const f = v.frase(6);
const T0 = f.inicio, Tbrillo = f.t("brillo"), Tdure = f.t("dure"), Tinnata = f.t("innata"), Thidrata = f.t("hidrata"), Tdura = f.t("dura"), Tvolumen = f.t("volumen"), Tfin = v.frase(7).inicio;
export const desde = (vv) => vv.frase(6).inicio;
export const momentos = { brillo: Tbrillo, dure: Tdure, innata: Tinnata, hidrata: Thidrata, dura: Tdura, volumen: Tvolumen };
const zoom = claves([[T0, 1.9], [Tbrillo, 1.9], [Tinnata - 0.2, 1.4], [Tvolumen - 0.1, 1.4], [Tvolumen + 0.4, 2.1]]);

export function dibuja(g, t) {
  const Z = zoom(t), cx = mez(540, 480, tr(Z, 1.9, 1.4) * (1 - su(tr(t, Tvolumen - 0.1, Tvolumen + 0.4)))), cy = mez(1250, 1200, tr(Z, 1.9, 1.4));
  vista(g, Z, cx, cy);
  comedor(g, t);
  const capa = su(tr(t, Tbrillo - 0.1, Tdure + 0.5));
  chicaFrente(g, t, { cierra: pulso(t, Tdura + 0.2, 0.08), labial: ROJO, gloss: capa });
  borrado(g, 1 - capa);
  // la varita con su luz, que pasa
  const vis = su(tr(t, Tbrillo - 0.4, Tbrillo - 0.1)) * (1 - su(tr(t, Tdure + 0.5, Tinnata - 0.1)));
  if (vis > 0.01) tapa(g, mez(700, mez(415, 665, capa), su(tr(t, Tbrillo - 0.4, Tbrillo - 0.1))) + 300 * su(tr(t, Tdure + 0.5, Tinnata - 0.1)), 1290, 0.42, 0.95, 0.5 * vis, t, "todo", "cromo");
  // el lip gloss de Innata a su lado
  const e = su(tr(t, Tinnata - 0.4, Tinnata + 0.1));
  if (e > 0.01) { g.save(); g.translate(mez(-150, 215, e), 1330); g.rotate(0.15 + Math.sin(t * 1.5) * 0.03); gloss(g, 0, 0, 0.75, { nombre: "innata", cara: "marca", abierto: 0, luz: 0.25, t, colorTapa: "cromo" }); g.restore(); }
  sinVista(g);
  const P = (x, y) => [(x - cx) * Z + 540, (y - cy) * Z + 960];
  const [lx, ly] = P(540, 1290);
  g.save(); g.globalCompositeOperation = "lighter"; const lg = g.createRadialGradient(lx, ly, 10, lx, ly, 240 * Z); lg.addColorStop(0, `rgba(255,190,220,${0.18 * capa})`); lg.addColorStop(1, "rgba(255,150,200,0)"); g.fillStyle = lg; g.fillRect(0, 0, 1080, 1920); g.restore();
  destello(g, lx + 30, ly - 5, pulso(t, Tdure + 0.4, 0.25), 320);
  destello(g, lx - 40, ly + 5, pulso(t, Tvolumen + 0.45, 0.22), 340);
  const d = su(tr(t, Tdure, Tdure + 0.2)) * (1 - su(tr(t, Thidrata - 0.3, Thidrata - 0.05)));
  if (d > 0.01) k.pastilla(g, 540, 1640, "un brillo que dure", "", "255,214,240", d, 62);
  const sale = 1 - su(tr(t, Tfin - 0.15, Tfin));
  const p1 = su(tr(t, Thidrata, Thidrata + 0.25)), p2 = su(tr(t, Tdura, Tdura + 0.25)), p3 = su(tr(t, Tvolumen, Tvolumen + 0.25));
  if (p1 > 0.01) k.pastilla(g, 250, 1640, "hidrata", "", "255,214,240", p1 * sale, 60);
  if (p2 > 0.01) k.pastilla(g, 540, 1640, "dura", "", "255,214,240", p2 * sale, 60);
  if (p3 > 0.01) k.pastilla(g, 830, 1640, "volumen", "", "255,214,240", p3 * sale, 60);
  velo(g, 0.45);
  marca(g);
}
