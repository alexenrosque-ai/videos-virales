// «El espejo retrovisor es del taxista.»
// El parabrisas de noche, con las luces de la calle que vienen; el retrovisor, grande; dentro, los ojos del taxista.
// - «retrovisor»: la cámara se acerca al espejo; él mira la calle.
// - «taxista»: sus ojos se mueven hacia ella (hacia la cámara) y alza una ceja.
import * as k from "#kit";
import { v } from "#voz";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, pulso, azar } = k;
const f3 = v.frase(3);
const T0 = f3.inicio, Tretro = f3.t("retrovisor"), Ttaxista = f3.t("taxista"), Tfin = v.frase(4).inicio;
export const desde = (vv) => vv.frase(3).inicio;
export const momentos = { espejo: Tretro, mira: Ttaxista };

const azL = azar(7);
const LUCES = Array.from({ length: 34 }, () => ({ a: azL() * Math.PI * 2, d: azL(), c: ["255,190,90", "255,90,80", "255,240,200", "120,180,255"][Math.floor(azL() * 4)], r: 8 + azL() * 26 }));

function ojo(g, x, y, mira, alza, lado) {
  g.save(); g.translate(x, y);
  g.fillStyle = "#f3ece6"; g.beginPath(); g.ellipse(0, 0, 58, 26, 0, 0, Math.PI * 1.98); g.fill();
  g.save(); g.beginPath(); g.ellipse(0, 0, 58, 26, 0, 0, Math.PI * 1.98); g.clip();
  const ix = mez(-6, 22 * lado * 0 + 10, mira), iy = mez(-6, 4, mira);
  const ig = g.createRadialGradient(ix - 4, iy - 4, 2, ix, iy, 24); ig.addColorStop(0, "#5a3a1c"); ig.addColorStop(1, "#1e1208");
  g.fillStyle = ig; g.beginPath(); g.arc(ix, iy, 24, 0, Math.PI * 1.98); g.fill();
  g.fillStyle = "#050302"; g.beginPath(); g.arc(ix, iy, 10, 0, Math.PI * 1.98); g.fill();
  g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.arc(ix - 8, iy - 9, 5, 0, Math.PI * 1.98); g.fill();
  g.restore();
  g.strokeStyle = "#3a2416"; g.lineWidth = 6; g.beginPath(); g.ellipse(0, 0, 58, 26, 0, Math.PI * 1.05, Math.PI * 1.95); g.stroke();
  // la ceja, gruesa; la de la derecha se alza
  const cy = -48 - 26 * alza * (lado > 0 ? 1 : 0.25);
  g.fillStyle = "#24160c"; g.beginPath(); g.moveTo(-70, cy + 14); g.quadraticCurveTo(0, cy - 22 - 10 * alza * (lado > 0 ? 1 : 0), 72, cy + 8 * lado); g.lineTo(70, cy + 22 * lado * 0.5 + 6); g.quadraticCurveTo(0, cy, -68, cy + 28); g.closePath(); g.fill();
  g.restore();
}

export function dibuja(g, t) {
  // el parabrisas: la calle de noche que viene hacia nosotros
  const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#070814"); bg.addColorStop(0.55, "#1a1226"); bg.addColorStop(1, "#060408");
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalCompositeOperation = "lighter";
  for (const L of LUCES) {
    const u = ((L.d + (t - T0) * 0.45) % 1), r = 40 + u * u * 900, x = 540 + Math.cos(L.a) * r * 1.1, y = 1250 + Math.sin(L.a) * r * 0.45, s = L.r * (0.3 + 1.6 * u);
    g.fillStyle = `rgba(${L.c},${0.5 * Math.min(1, u * 3) * (1 - u * 0.5)})`; g.beginPath(); g.arc(x, y, s, 0, Math.PI * 1.98); g.fill();
  }
  g.restore();
  // el tablero, abajo
  const tg = g.createLinearGradient(0, 1500, 0, 1920); tg.addColorStop(0, "#1a1418"); tg.addColorStop(1, "#050304");
  g.fillStyle = tg; g.beginPath(); g.moveTo(0, 1560); g.quadraticCurveTo(540, 1460, 1080, 1560); g.lineTo(1080, 1920); g.lineTo(0, 1920); g.closePath(); g.fill();
  // el retrovisor: llega al acercarse la cámara
  const Z = mez(1.12, 1.32, su(tr(t, T0, Ttaxista))) + 0.06 * entra(tr(t, T0 - 0.05, T0 + 0.5));
  g.save(); g.translate(540, 860); g.scale(Z, Z); g.translate(-540, -860);
  // el brazo que lo sostiene
  g.fillStyle = "#14121a"; g.fillRect(520, 0, 40, 700);
  const W = 880, H = 330, x0 = 540 - W / 2, y0 = 860 - H / 2;
  g.save(); g.shadowColor = "rgba(0,0,0,0.7)"; g.shadowBlur = 50; g.shadowOffsetY = 20;
  const mg = g.createLinearGradient(0, y0, 0, y0 + H); mg.addColorStop(0, "#3c3f48"); mg.addColorStop(0.5, "#16171c"); mg.addColorStop(1, "#2c2e36");
  g.fillStyle = mg; k.redondo(g, x0 - 24, y0 - 24, W + 48, H + 48, 70); g.fill(); g.restore();
  // dentro del espejo: la cara del taxista, de la gorra a la nariz
  g.save(); k.redondo(g, x0, y0, W, H, 54); g.clip();
  const pg = g.createLinearGradient(0, y0, 0, y0 + H); pg.addColorStop(0, "#8a5a3c"); pg.addColorStop(1, "#c08460");
  g.fillStyle = pg; g.fillRect(x0, y0, W, H);
  // la gorra
  g.fillStyle = "#1d2a44"; g.fillRect(x0, y0, W, 70); g.fillStyle = "#14203a"; g.beginPath(); g.ellipse(540, y0 + 72, 420, 26, 0, 0, Math.PI * 1.98); g.fill();
  const mira = su(tr(t, Ttaxista - 0.25, Ttaxista + 0.15)), alza = su(tr(t, Ttaxista + 0.05, Ttaxista + 0.35));
  const parpadea = pulso(t, T0 + 0.6, 0.06);
  for (const [x, lado] of [[390, -1], [690, 1]]) {
    ojo(g, x, 880, mira, alza, lado);
    if (parpadea > 0.05) { g.fillStyle = "#a8714f"; g.beginPath(); g.ellipse(x, 880, 62, 30 * parpadea, 0, 0, Math.PI * 1.98); g.fill(); }
  }
  // la nariz asomando abajo y el reflejo del cristal
  g.fillStyle = "rgba(110,60,40,0.5)"; g.beginPath(); g.moveTo(520, 960); g.quadraticCurveTo(540, 1030, 590, 1030); g.lineTo(560, 1040); g.closePath(); g.fill();
  g.globalCompositeOperation = "lighter";
  const rf = g.createLinearGradient(x0, y0, x0 + W, y0 + H); rf.addColorStop(0, "rgba(255,255,255,0.18)"); rf.addColorStop(0.35, "rgba(255,255,255,0)"); rf.addColorStop(0.7, "rgba(255,255,255,0.08)"); rf.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = rf; g.fillRect(x0, y0, W, H);
  g.restore();
  g.restore();
  velo(g, 0.4);
  golpeLuz(g, t, T0, "255,200,120", 0.2);
  marca(g);
}
