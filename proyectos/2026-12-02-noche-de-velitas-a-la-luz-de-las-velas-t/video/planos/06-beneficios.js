// «Y además hidrata, dura y le da volumen a sus labios.»
// Sus labios de cerca, a la luz de las velas (con el rosa del gloss). Una sola cámara:
// - «hidrata»: una gota de agua cae, toca el labio y se absorbe con una onda; el brillo se aviva.
// - «Dura»: un aro dorado da la vuelta alrededor de la boca mientras pasan luces (el tiempo pasa) y el brillo sigue.
// - «volumen»: los labios se inflan un poco; destello en «llenos».
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { destello } from "#piezas/gloss-luz.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, oscuridad } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, sale, pulso } = k;
const f7 = v.frase(7);
const T0 = f7.inicio, Thidrata = f7.t("hidrata"), Tdura = f7.t("dura"), Trato = f7.t("volumen") - 0.25, Tvolumen = f7.t("volumen"), Tllenos = f7.t("labios"), Tfin = v.frase(8).inicio;
export const desde = (vv) => vv.frase(7).inicio;
const Ttoca = Thidrata + 0.25;
export const momentos = { toca: Ttoca, dura: Tdura, volumen: Tvolumen, llenos: Tllenos };
const BOCA = [540, 1295];

export function dibuja(g, t) {
  const Z = mez(2.6, 2.2, su(tr(t, Tdura - 0.3, Tdura + 0.4))) * mez(1, 1.12, su(tr(t, Tvolumen - 0.2, Tllenos))), cy = BOCA[1];
  const vol = su(tr(t, Tvolumen - 0.15, Tvolumen + 0.5));
  oscuridad(g, t, 0.6, 540, 1000);
  vista(g, Z, 540, cy);
  chicaFrente(g, t, { gloss: 1, labial: ["#e0558f", "#b8336b"] });
  // los labios se inflan: una copia de la boca, más grande, encima
  if (vol > 0.01) {
    g.save(); g.beginPath(); g.ellipse(BOCA[0], BOCA[1], 150, 72, 0, 0, Math.PI * 1.98); g.clip();
    g.translate(BOCA[0], BOCA[1]); const s = 1 + 0.12 * vol; g.scale(s, 1 + 0.18 * vol); g.translate(-BOCA[0], -BOCA[1]);
    chicaFrente(g, t, { gloss: 1 });
    g.restore();
  }
  // la gota de agua
  const gx = 590, gy1 = 1300;
  if (t < Ttoca) {
    const gy = mez(1000, gy1, sale(tr(t, T0 - 0.1, Ttoca))), r = 16;
    const gg = g.createRadialGradient(gx - 4, gy - 5, 1, gx, gy, r * 1.5); gg.addColorStop(0, "rgba(255,255,255,0.95)"); gg.addColorStop(0.45, "rgba(170,220,255,0.75)"); gg.addColorStop(1, "rgba(90,160,230,0.5)");
    g.fillStyle = gg; g.beginPath(); g.moveTo(gx, gy - r * 2.3); g.quadraticCurveTo(gx + r * 1.15, gy - r * 0.2, gx, gy + r); g.quadraticCurveTo(gx - r * 1.15, gy - r * 0.2, gx, gy - r * 2.3); g.fill();
  } else {
    const u = tr(t, Ttoca, Ttoca + 0.8);
    if (u < 1) { g.save(); g.globalCompositeOperation = "lighter"; g.strokeStyle = `rgba(190,230,255,${0.85 * (1 - u)})`; g.lineWidth = 4 * (1 - u) + 1; g.beginPath(); g.ellipse(gx, gy1, 12 + 110 * entra(u), 4 + 26 * entra(u), 0, 0, Math.PI * 1.98); g.stroke(); g.restore(); }
  }
  // el aro dorado de «dura»
  const aro = su(tr(t, Tdura - 0.1, Trato)), apaga = 1 - su(tr(t, Trato + 0.1, Tvolumen - 0.1));
  if (aro > 0.03 && apaga > 0.01) {
    const a0 = -Math.PI / 2, a1 = a0 + Math.PI * 1.98 * aro;
    g.save(); g.globalAlpha *= apaga; g.globalCompositeOperation = "lighter"; g.strokeStyle = "rgba(255,214,130,0.95)"; g.lineWidth = 5; g.lineCap = "round"; g.shadowColor = "rgba(255,200,110,0.9)"; g.shadowBlur = 16;
    g.beginPath(); g.ellipse(BOCA[0], BOCA[1] + 5, 175, 95, 0, a0, a1); g.stroke();
    k.brillo(g, BOCA[0] + 175 * Math.cos(a1), BOCA[1] + 5 + 95 * Math.sin(a1), 70, "255,220,150", 0.9);
    g.restore();
  }
  sinVista(g);
  { const ti = 0.92 + 0.08 * Math.sin(t * 11); g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.45; g.fillStyle = `rgb(255,${Math.round(190 * ti)},${Math.round(130 * ti)})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  // «Dura»: luces de la calle que pasan (el tiempo pasa) y el brillo sigue
  const pasan = su(tr(t, Tdura, Tdura + 0.3)) * (1 - su(tr(t, Trato, Tvolumen)));
  if (pasan > 0.01) { const u = ((t - Tdura) % 0.9) / 0.9, x = mez(1500, -500, u); g.save(); g.globalCompositeOperation = "lighter"; g.translate(x, 960); g.rotate(-0.35); const gr = g.createLinearGradient(-240, 0, 240, 0); gr.addColorStop(0, "rgba(255,170,80,0)"); gr.addColorStop(0.5, `rgba(255,170,80,${0.3 * pasan})`); gr.addColorStop(1, "rgba(255,170,80,0)"); g.fillStyle = gr; g.fillRect(-240, -1400, 480, 2800); g.restore(); }
  destello(g, (520 - 540) * Z + 540, 960 + 20 * Z, pulso(t, Ttoca + 0.15, 0.2), 300);
  destello(g, (600 - 540) * Z + 540, 960 + 25 * Z, pulso(t, Tllenos + 0.15, 0.2), 340);
  velo(g, 0.45);
  marca(g);
}
