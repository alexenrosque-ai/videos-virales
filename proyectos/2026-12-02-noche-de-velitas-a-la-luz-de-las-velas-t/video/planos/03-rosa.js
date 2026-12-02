// «Ese rosa que te pusiste, a la luz de las velas, se ve apagado y anaranjado.»
// Ella de frente, de cerca, con su labial rosa. Una sola cámara:
// - «rosa»: sus labios rosas, vivos; una muestra de color rosa aparece a un lado.
// - «velas»: la luz de las velas le baña la cara (naranja que tiembla) y la cámara baja a la boca.
// - «apagado»: el rosa de sus labios se apaga; «anaranjado»: la muestra se parte en dos: rosa / anaranjado.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { velo, marca } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra } = k;
const f3 = v.frase(3);
const T0 = f3.inicio, Trosa = f3.t("rosa"), Tvelas = f3.t("velas"), Tapagado = f3.t("apagado"), Tanaranjado = f3.t("anaranjado"), Tfin = v.frase(4).inicio;
export const desde = (vv) => vv.frase(3).inicio;
export const momentos = { rosa: Trosa, velas: Tvelas, apagado: Tapagado, anaranjado: Tanaranjado };

function muestra(g, x, y, r, color, texto, al) {
  if (al <= 0.01) return;
  g.save(); g.globalAlpha *= al;
  g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 20; g.fillStyle = `rgb(${color})`; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 1.98); g.fill();
  g.shadowBlur = 0; g.strokeStyle = "rgba(255,255,255,0.9)"; g.lineWidth = 6; g.stroke();
  g.font = "800 34px Figtree"; g.textAlign = "center"; g.fillStyle = "#fff"; g.shadowColor = "rgba(0,0,0,0.8)"; g.shadowBlur = 8; g.fillText(texto, x, y + r + 46);
  g.restore();
}

export function dibuja(g, t) {
  const luz = su(tr(t, Tvelas - 0.3, Tvelas + 0.4)), apaga = su(tr(t, Tapagado - 0.1, Tanaranjado + 0.3));
  const Z = mez(1.15, 1.6, su(tr(t, Tvelas - 0.2, Tapagado + 0.2))), cy = mez(1150, 1270, su(tr(t, Tvelas - 0.2, Tapagado + 0.2)));
  g.fillStyle = "#120806"; g.fillRect(0, 0, 1080, 1920);
  vista(g, Z, 540, cy);
  const lab = [`rgb(${Math.round(mez(228, 196, apaga))},${Math.round(mez(84, 104, apaga))},${Math.round(mez(140, 92, apaga))})`, `rgb(${Math.round(mez(186, 160, apaga))},${Math.round(mez(52, 76, apaga))},${Math.round(mez(104, 66, apaga))})`];
  chicaFrente(g, t, { labial: lab });
  sinVista(g);
  // la luz de las velas: naranja que tiembla
  if (luz > 0.01) {
    const tiembla = 0.9 + 0.1 * Math.sin(t * 11) + 0.05 * Math.sin(t * 27);
    g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = luz; g.fillStyle = `rgb(255,${Math.round(175 * tiembla)},${Math.round(95 * tiembla)})`; g.fillRect(0, 0, 1080, 1920); g.restore();
    g.save(); g.globalCompositeOperation = "lighter"; const rg = g.createRadialGradient(150, 1700, 20, 150, 1700, 1100); rg.addColorStop(0, `rgba(255,150,50,${0.3 * luz * tiembla})`); rg.addColorStop(1, "rgba(255,120,30,0)"); g.fillStyle = rg; g.fillRect(0, 0, 1080, 1920); g.restore();
  }
  // las muestras de color
  muestra(g, 130, 1130, 72, "228,84,140", "tu rosa", entra(tr(t, Trosa - 0.1, Trosa + 0.3)));
  muestra(g, 950, 1130, 72, "200,110,80", "con velas", entra(tr(t, Tanaranjado - 0.2, Tanaranjado + 0.2)));
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,150,200", 0.12);
  marca(g);
}
