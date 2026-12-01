// «Y además hidrata, dura y le da volumen a sus labios, aunque baile toda la noche.»
// Ella de frente en la pista, con el gloss puesto; la cámara empieza en sus labios. Una sola cámara:
// - «hidrata»: una gota de agua cae, toca el labio y se absorbe con una onda.
// - «dura»: un aro dorado da la vuelta alrededor de la boca.
// - «volumen»: los labios se inflan un poco; destello.
// - «baile»: la cámara se aleja y se la ve bailando entre las luces, con los labios aún brillando.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { destello } from "#piezas/gloss-luz.js";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { velo, marca, pista, haces } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, sale, pulso } = k;
const f9 = v.frase(9);
const T0 = f9.inicio, Thidrata = f9.t("hidrata"), Tdura = f9.t("dura"), Tvolumen = f9.t("volumen"), Tlabios = f9.t("labios"), Tbaile = f9.t("baile"), Tnoche = f9.t("noche");
export const desde = (vv) => vv.frase(9).inicio;
const Ttoca = Thidrata + 0.2;
export const momentos = { toca: Ttoca, dura: Tdura, volumen: Tvolumen, baile: Tbaile };
const BOCA = [540, 1295];

export function dibuja(g, t) {
  const lejos = su(tr(t, f9.t("aunque") - 0.1, Tbaile + 0.5));
  const Z = mez(2.3 * mez(1, 1.08, su(tr(t, Tvolumen - 0.2, Tlabios))), 0.95, lejos);
  const Tfin = v.frase(10).inicio, para = 1 - su(tr(t, Tfin - 0.4, Tfin - 0.12));
  const baila = mez(0.15, 1, lejos) * para, dx = Math.sin(t * 5.2) * 34 * baila, dy = Math.abs(Math.sin(t * 5.2)) * -18 * baila;
  const cy = mez(BOCA[1], 1080, lejos);
  vista(g, 1, 540, 960);
  g.save(); g.translate(540, 960); g.scale(Z, Z); g.translate(-540, -cy);
  pista(g, t);
  g.save(); g.translate(dx, dy); g.rotate(Math.sin(t * 5.2) * 0.02 * baila);
  chicaFrente(g, t, { gloss: 1, cierra: pulso(t, Tnoche + 0.1, 0.08) });
  // los labios se inflan: una copia de la boca, más grande, encima
  const vol = su(tr(t, Tvolumen - 0.15, Tvolumen + 0.45));
  if (vol > 0.01) {
    g.save(); g.beginPath(); g.ellipse(BOCA[0], BOCA[1], 150, 72, 0, 0, Math.PI * 1.98); g.clip();
    g.translate(BOCA[0], BOCA[1]); g.scale(1 + 0.12 * vol, 1 + 0.18 * vol); g.translate(-BOCA[0], -BOCA[1]);
    chicaFrente(g, t, { gloss: 1 });
    g.restore();
  }
  // la gota de agua
  const gx = 590, gy1 = 1300;
  if (t < Ttoca) {
    const gy = mez(1050, gy1, sale(tr(t, T0, Ttoca))), r = 16;
    const gg = g.createRadialGradient(gx - 4, gy - 5, 1, gx, gy, r * 1.5); gg.addColorStop(0, "rgba(255,255,255,0.95)"); gg.addColorStop(0.45, "rgba(170,220,255,0.75)"); gg.addColorStop(1, "rgba(90,160,230,0.5)");
    g.fillStyle = gg; g.beginPath(); g.moveTo(gx, gy - r * 2.3); g.quadraticCurveTo(gx + r * 1.15, gy - r * 0.2, gx, gy + r); g.quadraticCurveTo(gx - r * 1.15, gy - r * 0.2, gx, gy - r * 2.3); g.fill();
  } else {
    const u = tr(t, Ttoca, Ttoca + 0.7);
    if (u < 1) { g.save(); g.globalCompositeOperation = "lighter"; g.strokeStyle = `rgba(190,230,255,${0.85 * (1 - u)})`; g.lineWidth = 4 * (1 - u) + 1; g.beginPath(); g.ellipse(gx, gy1, 12 + 110 * entra(u), 4 + 26 * entra(u), 0, 0, Math.PI * 1.98); g.stroke(); g.restore(); }
  }
  // el aro dorado de «dura»
  const aro = su(tr(t, Tdura - 0.1, Tdura + 0.55)), apaga = 1 - su(tr(t, Tdura + 0.6, Tvolumen - 0.05));
  if (aro > 0.03 && apaga > 0.01) {
    const a0 = -Math.PI / 2, a1 = a0 + Math.PI * 1.98 * aro;
    g.save(); g.globalAlpha *= apaga; g.globalCompositeOperation = "lighter"; g.strokeStyle = "rgba(255,214,130,0.95)"; g.lineWidth = 5; g.lineCap = "round"; g.shadowColor = "rgba(255,200,110,0.9)"; g.shadowBlur = 16;
    g.beginPath(); g.ellipse(BOCA[0], BOCA[1] + 5, 175, 95, 0, a0, a1); g.stroke();
    k.brillo(g, BOCA[0] + 175 * Math.cos(a1), BOCA[1] + 5 + 95 * Math.sin(a1), 70, "255,220,150", 0.9);
    g.restore();
  }
  // el brillo de sus labios, siempre encendido
  g.save(); g.globalCompositeOperation = "lighter"; const lb = g.createRadialGradient(BOCA[0], BOCA[1], 5, BOCA[0], BOCA[1], 170);
  lb.addColorStop(0, `rgba(255,170,210,${0.18 + 0.1 * lejos})`); lb.addColorStop(1, "rgba(255,120,180,0)"); g.fillStyle = lb; g.fillRect(BOCA[0] - 200, BOCA[1] - 200, 400, 400); g.restore();
  g.restore();
  g.restore();
  sinVista(g);
  haces(g, t, mez(0.35, 0.8, lejos));
  const P = (x, y) => [(x + dx - 540) * Z + 540, (y + dy - cy) * Z + 960];
  destello(g, ...P(520, 1280), pulso(t, Ttoca + 0.15, 0.2), 300);
  destello(g, ...P(600, 1285), pulso(t, Tlabios + 0.1, 0.2), 340);
  destello(g, ...P(500, 1300), pulso(t, Tnoche + 0.1, 0.2), 260);
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,120,200", 0.15);
  marca(g);
}
