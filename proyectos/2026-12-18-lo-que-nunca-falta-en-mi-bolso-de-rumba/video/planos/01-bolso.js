// «Lo que nunca falta en mi bolso de rumba. La cédula, por si acaso. Lo del taxi de vuelta. El cargador, obvio.
// Un chicle. Y lo más importante…»
// Desde arriba: el bolso abierto sobre la cama, con luz de neón. Una sola cámara, que se acerca despacio:
// cada cosa cae dentro en su palabra (cédula, taxi, cargador, chicle), con su texto. «importante»: se apaga la luz.
import * as k from "#kit";
import { v } from "#voz";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, cama, bolso, cedula, billetes, cargador, chicle, caida } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const Tbolso = v.frase(1).t("bolso"), Tcedula = v.frase(2).t("cedula"), Ttaxi = v.frase(3).t("taxi"), Tcargador = v.frase(4).t("cargador"),
  Tchicle = v.frase(5).t("chicle"), Timportante = v.frase(6).t("importante"), Tfin = v.frase(7).inicio;
export const desde = 0;
export const momentos = { cedula: Tcedula - 0.3 + 0.45, taxi: Ttaxi - 0.3 + 0.45, cargador: Tcargador - 0.3 + 0.45, chicle: Tchicle - 0.3 + 0.45, apaga: Timportante - 0.2 };
const COSAS = [
  { f: cedula, T: Tcedula, x: 445, y: 960, s: 0.95, a: -0.2, texto: "la cédula (por si acaso)" },
  { f: billetes, T: Ttaxi, x: 650, y: 1060, s: 0.8, a: 0.3, texto: "lo del taxi de vuelta" },
  { f: cargador, T: Tcargador, x: 390, y: 1060, s: 0.9, a: 0.1, texto: "el cargador, obvio" },
  { f: chicle, T: Tchicle, x: 660, y: 925, s: 0.8, a: -0.5, texto: "chicle" },
];

export function dibuja(g, t) {
  const Z = mez(1.0, 1.12, su(tr(t, 0, Tfin))), luz = 1 - 0.85 * su(tr(t, Timportante - 0.2, Timportante + 0.2));
  vista(g, Z, 540, 1000);
  cama(g, t, luz);
  bolso(g, 540, 1000, 1, { fondo: true });
  // lo que ya cayó, dentro
  g.save(); g.beginPath(); g.ellipse(540, 1000, 330, 210, 0, 0, 7); g.clip();
  for (const c of COSAS) { const d = caida(t, c.T - 0.3); if (d.u >= 1) c.f(g, c.x, c.y, c.s * d.esc, c.a); }
  g.restore();
  bolso(g, 540, 1000, 1);
  // lo que va cayendo, por encima
  for (const c of COSAS) { const d = caida(t, c.T - 0.3); if (d.u > 0 && d.u < 1) { g.save(); g.globalAlpha = d.al; c.f(g, c.x, c.y - 200 * (1 - d.u), c.s * d.esc, c.a + (1 - d.u) * 0.6); g.restore(); } }
  g.fillStyle = `rgba(6,2,14,${0.6 * (1 - luz)})`; g.fillRect(-600, -600, 2280, 3120);
  sinVista(g);
  const h = su(tr(t, Tbolso, Tbolso + 0.2)) * (1 - su(tr(t, Tcedula - 0.5, Tcedula - 0.3)));
  if (h > 0.01) k.pastilla(g, 540, 1620, "lo que nunca falta", "", "255,214,240", h, 66);
  COSAS.forEach((c, i) => {
    const sig = i < COSAS.length - 1 ? COSAS[i + 1].T - 0.3 : Timportante - 0.3;
    const a = su(tr(t, c.T, c.T + 0.2)) * (1 - su(tr(t, sig - 0.2, sig)));
    if (a > 0.01) k.pastilla(g, 540, 1620, c.texto, "", "255,226,180", a, 62);
  });
  const im = su(tr(t, Timportante, Timportante + 0.2)) * (1 - su(tr(t, Tfin - 0.2, Tfin - 0.02)));
  if (im > 0.01) k.pastilla(g, 540, 1620, "y lo más importante…", "", "255,214,240", im, 62);
  velo(g, 0.45);
  marca(g);
}
