// «Y señaló a mi tío, dormido en el sofá con la camisa manchada.»
// Corta al tío, en el sofá: dormido con la cabeza ladeada y la boca abierta. «señaló»: entra el brazo de la mamá por
// la izquierda y lo señala. «dormido»: suben las «z». «manchada»: la mancha del suéter se marca con un círculo y
// «camisa manchada». La cámara baja de su cara a la mancha.
import * as k from "#kit";
import { v } from "#voz";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, sala, tio, senala } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, pulso } = k;
const f5 = v.frase(5), T0 = f5.t("señalo"), Tdorm = f5.t("dormido"), Tman = f5.t("manchada"), Tfin = v.frase(6).inicio;
export const desde = (vv) => vv.frase(5).t("señalo");
export const momentos = { senala: T0, dormido: Tdorm, manchada: Tman };

export function dibuja(g, t) {
  const u = su(tr(t, T0, Tman + 0.3));
  vista(g, mez(1.25, 1.0, u), mez(600, 560, u), mez(1080, 1180, u));
  sala(g, t, { luz: 0.8 });
  const brillo = su(tr(t, Tman - 0.05, Tman + 0.2)) * (0.75 + 0.25 * Math.sin(t * 8));
  tio(g, t, 560, 1060, 1.55, 1, brillo);
  // las «z»
  for (let i = 0; i < 3; i++) {
    const tz = ((t - Tdorm + i * 0.55) % 1.65 + 1.65) % 1.65, a = t > Tdorm - 0.1 ? Math.sin(tz / 1.65 * Math.PI) : 0;
    if (a > 0.01) { g.save(); g.globalAlpha = a; g.font = `900 ${70 + tz * 50}px sans-serif`; g.fillStyle = "#e8f0ff"; g.strokeStyle = "#1a1030"; g.lineWidth = 10; g.strokeText("z", 800 + tz * 90, 830 - tz * 220); g.fillText("z", 800 + tz * 90, 830 - tz * 220); g.restore(); }
  }
  sinVista(g);
  // el brazo que señala
  const e = entra(tr(t, T0 - 0.05, T0 + 0.35)) * (1 - su(tr(t, Tdorm + 0.6, Tdorm + 1.0)));
  if (e > 0.01) senala(g, mez(-200, 330, e), 1160, 1);
  const p = su(tr(t, Tman - 0.05, Tman + 0.2)) * (1 - su(tr(t, Tfin - 0.2, Tfin)));
  if (p > 0.01) k.pastilla(g, 540, 1700, "camisa manchada", "", "255,214,140", p, 66);
  velo(g, 0.45);
  marca(g);
}
