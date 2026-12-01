// «Por eso el gloss tiene ese punto de luz que hace ver tus labios más llenos.»
// Vuelven los labios gigantes, ahora con gloss entero. La cámara empieza pegada al labio de abajo y se aleja:
// - «punto»: el punto de luz del centro del labio se enciende fuerte, con su destello.
// - «llenos»: los labios se inflan un poco (el ojo lee volumen).
import * as k from "#kit";
import { v } from "#voz";
import { destello } from "#piezas/gloss-luz.js";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { labios, piel, velo, marca, CX, CY } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f5 = v.frase(5);
const T0 = f5.inicio, Tpunto = f5.t("punto"), Tllenos = f5.t("llenos");
export const desde = (vv) => vv.frase(5).inicio;
export const momentos = { punto: Tpunto, llenos: Tllenos };

export function dibuja(g, t) {
  const aleja = su(tr(t, T0, Tllenos - 0.2));
  const Z = mez(2.3, 1.2, aleja), cx = mez(CX - 210, CX, aleja), cy = mez(CY + 110, CY - 20, aleja);
  const punto = su(tr(t, Tpunto - 0.15, Tpunto + 0.3));
  const vol = su(tr(t, Tllenos - 0.25, Tllenos + 0.35));
  vista(g, Z, cx, cy);
  piel(g, t);
  labios(g, t, { glIzq: 1, glDer: 1, punto, vol, foco: 0.6 });
  sinVista(g);
  const P = (x, y) => [(x - cx) * Z + 540, (y - cy) * Z + 960];
  const [px, py] = P(CX - 190, CY + 116);
  destello(g, px, py, pulso(t, Tpunto + 0.1, 0.25), 340);
  const [qx, qy] = P(CX + 250, CY + 116 * (1 + 0.16 * vol));
  destello(g, qx - 100, qy, pulso(t, Tllenos + 0.2, 0.2), 260);
  velo(g, 0.4);
  golpeLuz(g, t, T0, "255,220,235", 0.25);
  marca(g);
}
