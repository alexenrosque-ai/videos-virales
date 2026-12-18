// «El brillo con el que naciste. Envíaselo a tu amiga que nunca encuentra nada en su bolso.»
// De vuelta al bolso, ahora alumbrado de rosa por el gloss, que brilla encima de todo. La cámara se aleja despacio.
// «brillo»: destello; «naciste»: la frase de la marca. «amiga»: «envíaselo a tu amiga».
import * as k from "#kit";
import { v } from "#voz";
import { vista, sinVista } from "#piezas/estudio.js";
import { destello } from "#piezas/gloss-luz.js";
import { velo, marca, bolsoLleno, glossEnBolso } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f8 = v.frase(8), f9 = v.frase(9);
const T0 = f8.inicio, Tbrillo = f8.t("brillo"), Tnaciste = f8.t("naciste"), T9 = f9.inicio, Tamiga = f9.t("amiga"), Tnunca = f9.t("nunca"), Tfin = v.duracion;
export const desde = (vv) => vv.frase(8).inicio;
export const momentos = { brillo: Tbrillo + 0.1, amiga: Tamiga };

export function dibuja(g, t) {
  vista(g, mez(1.25, 0.95, su(tr(t, T0, Tfin))), 540, 1000);
  bolsoLleno(g, t, 0.55);
  glossEnBolso(g, t, 560, 1000, 0.62, 1.05, 1, 0.35);
  sinVista(g);
  destello(g, 520, 960, pulso(t, Tbrillo + 0.1, 0.3), 340);
  const p = (txt, a0, a1, c = "255,214,240", tam = 62) => { const a = su(tr(t, a0, a0 + 0.2)) * (1 - su(tr(t, a1 - 0.2, a1))); if (a > 0.01) k.pastilla(g, 540, 1620, txt, "", c, a, tam); };
  p("el brillo con el que naciste", Tbrillo, T9, "255,226,180", 60);
  p("envíaselo a tu amiga", Tamiga, Tnunca);
  p("la que nunca encuentra nada", Tnunca, Tfin + 1, "255,226,180", 58);
  velo(g, 0.45);
  marca(g, mez(0.32, 0.9, su(tr(t, Tbrillo, Tnaciste))));
}
