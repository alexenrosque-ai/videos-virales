// «Envíaselo a tu amiga que siempre sale corrida.»
// La rumba de neón: su amiga, de frente, sonríe con el gloss corrido. «amiga»: el gloss de Innata entra a su lado,
// encendido, como regalo. «corrida»: la mancha del corrido parpadea: «la que sale corrida».
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { gloss } from "#piezas/gloss-luz.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, pista, haces, corrido, GLOSS_ROJO } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f = v.frase(10);
const T0 = f.inicio, Tamiga = f.t("amiga"), Tcorrida = f.t("corrida");
export const desde = (vv) => vv.frase(10).inicio;
export const momentos = { amiga: Tamiga, corrida: Tcorrida };

export function dibuja(g, t) {
  const Z = mez(1.05, 1.15, su(tr(t, T0, Tcorrida + 0.6))), cx = 500, cy = 1080;
  vista(g, Z, cx, cy);
  pista(g, t, 1);
  chicaFrente(g, t, { cierra: pulso(t, T0 + 0.4, 0.08), labial: GLOSS_ROJO });
  corrido(g, 0.8 + 0.2 * Math.sin(t * 14) * su(tr(t, Tcorrida - 0.1, Tcorrida + 0.2)));
  const e = entra(tr(t, Tamiga - 0.2, Tamiga + 0.4));
  if (e > 0) {
    g.save(); g.translate(mez(1300, 800, e), 1440); g.rotate(-0.18 + Math.sin(t * 1.6) * 0.03);
    gloss(g, 0, 0, 0.55, { nombre: "innata", cara: "marca", abierto: 0.4, luz: 0.7, t, colorTapa: "cromo" });
    g.restore();
  }
  sinVista(g);
  haces(g, t, 0.35);
  const a = su(tr(t, Tamiga, Tamiga + 0.2));
  if (a > 0.01) k.pastilla(g, 540, 1660, "envíaselo a tu amiga", "", "255,214,240", a, 58);
  const b = su(tr(t, Tcorrida, Tcorrida + 0.2));
  if (b > 0.01) k.pastilla(g, 540, 1760, "la que sale corrida", "", "255,120,140", b, 56);
  velo(g, 0.45);
  marca(g);
}
