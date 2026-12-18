// «Envíaselo a tu amiga que vio la parte 1 y la parte 2.»
// Vuelve la tapa del principio, a oscuras (enlaza con el primer fotograma). Una sola cámara:
// - «amiga»: el gloss encendido en el centro. «parte 1»: la insignia de la parte 1 (la luz); «parte 2»: la de la parte 2
//   (el espejo); y debajo, encendida, la parte 3.
import * as k from "#kit";
import { v } from "#voz";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { insignia } from "#piezas/serie.js";
import { velo, marca } from "../mundo.js";
import { oscuro } from "./01-tapa.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f = v.frase(10);
const T0 = f.inicio, Tamiga = f.t("amiga"), Tp1 = f.t("parte", 1), Tp2 = f.t("parte", 2);
export const desde = (vv) => vv.frase(10).inicio;
export const momentos = { amiga: Tamiga, parte1: Tp1, parte2: Tp2 };

export function dibuja(g, t) {
  oscuro(g);
  g.save(); g.translate(540, 1080); g.rotate(Math.sin(t * 1.4) * 0.03);
  gloss(g, 0, 0, 1.05, { nombre: "innata", cara: "marca", abierto: 0.45, luz: 0.9, t, colorTapa: "cromo" });
  g.restore();
  destello(g, 560, 990, pulso(t, Tamiga + 0.15, 0.25), 360);
  insignia(g, 1, "LA LUZ", su(tr(t, Tp1 - 0.1, Tp1 + 0.2)), 1620);
  insignia(g, 2, "EL ESPEJO", su(tr(t, Tp2 - 0.1, Tp2 + 0.2)), 1715);
  insignia(g, 3, "LA LUZ, EL ESPEJO Y EL BRILLO", su(tr(t, Tp2 + 0.3, Tp2 + 0.6)), 1810);
  velo(g, 0.45);
  marca(g);
}
