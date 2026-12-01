// «Porque en la oscuridad de la fiesta, nadie ve si el labial se le corrió.»
// La pista a oscuras: unos labios enormes en primer plano. Los haces de colores pasan y casi no se ven; en «labial»
// un haz se para encima y, en «corrió», se ve el labial corrido fuera del borde.
import * as k from "#kit";
import { v } from "#voz";
import { velo, f, NEON , marca } from "../mundo.js";
import { golpeLuz } from "#piezas/estudio.js";

export const desde = "porque";

const { suave: su, tramo: tr, mez } = k;
const f4 = f(4);
const T0 = f4.inicio, Tlabial = f4.t("labial"), Tcorrio = f4.t("corrio"), Tfin = v.frase(5).inicio;
export const momentos = { para: Tlabial - 0.05, corrio: Tcorrio };

// Los labios (unidades: el ancho de la boca es 2, centro en 0)
function labioArriba(g) {
  g.beginPath(); g.moveTo(-1, 0.02);
  g.bezierCurveTo(-0.78, -0.12, -0.45, -0.36, -0.22, -0.38);
  g.bezierCurveTo(-0.12, -0.39, -0.05, -0.3, 0, -0.27);
  g.bezierCurveTo(0.05, -0.3, 0.12, -0.39, 0.22, -0.38);
  g.bezierCurveTo(0.45, -0.36, 0.78, -0.12, 1, 0.02);
  g.bezierCurveTo(0.7, 0.0, 0.35, -0.04, 0.12, 0.0);
  g.bezierCurveTo(0.05, 0.02, -0.05, 0.02, -0.12, 0.0);
  g.bezierCurveTo(-0.35, -0.04, -0.7, 0.0, -1, 0.02);
  g.closePath();
}
function labioAbajo(g) {
  g.beginPath(); g.moveTo(-1, 0.02);
  g.bezierCurveTo(-0.7, -0.02, -0.35, -0.03, 0, -0.02);
  g.bezierCurveTo(0.35, -0.03, 0.7, -0.02, 1, 0.02);
  g.bezierCurveTo(0.8, 0.3, 0.45, 0.5, 0, 0.5);
  g.bezierCurveTo(-0.45, 0.5, -0.8, 0.3, -1, 0.02);
  g.closePath();
}
// la mancha: el labial corrido fuera del borde, por la comisura derecha y bajo el labio
function mancha(g) {
  g.beginPath(); g.moveTo(0.82, -0.05);
  g.bezierCurveTo(1.0, -0.2, 1.24, -0.12, 1.3, 0.04);
  g.bezierCurveTo(1.36, 0.2, 1.26, 0.36, 1.12, 0.4);
  g.bezierCurveTo(1.0, 0.5, 0.8, 0.66, 0.6, 0.7);
  g.bezierCurveTo(0.46, 0.74, 0.4, 0.66, 0.5, 0.58);
  g.bezierCurveTo(0.7, 0.45, 0.86, 0.25, 0.82, -0.05);
  g.closePath();
}

function boca(g, t) {
  // piel, labios con su volumen y su brillo, y la mancha
  const piel = g.createRadialGradient(540, 1050, 100, 540, 1050, 1100);
  piel.addColorStop(0, "#c98f6a"); piel.addColorStop(1, "#5a3422");
  g.fillStyle = piel; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 1060); g.scale(430, 430);
  const rojo = g.createLinearGradient(0, -0.4, 0, 0.5);
  rojo.addColorStop(0, "#b3123f"); rojo.addColorStop(0.5, "#8e0c31"); rojo.addColorStop(1, "#c0204b");
  g.fillStyle = "rgba(176,22,64,0.9)"; mancha(g); g.fill(); g.fillStyle = "rgba(176,22,64,0.35)"; g.save(); g.translate(0.06, 0.03); g.scale(1.08, 1.08); mancha(g); g.fill(); g.restore();
  g.fillStyle = rojo; labioArriba(g); g.fill(); labioAbajo(g); g.fill();
  // la línea de la boca, oscura
  g.strokeStyle = "rgba(40,0,12,0.9)"; g.lineWidth = 0.03; g.beginPath(); g.moveTo(-0.98, 0.02);
  g.bezierCurveTo(-0.6, 0.02, -0.3, -0.02, 0, 0.03); g.bezierCurveTo(0.3, -0.02, 0.6, 0.02, 0.98, 0.02); g.stroke();
  // el volumen: sombra bajo el labio y brillos
  g.save(); labioAbajo(g); g.clip();
  const sb = g.createLinearGradient(0, 0.05, 0, 0.5); sb.addColorStop(0, "rgba(60,0,20,0.5)"); sb.addColorStop(0.4, "rgba(0,0,0,0)"); sb.addColorStop(1, "rgba(60,0,20,0.4)");
  g.fillStyle = sb; g.fillRect(-1, 0, 2, 0.6);
  g.fillStyle = "rgba(255,190,200,0.25)"; g.beginPath(); g.ellipse(-0.15, 0.24, 0.28, 0.07, -0.05, 0, Math.PI * 1.98); g.fill();
  g.restore();
  g.save(); labioArriba(g); g.clip();
  g.fillStyle = "rgba(255,190,200,0.18)"; g.beginPath(); g.ellipse(-0.3, -0.2, 0.22, 0.05, -0.3, 0, Math.PI * 1.98); g.fill();
  g.restore();
  g.restore();
}

// La oscuridad: todo negro salvo lo que toca un haz. El haz va de lado a lado y, en «labial», se para encima.
const oscuro = k.lienzo(1080, 1920);
function haz(t) {
  // x del haz y su color
  const libre = [[T0, -500], [T0 + 1.1, 1500], [T0 + 1.15, -500], [Tlabial - 0.3, 600]];
  const para = su(tr(t, Tlabial - 0.35, Tlabial + 0.1));
  let x;
  if (t < T0 + 1.1) x = mez(-500, 1600, tr(t, T0, T0 + 1.1));
  else if (t < T0 + 2.2) x = mez(1600, -500, tr(t, T0 + 1.1, T0 + 2.2));
  else x = mez(-500, 860, k.entra(tr(t, T0 + 2.2, Tlabial + 0.1)));
  x = mez(x, 860, para);
  const c = t < T0 + 1.1 ? NEON[1] : t < T0 + 2.2 ? NEON[2] : NEON[3];
  const ancho = mez(260, 600, para);
  return { x, c, ancho, al: mez(0.75, 1, para) };
}

export function dibuja(g, t) {
  const z = mez(1, 1.08, su(tr(t, T0, Tfin)));
  g.save(); g.translate(540, 1060); g.scale(z, z); g.translate(-540, -1060);
  boca(g, t);
  g.restore();
  // la oscuridad encima, con el hueco del haz
  const o = oscuro.getContext("2d");
  o.globalCompositeOperation = "source-over"; o.clearRect(0, 0, 1080, 1920);
  o.fillStyle = "rgba(6,3,12,0.97)"; o.fillRect(0, 0, 1080, 1920);
  const h = haz(t);
  o.globalCompositeOperation = "destination-out";
  const gr = o.createLinearGradient(h.x - h.ancho, 0, h.x + h.ancho, 0);
  gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(0.5, `rgba(0,0,0,${0.9 * h.al})`); gr.addColorStop(1, "rgba(0,0,0,0)");
  o.fillStyle = gr; o.save(); o.translate(h.x, 0); o.transform(1, 0, -0.25, 1, 0, 0); o.translate(-h.x, 0); o.fillRect(-800, 0, 2700, 1920); o.restore();
  g.drawImage(oscuro, 0, 0);
  // el color del haz, sumado
  g.save(); g.globalCompositeOperation = "lighter";
  const cg = g.createLinearGradient(h.x - h.ancho, 0, h.x + h.ancho, 0);
  cg.addColorStop(0, `rgba(${h.c},0)`); cg.addColorStop(0.5, `rgba(${h.c},${0.22 * h.al})`); cg.addColorStop(1, `rgba(${h.c},0)`);
  g.fillStyle = cg; g.translate(h.x, 0); g.transform(1, 0, -0.25, 1, 0, 0); g.translate(-h.x, 0); g.fillRect(-800, 0, 2700, 1920);
  g.restore();
  // «corrió»: un círculo marca la mancha
  const circulo = su(tr(t, Tcorrio + 0.05, Tcorrio + 0.45));
  if (circulo > 0.02) {
    g.save(); g.strokeStyle = "rgba(255,255,255,0.95)"; g.lineWidth = 10; g.lineCap = "round";
    g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 12;
    g.beginPath(); g.ellipse(540 + 0.92 * 430 * z, 1060 + 0.3 * 430 * z, 175, 175, -0.4, -1.2, -1.2 + Math.PI * 1.98 * circulo); g.stroke();
    g.restore();
  }
  velo(g, 0.3);
  golpeLuz(g, t, T0, "170,80,255", 0.25);
  marca(g);
}
