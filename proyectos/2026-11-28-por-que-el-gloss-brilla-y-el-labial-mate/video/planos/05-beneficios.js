// «Y además hidrata, dura y le da volumen a tus labios.»
// Los labios gigantes, con gloss entero:
// - «hidrata»: una gota de agua cae, toca el labio y se absorbe con una onda.
// - «dura»: un aro dorado da la vuelta a los labios (el brillo sigue ahí).
// - «volumen»: los labios se inflan.
import * as k from "#kit";
import { v } from "#voz";
import { destello } from "#piezas/gloss-luz.js";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { labios, piel, velo, marca, CX, CY } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra, sale } = k;
const f8 = v.frase(8);
const T0 = f8.inicio, Thidrata = f8.t("hidrata"), Tdura = f8.t("dura"), Tvolumen = f8.t("volumen"), Tlabios = f8.t("labios"), Tfin = v.frase(9).inicio;
export const desde = (vv) => vv.frase(8).inicio;
const Ttoca = Thidrata + 0.15;
export const momentos = { toca: Ttoca, dura: Tdura, volumen: Tvolumen };

export function dibuja(g, t) {
  const Z = 1.22, cx = CX, cy = CY - 10;
  const vol = su(tr(t, Tvolumen - 0.2, Tvolumen + 0.45));
  vista(g, Z, cx, cy);
  piel(g, t);
  labios(g, t, { glIzq: 1, glDer: 1, vol, foco: 0.6, punto: 0.4 * pulso(t, Ttoca + 0.1, 0.3) });
  // la gota de agua: cae desde arriba y se absorbe en el labio de abajo
  const cae = tr(t, T0 - 0.1, Ttoca);
  const gx = CX + 60, gy0 = CY - 900, gy1 = CY + 110;
  if (t < Ttoca) {
    const gy = mez(gy0, gy1, sale(cae)), r = 34;
    const gg = g.createRadialGradient(gx - 10, gy - 12, 3, gx, gy, r * 1.5); gg.addColorStop(0, "rgba(255,255,255,0.95)"); gg.addColorStop(0.45, "rgba(170,220,255,0.75)"); gg.addColorStop(1, "rgba(90,160,230,0.5)");
    g.fillStyle = gg; g.beginPath(); g.moveTo(gx, gy - r * 2.3); g.quadraticCurveTo(gx + r * 1.15, gy - r * 0.2, gx, gy + r); g.quadraticCurveTo(gx - r * 1.15, gy - r * 0.2, gx, gy - r * 2.3); g.fill();
  } else {
    const u = tr(t, Ttoca, Ttoca + 0.7);
    if (u < 1) { g.save(); g.globalCompositeOperation = "lighter"; g.strokeStyle = `rgba(190,230,255,${0.8 * (1 - u)})`; g.lineWidth = 8 * (1 - u) + 2; g.beginPath(); g.ellipse(gx, gy1, 40 + 220 * entra(u), 12 + 50 * entra(u), 0, 0, Math.PI * 1.98); g.stroke(); g.restore(); }
  }
  // el aro dorado que da la vuelta («dura»)
  const aro = su(tr(t, Tdura - 0.15, Tvolumen - 0.1)), apaga = 1 - su(tr(t, Tlabios, Tfin - 0.2));
  if (aro > 0.03 && apaga > 0.01) {
    g.save(); g.globalAlpha *= apaga; g.globalCompositeOperation = "lighter";
    g.strokeStyle = "rgba(255,214,130,0.95)"; g.lineWidth = 12; g.lineCap = "round"; g.shadowColor = "rgba(255,200,110,0.9)"; g.shadowBlur = 30;
    const a0 = -Math.PI / 2, a1 = a0 + Math.PI * 1.98 * aro;
    g.beginPath(); g.ellipse(CX, CY + 20, 560, 340, 0, a0, a1); g.stroke();
    k.brillo(g, CX + 560 * Math.cos(a1), CY + 20 + 340 * Math.sin(a1), 140, "255,220,150", 0.9);
    g.restore();
  }
  sinVista(g);
  destello(g, (CX - 250 - cx) * Z + 540, (CY + 116 * (1 + 0.16 * vol) - cy) * Z + 960, pulso(t, Tvolumen + 0.3, 0.2), 300);
  velo(g, 0.4);
  golpeLuz(g, t, T0, "255,225,235", 0.25);
  marca(g);
}
