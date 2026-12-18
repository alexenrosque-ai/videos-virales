// «Envíaselo a tu amiga que deja el labial en cada vaso.»
// La mesa del comedor: un vaso de jugo. «labial»: en el borde del vaso aparece la marca roja de unos labios;
// «cada vaso»: otro vaso al lado, también marcado.
import * as k from "#kit";
import { v } from "#voz";
import { velo, marca, comedor, ROJO } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra } = k;
const f = v.frase(10);
const T0 = f.inicio, Tamiga = f.t("amiga"), Tlabial = f.t("labial"), Tcada = f.t("cada"), Tvaso = f.t("vaso");
export const desde = (vv) => vv.frase(10).inicio;
export const momentos = { amiga: Tamiga, labial: Tlabial, vaso: Tvaso };

function vaso(g, x, y, s, huella, jugo = "#f39a2b") {
  g.save(); g.translate(x, y); g.scale(s, s);
  // jugo
  g.fillStyle = jugo; g.beginPath(); g.moveTo(-118, -200); g.lineTo(118, -200); g.lineTo(100, 250); g.lineTo(-100, 250); g.closePath(); g.fill();
  g.fillStyle = "rgba(255,255,255,0.25)"; g.beginPath(); g.ellipse(0, -200, 118, 18, 0, 0, 7); g.fill();
  // vidrio
  g.strokeStyle = "rgba(235,245,255,0.85)"; g.lineWidth = 8; g.beginPath(); g.moveTo(-140, -330); g.lineTo(-110, 260); g.quadraticCurveTo(0, 285, 110, 260); g.lineTo(140, -330); g.stroke();
  g.beginPath(); g.ellipse(0, -330, 140, 24, 0, 0, 7); g.stroke();
  g.fillStyle = "rgba(255,255,255,0.18)"; g.fillRect(-120, -310, 26, 540);
  if (huella > 0) { // la marca de labial en el borde
    g.globalAlpha = Math.min(1, huella); g.fillStyle = ROJO[0];
    g.beginPath(); g.moveTo(-100, -300); g.bezierCurveTo(-80, -335, -45, -345, -25, -335); g.bezierCurveTo(-12, -342, 5, -345, 20, -340); g.bezierCurveTo(45, -342, 70, -330, 80, -300);
    g.bezierCurveTo(55, -280, 20, -272, -10, -274); g.bezierCurveTo(-45, -272, -80, -282, -100, -300); g.closePath(); g.fill();
    g.strokeStyle = "rgba(255,255,255,0.35)"; g.lineWidth = 3; for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(-70 + i * 22, -330); g.lineTo(-66 + i * 22, -280); g.stroke(); }
  }
  g.restore();
}

export function dibuja(g, t) {
  comedor(g, t);
  // la mesa
  g.fillStyle = "#5a2f1a"; g.fillRect(0, 1450, 1080, 470);
  g.fillStyle = "#e9dcc8"; g.beginPath(); g.moveTo(0, 1450); g.lineTo(1080, 1450); g.lineTo(1080, 1520); g.lineTo(0, 1520); g.closePath(); g.fill();
  const e = entra(tr(t, T0 - 0.05, T0 + 0.5)), z = mez(1.0, 1.06, su(tr(t, T0, Tvaso + 0.5)));
  vaso(g, 360, mez(1500, 1180, e) * z, 1.25 * z, su(tr(t, Tlabial - 0.05, Tlabial + 0.25)));
  const o = entra(tr(t, Tcada - 0.2, Tcada + 0.3));
  if (o > 0) vaso(g, mez(1300, 760, o), 1240, 0.95, su(tr(t, Tvaso - 0.05, Tvaso + 0.25)), "#c33a62");
  const p = su(tr(t, Tvaso, Tvaso + 0.2));
  if (p > 0.01) k.pastilla(g, 540, 1680, "en cada vaso", "", "255,90,110", p, 66);
  velo(g, 0.45);
  marca(g, 0.25);
}
