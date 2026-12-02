// «La luz de una vela es naranja: tiñe todo lo que toca, también tu labial.»
// Una vela, grande, en la oscuridad; al lado, un labial rosa sobre la mesa. Una sola cámara:
// - «naranja»: la llama se aviva y su luz naranja se abre en un aro que avanza por la mesa.
// - «tiñe todo lo que toca»: por donde pasa el aro, la mesa y lo que hay se vuelven naranjas.
// - «también tu labial»: la cámara se corre al labial; el aro lo alcanza y su rosa se vuelve anaranjado.
import * as k from "#kit";
import { v } from "#voz";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca, vela, labial } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra } = k;
const f2 = v.frase(2);
const T0 = f2.inicio, Tnaranja = f2.t("naranja"), Ttine = f2.t("tine"), Ttambien = f2.t("tambien"), Tlabial = f2.t("labial"), Tfin = v.frase(3).inicio;
export const desde = (vv) => vv.frase(2).inicio;
export const momentos = { naranja: Tnaranja, tine: Ttine, labial: Tlabial };

export function dibuja(g, t) {
  const corre = su(tr(t, Ttambien - 0.3, Tlabial + 0.2));
  const Z = mez(1.0, 1.25, corre), cx = mez(470, 700, corre), cy = mez(1100, 1180, corre);
  g.save(); g.translate(540, 960); g.scale(Z, Z); g.translate(-cx, -cy);
  // la mesa y el fondo oscuro
  g.fillStyle = "#0b0705"; g.fillRect(-400, -400, 1900, 2800);
  const mg = g.createLinearGradient(0, 1300, 0, 1900); mg.addColorStop(0, "#3a2a22"); mg.addColorStop(1, "#1a120e"); g.fillStyle = mg; g.fillRect(-400, 1300, 1900, 700);
  // el aro de luz naranja que avanza
  const ola = entra(tr(t, Tnaranja - 0.1, Tlabial + 0.1)), R = mez(0, 900, ola);
  if (ola > 0) {
    g.save(); g.globalCompositeOperation = "lighter";
    const rg = g.createRadialGradient(420, 1020, 0, 420, 1020, Math.max(1, R)); rg.addColorStop(0, "rgba(255,150,50,0.35)"); rg.addColorStop(0.92, "rgba(255,140,40,0.25)"); rg.addColorStop(1, "rgba(255,140,40,0)");
    g.fillStyle = rg; g.fillRect(-400, -400, 1900, 2800);
    g.strokeStyle = `rgba(255,190,100,${0.6 * (1 - ola * 0.6)})`; g.lineWidth = 8; g.beginPath(); g.ellipse(420, 1020, R, R, 0, 0, Math.PI * 1.98); g.stroke();
    g.restore();
  }
  vela(g, 420, 1380, 1.9 * mez(1, 1.05, su(tr(t, Tnaranja - 0.1, Tnaranja + 0.3))), t, 3, 1 + 0.4 * su(tr(t, Tnaranja - 0.1, Tnaranja + 0.3)));
  // el labial: rosa hasta que lo alcanza la luz
  const lx = 760, ly = 1420, alcanza = su(tr(t, Tlabial - 0.25, Tlabial + 0.35));
  const col = `${Math.round(mez(226, 232, alcanza))},${Math.round(mez(74, 120, alcanza))},${Math.round(mez(128, 60, alcanza))}`;
  labial(g, lx, ly, 0.9, col);
  g.restore();
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,170,80", 0.15);
  marca(g);
}
