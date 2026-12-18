// «Me pidió la cartera… y lo encontró.»
// La cartera abierta; la mano de la mamá entra («cartera») y saca el gloss de Innata («encontró»): destello.
import * as k from "#kit";
import { v } from "#voz";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { velo, marca, cocina, cartera, mano } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f = v.frase(2);
const T0 = f.inicio, Tcartera = f.t("cartera"), Tencontro = f.t("encontro"), Tfin = v.frase(3).inicio;
export const desde = (vv) => vv.frase(2).inicio;
export const momentos = { cartera: Tcartera, encontro: Tencontro };

export function dibuja(g, t) {
  cocina(g);
  const ab = su(tr(t, T0, Tcartera + 0.3));
  cartera(g, 540, 1350, 1.4, ab);
  // la mano: entra, busca, y saca el gloss
  const entraM = su(tr(t, Tcartera - 0.1, Tcartera + 0.5)), saca = entra(tr(t, Tencontro - 0.3, Tencontro + 0.3));
  const busca = Math.sin(t * 9) * 25 * (1 - saca) * entraM;
  const mx = mez(1250, 600, entraM) + busca, my = mez(1250, 1170, entraM) - 380 * saca;
  if (saca > 0) { g.save(); g.translate(mx - 40, my - 120); g.rotate(-0.25); gloss(g, 0, 0, 0.6, { nombre: "innata", cara: "marca", abierto: 0, luz: 0.2, t, colorTapa: "cromo" }); g.restore(); }
  // el frente de la cartera tapa lo que está dentro hasta que sale
  if (saca < 0.5) { g.save(); g.beginPath(); g.rect(0, 1140, 1080, 800); g.clip(); cartera(g, 540, 1350, 1.4, ab); g.restore(); }
  mano(g, mx, my, 0.9, -1.25);
  destello(g, mx - 60, my - 240, pulso(t, Tencontro + 0.3, 0.25), 360);
  const a = su(tr(t, Tencontro, Tencontro + 0.2)) * (1 - su(tr(t, Tfin - 0.2, Tfin)));
  if (a > 0.01) k.pastilla(g, 540, 1720, "¡lo encontró!", "", "255,214,240", a, 66);
  velo(g, 0.45);
  marca(g, 0.25);
}
