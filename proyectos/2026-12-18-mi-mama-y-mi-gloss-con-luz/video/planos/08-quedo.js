// «Se lo puso, se miró… y me dijo: «este me lo quedo yo».»
// La sala: la mamá, de perfil y grande, con su bata y sus rulos. Una sola cámara:
// - «puso»: el gloss pasa por sus labios y le quedan rosas y brillantes.
// - «miró»: se mira en el espejo del gloss, encendido: se le ilumina la cara.
// - «quedo»: se lleva el gloss al pecho y sonríe: «este me lo quedo yo».
import * as k from "#kit";
import { v } from "#voz";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, mama, sala } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f = v.frase(8);
const T0 = f.inicio, Tpuso = f.t("puso"), Tmiro = f.t("miro"), Tdijo = f.t("dijo"), Tquedo = f.t("quedo"), Tfin = v.frase(9).inicio;
export const desde = (vv) => vv.frase(8).inicio;
export const momentos = { puso: Tpuso, miro: Tmiro, dijo: Tdijo, quedo: Tquedo };

export function dibuja(g, t) {
  const sale = su(tr(t, Tdijo - 0.2, Tquedo));
  const Z = mez(1.25, 1.0, sale), cx = mez(560, 560, sale), cy = mez(960, 1080, sale);
  vista(g, Z, cx, cy);
  sala(g, t, 0.8);
  const puesto = su(tr(t, Tpuso - 0.1, Tpuso + 0.5)), mira = su(tr(t, Tmiro - 0.3, Tmiro + 0.1)) * (1 - su(tr(t, Tdijo - 0.2, Tdijo + 0.2)));
  mama(g, 680, 900, 0.75, { t, gloss: puesto, luzAl: 0.6 * mira, risa: 0.7 * su(tr(t, Tquedo - 0.2, Tquedo + 0.2)) });
  // el gloss: primero en sus labios, luego delante de su cara (el espejo) y al final contra el pecho
  const gx = mez(mez(mez(460, 400, puesto), 330, mira), 560, sale), gy = mez(mez(1020, 1010, puesto), 900, mira) + 380 * sale;
  const ang = mez(mez(-1.3, -1.0, puesto), 0, Math.max(mira, sale));
  const cara = mira > 0.5 ? "espejo" : "marca";
  g.save(); g.translate(gx, gy); g.rotate(ang + Math.sin(t * 1.6) * 0.03);
  gloss(g, 0, 0, 0.42, { nombre: "innata", cara, abierto: 0.45 * (1 - sale), luz: 0.8 * mira, t, colorTapa: "cromo" });
  g.restore();
  sinVista(g);
  const P = (x, y) => [(x - cx) * Z + 540, (y - cy) * Z + 960];
  const [qx, qy] = P(560, 1280);
  destello(g, qx, qy - 60, pulso(t, Tquedo + 0.2, 0.3), 320);
  const a = su(tr(t, Tpuso, Tpuso + 0.2)) * (1 - su(tr(t, Tmiro - 0.25, Tmiro - 0.05)));
  if (a > 0.01) k.pastilla(g, 540, 1700, "se lo puso", "", "255,214,240", a, 64);
  const b = su(tr(t, Tmiro, Tmiro + 0.2)) * (1 - su(tr(t, Tquedo - 0.3, Tquedo - 0.05)));
  if (b > 0.01) k.pastilla(g, 540, 1700, "se miró", "", "255,214,240", b, 64);
  const c = su(tr(t, Tquedo, Tquedo + 0.2)) * (1 - su(tr(t, Tfin - 0.25, Tfin - 0.03)));
  if (c > 0.01) k.pastilla(g, 540, 1700, "«este me lo quedo yo»", "", "255,214,240", c, 60);
  velo(g, 0.45);
  marca(g);
}
