// «Se te secan, te los lames otra vez… y el círculo vuelve a empezar.»
// Los labios, secos. Una sola cámara:
// - «secan»: se ven agrietados. «lames otra vez»: la lengua pasa y brillan; se secan otra vez enseguida.
// - «círculo»: una flecha en círculo aparece alrededor de la boca y gira; el ciclo (lamer, brillar, secarse) se repite
//   más rápido y cada vuelta los deja un poco más agrietados.
import * as k from "#kit";
import { v } from "#voz";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca, piel, labios, lengua } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra } = k;
const f5 = v.frase(5);
const T0 = f5.inicio, Tsecan = f5.t("secan"), Tlames = f5.t("lames"), Tcirculo = f5.t("circulo"), Tempezar = f5.t("empezar"), Tfin = v.frase(6).inicio;
export const desde = (vv) => vv.frase(5).inicio;
// las pasadas de la lengua: la primera en «lames»; luego, más rápidas, desde «círculo»
const PASADAS = [Tlames - 0.25, Tcirculo + 0.2, Tcirculo + 0.95];
export const momentos = { secan: Tsecan, pasadas: PASADAS, circulo: Tcirculo };

export function dibuja(g, t) {
  // el brillo de cada pasada dura un momento y se va
  let moja = 0, pasa = -1, durP = 0.55;
  PASADAS.forEach((p, i) => { const d = i === 0 ? 0.6 : 0.4; const u = tr(t, p, p + d); if (u > 0 && u < 1) { pasa = u; durP = d; } moja = Math.max(moja, su(tr(t, p, p + d * 0.8)) * (1 - su(tr(t, p + d, p + d + (i === 0 ? 0.6 : 0.35))))); });
  const vueltas = PASADAS.filter((p) => t > p + 0.5).length;
  const seco = Math.min(1, 0.75 + 0.08 * vueltas);
  const Z = mez(1.05, 0.95, su(tr(t, Tcirculo - 0.3, Tcirculo + 0.3)));
  g.save(); g.translate(540, 1100); g.scale(Z, Z); g.translate(-540, -1100);
  piel(g, t);
  labios(g, 540, 1100, 760, { seco: seco * (1 - 0.7 * moja), gloss: 0.7 * moja, t });
  if (pasa > 0 && pasa < 1) { const u = su(pasa); lengua(g, mez(330, 750, u), 1110, 1.2 * Math.sin(Math.min(1, pasa * 4) * Math.PI / 2) * Math.sin(Math.min(1, (1 - pasa) * 4) * Math.PI / 2)); }
  // la flecha en círculo
  const fl = su(tr(t, Tcirculo - 0.15, Tcirculo + 0.35));
  if (fl > 0.03) {
    const giro = (t - Tcirculo) * 2.4, a0 = giro, a1 = giro + Math.PI * 1.7 * fl, rx = 470, ry = 300;
    g.save(); g.strokeStyle = "#ff4d7a"; g.lineWidth = 16; g.lineCap = "round"; g.shadowColor = "rgba(255,60,120,0.7)"; g.shadowBlur = 18;
    g.beginPath(); g.ellipse(540, 1100, rx, ry, 0, a0, a1); g.stroke();
    const hx = 540 + rx * Math.cos(a1), hy = 1100 + ry * Math.sin(a1), ta = Math.atan2(ry * Math.cos(a1), -rx * Math.sin(a1));
    g.fillStyle = "#ff4d7a"; g.translate(hx, hy); g.rotate(ta); g.beginPath(); g.moveTo(34, 0); g.lineTo(-18, -28); g.lineTo(-18, 28); g.closePath(); g.fill();
    g.restore();
  }
  g.restore();
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,150,170", 0.12);
  marca(g);
}
