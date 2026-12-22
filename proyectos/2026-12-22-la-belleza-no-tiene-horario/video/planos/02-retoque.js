// «Ah, pero antes, un retoquito».
// A oscuras. «Ah»: se enciende una lucecita blanca abajo: la mamá abre su gloss y la luz sube; de la oscuridad sale
// su cara, de cerca, iluminada desde abajo por la luz del gloss. «retoquito»: se pasa el gloss y los labios brillan.
import * as k from "#kit";
import { v } from "#voz";
import { BOCA_CHICA } from "#piezas/chica-perfil.js";
import { tapa, destello } from "#piezas/gloss-luz.js";
import { velo, marca, mama, oscuro } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, pulso } = k;
const f3 = v.frase(3);
const T0 = f3.inicio, Tretoq = f3.t("retoquito");
export const desde = (vv) => vv.frase(3).inicio;
export const momentos = { luz: T0 + 0.05, sube: T0 + 0.5, retoque: Tretoq };

const ESC = 1.25, MX = 700, MY = 760;
const BX = MX + BOCA_CHICA[0] * 620 * ESC, BY = MY + BOCA_CHICA[1] * 620 * ESC; // los labios

export function dibuja(g, t) {
  g.fillStyle = "#020104"; g.fillRect(0, 0, 1080, 1920);
  const luz = su(tr(t, T0 + 0.02, T0 + 0.35));
  const sube = entra(tr(t, T0 + 0.35, Tretoq - 0.1));
  const pasa = su(tr(t, Tretoq - 0.05, Tretoq + 0.6));
  // la cara, iluminada desde abajo por el gloss
  mama(g, MX, MY, ESC, { t, pelo: 0.2, gloss: pasa, luz: "255,244,250", luzAl: 0.4 * sube });
  // la varita con su tapa de luz: sube desde abajo hasta los labios y se desliza por ellos
  const vx = mez(BX - 10, BX + 40, sube) + 36 * Math.sin(Math.PI * 2 * pasa) * (pasa < 1 ? 1 : 0), vy = mez(1650, BY + 30, sube);
  tapa(g, vx, vy, 0.85, Math.PI + 0.45, luz, t);
  // todo a oscuras salvo el círculo que alumbra la luz
  oscuro(g, 0.95, vx - 30, vy + 20, mez(200, 560, sube), luz);
  destello(g, BX + 10, BY, pulso(t, Tretoq + 0.55, 0.35), 260);
  const al = su(tr(t, Tretoq, Tretoq + 0.2));
  if (al > 0.01) k.pastilla(g, 540, 1700, "un retoquito", "", "255,214,240", al, 62);
  velo(g, 0.45 * su(tr(t, T0 + 0.3, T0 + 0.8)));
  marca(g, 0.25 * su(tr(t, T0 + 0.3, T0 + 0.8)));
}
