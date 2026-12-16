// «Ese brillo hace que tus labios se vean más llenos. Y además los hidrata, dura y les da volumen.»
// Los labios gigantes, con gloss, bajo la luz. Una sola cámara:
// - «brillo»: pasa una franja de luz. «más llenos»: los labios se inflan un poco: «más llenos».
// - «hidrata»: una gotita resbala; «dura»: el brillo sigue; «volumen»: se inflan otra vez. Cada uno, su pastilla.
import * as k from "#kit";
import { v } from "#voz";
import { destello } from "#piezas/gloss-luz.js";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { labios, piel, velo, marca, franja, CX, CY } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f7 = v.frase(7);
const T0 = f7.inicio, Tbrillo = f7.t("brillo"), Tllenos = f7.t("llenos"), Thidrata = f7.t("hidrata"), Tdura = f7.t("dura"), Tvolumen = f7.t("volumen"), Tfin = v.frase(8).inicio;
export const desde = (vv) => vv.frase(7).inicio;
export const momentos = { brillo: Tbrillo, llenos: Tllenos, hidrata: Thidrata, dura: Tdura, volumen: Tvolumen };

export function dibuja(g, t) {
  const Z = mez(0.95, 1.05, su(tr(t, T0, Tfin)));
  vista(g, Z, 540, 1000);
  piel(g, t, 1);
  const vol = 0.45 * su(tr(t, Tllenos - 0.2, Tllenos + 0.3)) + 0.55 * su(tr(t, Tvolumen - 0.1, Tvolumen + 0.35));
  const barre = t > Tbrillo - 0.3 && t < Tbrillo + 0.9 ? mez(CX - 700, CX + 700, tr(t, Tbrillo - 0.3, Tbrillo + 0.9)) : null;
  labios(g, t, { glIzq: 1, glDer: 1, foco: 0.8, punto: 0.6, vol, barre, gota: tr(t, Thidrata - 0.1, Thidrata + 1.2) });
  sinVista(g);
  const sale = 1 - su(tr(t, Tfin - 0.35, Tfin - 0.05));
  const ll = su(tr(t, Tllenos - 0.1, Tllenos + 0.2)) * (1 - su(tr(t, Thidrata - 0.4, Thidrata - 0.1)));
  if (ll > 0.01) k.pastilla(g, 540, 1460, "más llenos", "", "255,214,240", ll, 72);
  const p1 = su(tr(t, Thidrata, Thidrata + 0.25)), p2 = su(tr(t, Tdura, Tdura + 0.25)), p3 = su(tr(t, Tvolumen, Tvolumen + 0.25));
  if (p1 > 0.01) k.pastilla(g, 250, 1460, "hidrata", "", "255,214,240", p1 * sale, 66);
  if (p2 > 0.01) k.pastilla(g, 830, 1460, "dura", "", "255,214,240", p2 * sale, 66);
  if (p3 > 0.01) k.pastilla(g, 540, 1580, "volumen", "", "255,214,240", p3 * sale, 66);
  destello(g, 540 + 120 * Z, 1000 + (CY + 116 - 1000) * Z, pulso(t, Tdura + 0.2, 0.22), 340);
  destello(g, 540 - 140 * Z, 1000 + (CY + 110 - 1000) * Z, pulso(t, Tvolumen + 0.4, 0.22), 380);
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,190,220", 0.12);
  marca(g);
}
