// «Pero el lip gloss de Innata es liso, como un espejo: te devuelve el flash en un punto de luz.»
// La misma lupa, ahora con el gloss: la capa es lisa y brillante. Una sola cámara:
// - «gloss de Innata»: el gloss cae sobre los picos y los cubre; «liso»: la superficie queda lisa como un espejo.
// - «devuelve el flash»: los rayos bajan y vuelven todos juntos hacia arriba, a la cámara.
// - «punto de luz»: la cámara sale de la lupa a los labios con gloss, y se enciende el punto de luz.
import * as k from "#kit";
import { v } from "#voz";
import { destello } from "#piezas/gloss-luz.js";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { labios, piel, velo, marca, CX, CY } from "../mundo.js";

const { suave: su, tramo: tr, mez } = k;
const f6 = v.frase(6);
const T0 = f6.inicio, Tgloss = f6.t("gloss"), Tliso = f6.t("liso"), Tespejo = f6.t("espejo"), Tdevuelve = f6.t("devuelve"), Tflash = f6.t("flash"), Tpunto = f6.t("punto"), Tfin = v.frase(7).inicio;
export const desde = (vv) => vv.frase(6).inicio;
export const momentos = { gloss: Tgloss, liso: Tliso, devuelve: Tdevuelve, punto: Tpunto };
const SY = 1180;
const az = k.azar(12), PICOS = Array.from({ length: 23 }, (_, i) => ({ x: -20 + i * 50, h: 30 + az() * 70 }));
const RX = [300, 400, 500, 600, 700, 800];

function lupa(g, t) {
  const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#1a0f22"); bg.addColorStop(1, "#0b060f");
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  // los picos del labio, debajo
  g.beginPath(); g.moveTo(-40, 1920); g.lineTo(-40, SY + 60); for (const p of PICOS) { g.lineTo(p.x, SY + 60 - p.h); g.lineTo(p.x + 25, SY + 70); } g.lineTo(1120, SY + 60); g.lineTo(1120, 1920); g.closePath();
  g.fillStyle = "#b03d64"; g.fill();
  // el gloss: cae y llena los huecos hasta quedar liso
  const cae = su(tr(t, Tgloss - 0.2, Tliso + 0.2)), y = mez(SY - 400, SY - 20, cae);
  g.save(); g.globalAlpha = Math.min(1, cae * 2);
  const gg = g.createLinearGradient(0, y, 0, y + 160); gg.addColorStop(0, "rgba(255,190,220,0.85)"); gg.addColorStop(1, "rgba(230,110,160,0.55)");
  g.fillStyle = gg; g.beginPath(); g.moveTo(-40, y + 160 * (1 - cae)); g.lineTo(-40, y); for (let x = -40; x <= 1120; x += 40) g.lineTo(x, y + Math.sin(x * 0.02 + t * 3) * 14 * (1 - su(tr(t, Tliso - 0.1, Tliso + 0.3)))); g.lineTo(1120, SY + 140); g.lineTo(-40, SY + 140); g.closePath(); g.fill();
  g.restore();
  // el espejo: reflejo blanco a lo largo de la superficie
  const es = su(tr(t, Tespejo - 0.1, Tespejo + 0.3));
  if (es > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; const x = mez(-200, 1300, tr(t, Tespejo - 0.1, Tespejo + 0.7)); const rg = g.createLinearGradient(x - 200, 0, x + 200, 0); rg.addColorStop(0, "rgba(255,255,255,0)"); rg.addColorStop(0.5, `rgba(255,255,255,${0.7 * es})`); rg.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = rg; g.fillRect(0, SY - 30, 1080, 22); g.restore(); }
  // los rayos: bajan y vuelven todos juntos a la cámara
  const baja = tr(t, Tdevuelve - 0.45, Tdevuelve + 0.05), sube = tr(t, Tdevuelve + 0.05, Tflash + 0.3);
  if (baja > 0) {
    g.save(); g.lineCap = "round"; g.strokeStyle = "rgba(255,250,225,0.9)"; g.lineWidth = 7;
    for (const x of RX) {
      const yb = mez(640, SY - 20, Math.min(1, baja)); g.beginPath(); g.moveTo(x, 640); g.lineTo(x, yb); g.stroke();
      if (sube > 0) { const ex = mez(x, 540, sube * 0.85), ey = mez(SY - 20, 700, su(sube)); g.beginPath(); g.moveTo(x, SY - 20); g.lineTo(ex, ey); g.stroke(); }
    }
    g.restore();
  }
  const fon = su(tr(t, Tdevuelve - 0.5, Tdevuelve - 0.3)), vuelve = su(tr(t, Tflash - 0.1, Tflash + 0.3));
  g.save(); g.fillStyle = "#1c1d22"; k.redondo(g, 470, 560, 140, 90, 22); g.fill(); g.fillStyle = `rgba(255,250,220,${0.4 + 0.6 * fon})`; g.beginPath(); g.arc(540, 605, 20, 0, Math.PI * 1.98); g.fill(); g.restore();
  k.brillo(g, 540, 640, 520, "255,255,250", 0.4 * fon + 0.6 * vuelve);
  const l = su(tr(t, Tliso - 0.05, Tliso + 0.25)) * (1 - su(tr(t, Tdevuelve - 0.3, Tdevuelve)));
  if (l > 0.01) k.pastilla(g, 540, 1420, "liso", "", "255,214,240", l, 66);
}

export function dibuja(g, t) {
  const sale = su(tr(t, Tpunto - 0.6, Tpunto - 0.1));
  if (sale < 1) { lupa(g, t); }
  if (sale > 0) {
    g.save(); g.globalAlpha = sale;
    vista(g, mez(1.3, 0.95, sale), 540, 1000);
    piel(g, t, 1);
    labios(g, t, { glIzq: 1, glDer: 1, foco: 1, punto: su(tr(t, Tpunto - 0.1, Tpunto + 0.3)), luz: 1 });
    sinVista(g); g.restore();
    destello(g, 540 + 170 * 0.95 - 60, 1000 + (CY + 116 - 1000) * 0.95, k.pulso(t, Tpunto + 0.15, 0.25), 420);
    const p = su(tr(t, Tpunto, Tpunto + 0.25));
    if (p > 0.01) k.pastilla(g, 540, 1560, "un punto de luz", "", "255,214,240", p, 62);
  }
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,190,220", 0.12);
  marca(g);
}
