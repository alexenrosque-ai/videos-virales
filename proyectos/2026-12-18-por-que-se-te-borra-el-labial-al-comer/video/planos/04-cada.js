// «Cada mordisco y cada pasada de servilleta se llevan un poco más.»
// Otra vez sus labios en el comedor, ya medio borrados. «mordisco»: otro bocado; «servilleta»: otra pasada;
// «poco más»: casi no queda labial: «cada vez menos».
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, comedor, empanada, servilleta, borrado, ROJO } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f = v.frase(5);
const T0 = f.inicio, Tmord = f.t("mordisco"), Tpasada = f.t("pasada"), Tserv = f.t("servilleta"), Tmas = f.t("mas"), Tfin = v.frase(6).inicio;
export const desde = (vv) => vv.frase(5).inicio;
export const momentos = { mordisco: Tmord + 0.15, servilleta: Tpasada + 0.2, mas: Tmas };

export function dibuja(g, t) {
  const Z = mez(1.6, 1.9, su(tr(t, T0, Tfin))), cx = 540, cy = 1250;
  vista(g, Z, cx, cy);
  comedor(g, t);
  chicaFrente(g, t, { cierra: pulso(t, T0 + 0.3, 0.08) + pulso(t, Tmas + 0.3, 0.08), labial: ROJO });
  borrado(g, 0.85 + 0.15 * su(tr(t, Tmord + 0.2, Tmas + 0.3)));
  // un bocado rápido
  const b = su(tr(t, Tmord - 0.25, Tmord + 0.1)) * (1 - su(tr(t, Tmord + 0.2, Tmord + 0.55)));
  if (b > 0.01) empanada(g, mez(1000, 745, b), mez(1470, 1305, b), 0.7, { mordida: 1, mancha: 1, ang: -0.08 });
  // una pasada de servilleta, de izquierda a derecha
  const s = tr(t, Tpasada - 0.1, Tserv + 0.6);
  if (s > 0 && s < 1) servilleta(g, mez(150, 950, su(s)), 1310 + 30 * Math.sin(s * 9), 0.62, { huella: s, ang: -0.15 + 0.3 * s });
  sinVista(g);
  const m = su(tr(t, Tmas - 0.1, Tmas + 0.2)) * (1 - su(tr(t, Tfin - 0.3, Tfin - 0.05)));
  if (m > 0.01) k.pastilla(g, 540, 1640, "cada vez menos", "", "255,90,110", m, 66);
  velo(g, 0.45);
  marca(g);
}
