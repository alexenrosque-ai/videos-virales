// «Es para el pelo, ma.»
// Vuelve a las dos: la hija sacude el perfume, exasperada; la mamá se ríe. «pelo»: «¡es para el pelo!».
import * as k from "#kit";
import { v } from "#voz";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, dos } from "../mundo.js";

const { suave: su, tramo: tr, mez } = k;
const f6 = v.frase(6), T0 = f6.inicio, Tpelo = f6.t("pelo"), Tfin = v.frase(7).inicio;
export const desde = (vv) => vv.frase(6).inicio;
export const momentos = { es: T0, pelo: Tpelo };

export function dibuja(g, t) {
  const u = su(tr(t, T0, Tfin));
  vista(g, mez(1.12, 1.2, u), mez(440, 460, u), mez(1020, 1020, u));
  const ag = su(tr(t, T0, T0 + 0.15)) * (1 - su(tr(t, Tpelo + 0.4, Tpelo + 0.7)));
  dos(g, t, { agita: ag, risa: 0.6 * su(tr(t, Tpelo, Tpelo + 0.3)) });
  sinVista(g);
  const p = su(tr(t, Tpelo - 0.05, Tpelo + 0.2)) * (1 - su(tr(t, Tfin - 0.2, Tfin)));
  if (p > 0.01) k.pastilla(g, 540, 1700, "¡es para el pelo!", "", "255,214,240", p, 70);
  velo(g, 0.45);
  marca(g);
}
