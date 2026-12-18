// «¿Por qué se te borra el labial al comer? Le das un mordisco a la empanada… y en la servilleta queda la mitad de tu boca.»
// Sus labios rojos de cerca. Al primer segundo, una empanada entra y le da un mordisco: al irse, se lleva labial.
// «mordisco»: otro bocado. «servilleta»: se limpia; la servilleta se aleja con media boca roja estampada.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, comedor, empanada, servilleta, borrado, ROJO } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f1 = v.frase(1), f2 = v.frase(2);
const Tborra = f1.t("borra"), Tmord = f2.t("mordisco"), Tserv = f2.t("servilleta"), Tmitad = f2.t("mitad"), Tboca = f2.t("boca"), Tfin = v.frase(3).inicio;
export const desde = 0;
export const momentos = { bocado: 0.45, borra: Tborra, mordisco: Tmord + 0.2, servilleta: Tserv, mitad: Tmitad };
// un bocado: la empanada llega, muerde en t0 y se va
function bocado(t, t0) { const va = su(tr(t, t0 - 0.35, t0)), vuelve = su(tr(t, t0 + 0.12, t0 + 0.5)); return va * (1 - vuelve); }

export function dibuja(g, t) {
  const aleja = su(tr(t, Tmitad - 0.5, Tmitad + 0.2));
  const Z = mez(1.75, 1.2, aleja), cy = mez(1240, 1150, aleja), cx = mez(540, 570, aleja);
  vista(g, Z, cx, cy);
  comedor(g, t);
  chicaFrente(g, t, { cierra: pulso(t, 1.9, 0.1) + pulso(t, Tboca + 0.2, 0.1), labial: ROJO });
  // lo que se va borrando, bocado a bocado
  const nivel = 0.35 * su(tr(t, 0.45, 0.7)) + 0.2 * su(tr(t, Tmord + 0.2, Tmord + 0.45)) + 0.3 * su(tr(t, Tserv + 0.4, Tserv + 0.7));
  borrado(g, nivel);
  // la empanada: dos bocados; entre uno y otro se queda a un lado, con su labial
  const b1 = bocado(t, 0.45), b2 = bocado(t, Tmord + 0.2);
  const b = Math.max(b1, b2), fuera = su(tr(t, Tserv - 0.6, Tserv - 0.2));
  const ex = mez(mez(770, 1100, fuera), 745, b), ey = mez(mez(1470, 1560, fuera), 1305, b);
  const mord = 0.55 * su(tr(t, 0.45, 0.5)) + 0.45 * su(tr(t, Tmord + 0.2, Tmord + 0.25));
  const man = su(tr(t, 0.5, 0.7)) * 0.7 + su(tr(t, Tmord + 0.25, Tmord + 0.45)) * 0.3;
  if (t < Tserv) empanada(g, ex, ey, 0.7, { mordida: mord, mancha: man, ang: -0.08 });
  // la servilleta: tapa la boca y se aparta con la huella
  const sv = su(tr(t, Tserv - 0.35, Tserv)), sale = su(tr(t, Tserv + 0.35, Tmitad - 0.1));
  if (sv > 0) {
    const sx = mez(mez(200, 560, sv), 810, sale), sy = mez(mez(1650, 1300, sv), 1430, sale);
    const sc = mez(0.75, 0.72, sale), ang = mez(-0.2, 0.1, sale);
    servilleta(g, sx, sy, sc, { huella: su(tr(t, Tserv + 0.3, Tserv + 0.5)), ang });
  }
  sinVista(g);
  const ap = su(tr(t, Tborra - 0.1, Tborra + 0.15)) * (1 - su(tr(t, f2.inicio - 0.3, f2.inicio)));
  if (ap > 0.01) k.pastilla(g, 540, 1640, "¡se borra!", "", "255,90,110", ap, 70);
  const mp = su(tr(t, Tmitad - 0.05, Tmitad + 0.2)) * (1 - su(tr(t, Tfin - 0.3, Tfin - 0.05)));
  if (mp > 0.01) k.pastilla(g, 540, 1640, "medio labial", "", "255,90,110", mp, 70);
  velo(g, 0.45);
  marca(g);
}
