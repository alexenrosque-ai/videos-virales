// «Es por la superficie: el gloss es tan liso que devuelve la luz entera, como un espejo. El mate está lleno de
//  relieves diminutos que la rompen en todas direcciones.»
// El labio en corte, muy de cerca. Un mundo ancho (x 0..2600): a la izquierda la capa de gloss, a la derecha el polvo
// del mate. Una sola cámara:
// - «superficie»: entramos de cerca; el labio arrugado y, encima, la capa de gloss que rellena las arrugas y queda
//   lisa como vidrio. Bajan rayos de luz en diagonal y rebotan todos juntos, paralelos, hacia arriba.
// - «liso»: un reflejo corre por la capa. «espejo»: fogonazo; la capa se vuelve espejo un momento.
// - «mate»: la cámara se desliza a la derecha: sobre el labio, granitos de polvo; cada rayo choca y sale roto en
//   todas direcciones, apagado. «rompen»: una ráfaga de rayos que se rompen.
import * as k from "#kit";
import { v } from "#voz";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { velo, marca } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, azar, entra } = k;
const f3 = v.frase(3), f4 = v.frase(4);
const T0 = f3.inicio, Tliso = f3.t("liso"), Tentera = f3.t("entera"), Tespejo = f3.t("espejo"), Tmate = f4.t("mate"), Trelieves = f4.t("relieves"), Trompen = f4.t("rompen"), Tfin = v.frase(5).inicio;
export const desde = "es";
export const momentos = { entra: T0, liso: Tliso, espejo: Tespejo, mate: Tmate, rompen: Trompen };

const SUP = 1240;           // la superficie lisa del gloss
const XG = [80, 1180], XM = [1420, 2600];
// el labio: su borde de arriba ondulado (las arrugas)
const labioY = (x) => 1335 + 26 * Math.sin(x * 0.021) + 12 * Math.sin(x * 0.057 + 1.3);
// los granitos del mate (una vez)
const azG = azar(41);
const GRANOS = [];
for (let x = 1240; x < 2700; x += 22 + azG() * 16) {
  const r = 20 + azG() * 22;
  GRANOS.push({ x, r, y: labioY(x) - r * 0.5 - azG() * 40, tono: azG() });
  if (azG() < 0.5) { const r2 = 14 + azG() * 16; GRANOS.push({ x: x + azG() * 14, r: r2, y: labioY(x) - 55 - azG() * 35, tono: azG() }); }
}
const altoMate = (x) => { let y = labioY(x); for (const g of GRANOS) { const dx = x - g.x; if (Math.abs(dx) < g.r) y = Math.min(y, g.y - Math.sqrt(g.r * g.r - dx * dx)); } return y; };

// los rayos: llegan en diagonal desde arriba a la izquierda
const DIR = [0.5, 0.866], VEL = 2000, LARGO = 1000, TRAZO = 420;
const azR = azar(77);
// los rayos van en grupos de rayos paralelos (para que se vea que lo liso los devuelve juntos)
function grupos(xc, desde, hasta, cada, n, sep, mate) {
  const r = [];
  for (let s = desde, j = 0; s < hasta; s += cada, j++) {
    const off = (j % 2 ? 1 : -1) * 40;
    for (let i = 0; i < n; i++) {
      const x = xc + off + (i - (n - 1) / 2) * sep, y = mate ? altoMate(x) : SUP;
      const fan = mate ? Array.from({ length: 5 }, (_, m) => { const a = -Math.PI * (0.06 + (m / 4) * 0.88 + (azR() - 0.5) * 0.12); return [Math.cos(a), Math.sin(a), 0.5 + azR() * 0.5]; }) : null;
      r.push({ s: s + i * 0.015, x, y, fan });
    }
  }
  return r;
}
const RAYOS_G = grupos(560, T0 - 0.45, Tmate - 0.2, 0.6, 5, 120, false);
const RAYOS_M = grupos(1980, Tmate - 0.6, Tfin - 1.1, 0.6, 5, 120, true);
// la ráfaga de «rompen»
const RAFAGA = grupos(1980, Trompen - 0.5, Trompen - 0.45, 1, 9, 70, true);

function segmento(g, ax, ay, dx, dy, p0, p1, color, al, ancho) {
  if (p1 <= p0 || al <= 0.01) return;
  const gr = g.createLinearGradient(ax + dx * p0, ay + dy * p0, ax + dx * p1, ay + dy * p1);
  gr.addColorStop(0, `rgba(${color},0)`); gr.addColorStop(1, `rgba(${color},${al})`);
  g.strokeStyle = gr; g.lineWidth = ancho; g.lineCap = "round";
  g.beginPath(); g.moveTo(ax + dx * p0, ay + dy * p0); g.lineTo(ax + dx * p1, ay + dy * p1); g.stroke();
}
function rayo(g, t, r, luz) {
  const p = (t - r.s) * VEL;
  if (p < 0 || p > LARGO + 900) return;
  const sx = r.x - DIR[0] * LARGO, sy = r.y - DIR[1] * LARGO;
  // el que llega
  segmento(g, sx, sy, DIR[0], DIR[1], Math.max(0, p - TRAZO), Math.min(LARGO, p), "255,244,225", 0.95 * luz, 16);
  if (p <= LARGO) return;
  const q = p - LARGO;
  if (!r.fan) {
    // lo liso: rebota entero, en espejo
    segmento(g, r.x, r.y, DIR[0], -DIR[1], Math.max(0, q - TRAZO), q, "255,250,240", 0.95 * luz, 16);
    k.brillo(g, r.x, r.y, 120, "255,235,210", 0.5 * luz * Math.exp(-q / 200));
  } else {
    // lo mate: se rompe en rayitos que van a todos lados y se apagan
    for (const [dx, dy, f] of r.fan) {
      const qq = q * f * 0.6, al = 0.95 * luz * Math.exp(-qq / 230);
      segmento(g, r.x, r.y, dx, dy, Math.max(0, qq - 120), qq, "255,220,205", al, 11);
    }
    k.brillo(g, r.x, r.y, 110, "255,200,190", 0.35 * luz * Math.exp(-q / 150));
  }
}

const azB = azar(3);
const BOKEH = Array.from({ length: 26 }, () => ({ x: azB() * 2700, y: 200 + azB() * 900, r: 20 + azB() * 60, f: azB() * 6 }));

export function dibuja(g, t) {
  // la cámara: entra de cerca al gloss; en «mate» se desliza a la derecha
  const entrar = entra(tr(t, T0 - 0.05, T0 + 0.9));
  const pan = su(tr(t, Tmate - 0.35, Tmate + 0.9));
  const Z = mez(1.3, 1.0, entrar) * mez(1, 1.06, su(tr(t, Tliso - 0.3, Tespejo))) * (1 + 0.2 * pan);
  const cx = mez(640, 1980, pan), cy = mez(1080, 1010, entrar) + 40 * pan;
  // el fondo: el aire de cerca, oscuro y cálido, con la luz arriba a la izquierda
  g.fillStyle = "#1a0812"; g.fillRect(0, 0, 1080, 1920);
  vista(g, Z, cx, cy);
  const bg = g.createLinearGradient(0, 0, 0, 1400); bg.addColorStop(0, "#2a0f22"); bg.addColorStop(1, "#5a1d3a");
  g.fillStyle = bg; g.fillRect(-600, -400, 4000, 1800);
  g.save(); g.globalCompositeOperation = "lighter";
  for (const b of BOKEH) { g.fillStyle = `rgba(255,170,200,${0.05 + 0.04 * Math.sin(t * 1.2 + b.f)})`; g.beginPath(); g.arc(b.x, b.y, b.r, 0, Math.PI * 1.98); g.fill(); }
  g.restore();
  // el labio por dentro: rosa carne, con sus arrugas arriba
  g.beginPath(); g.moveTo(-600, labioY(-600));
  for (let x = -600; x <= 3400; x += 12) g.lineTo(x, labioY(x));
  g.lineTo(3400, 2600); g.lineTo(-600, 2600); g.closePath();
  const lg = g.createLinearGradient(0, 1290, 0, 2000); lg.addColorStop(0, "#b8406a"); lg.addColorStop(0.25, "#9a2e55"); lg.addColorStop(1, "#5e1530");
  g.fillStyle = lg; g.fill();
  g.save(); g.clip(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.25; g.drawImage(k.manchas, -600, 1250, 4000, 1400); g.restore();
  // células: óvalos suaves dentro del labio
  g.save(); g.globalAlpha = 0.18; g.strokeStyle = "#ffd2df"; g.lineWidth = 3;
  for (let i = 0; i < 70; i++) { const x = -400 + i * 55, y = 1480 + ((i * 47) % 300); g.beginPath(); g.ellipse(x, y, 30, 18, 0.2, 0, Math.PI * 1.98); g.stroke(); }
  g.restore();
  // la capa de gloss: rellena las arrugas y queda lisa, transparente como vidrio
  const xg1 = 1300;
  g.beginPath(); g.moveTo(-600, SUP);
  g.lineTo(xg1 - 80, SUP); g.quadraticCurveTo(xg1, SUP, xg1 + 30, labioY(xg1 + 30));
  for (let x = xg1 + 30; x >= -600; x -= 12) g.lineTo(x, labioY(x));
  g.closePath();
  const cg = g.createLinearGradient(0, SUP, 0, 1380); cg.addColorStop(0, "rgba(255,215,232,0.7)"); cg.addColorStop(0.5, "rgba(255,170,205,0.45)"); cg.addColorStop(1, "rgba(240,120,170,0.35)");
  g.fillStyle = cg; g.fill();
  // su cara de arriba: una línea brillante, y el reflejo que corre en «liso»
  const espejo = pulso(t, Tespejo + 0.1, 0.35);
  g.save(); g.globalCompositeOperation = "lighter";
  g.strokeStyle = `rgba(255,250,245,${0.75 + 0.25 * espejo})`; g.lineWidth = 6 + 8 * espejo; g.beginPath(); g.moveTo(-600, SUP); g.lineTo(xg1 - 80, SUP); g.stroke();
  const corre = tr(t, Tliso - 0.1, Tentera + 0.2);
  if (corre > 0 && corre < 1) { const sx = mez(-200, 1300, su(corre)); const sg = g.createLinearGradient(sx - 220, 0, sx + 220, 0); sg.addColorStop(0, "rgba(255,255,255,0)"); sg.addColorStop(0.5, "rgba(255,255,255,0.8)"); sg.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = sg; g.fillRect(sx - 220, SUP - 6, 440, 40); }
  // «espejo»: la capa se vuelve espejo un momento (una franja plateada que brilla)
  if (espejo > 0.01) { const mg = g.createLinearGradient(0, SUP - 10, 0, SUP + 60); mg.addColorStop(0, `rgba(255,255,255,${0.7 * espejo})`); mg.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = mg; g.fillRect(-600, SUP - 10, xg1 + 520, 70); }
  g.restore();
  // los granitos del mate, con su luz arriba a la izquierda
  for (const gr of GRANOS) {
    const rg = g.createRadialGradient(gr.x - gr.r * 0.35, gr.y - gr.r * 0.4, gr.r * 0.1, gr.x, gr.y, gr.r);
    rg.addColorStop(0, gr.tono < 0.5 ? "#f39ab6" : "#e8809f"); rg.addColorStop(0.7, "#b8466c"); rg.addColorStop(1, "#7a2242");
    g.fillStyle = rg; g.beginPath(); g.arc(gr.x, gr.y, gr.r, 0, Math.PI * 1.98); g.fill();
  }
  // los rayos
  const luz = 1;
  for (const r of RAYOS_G) rayo(g, t, r, luz);
  for (const r of RAYOS_M) rayo(g, t, r, luz * 0.95);
  for (const r of RAFAGA) rayo(g, t, r, 1);
  // los nombres, en el mundo
  sinVista(g);
  const P = (x, y) => [(x - cx) * Z + 540, (y - cy) * Z + 960];
  const [gx, gy] = P(560, 1380), [mx, my] = P(1980, 1400);
  const nM = entra(tr(t, Tmate - 0.1, Tmate + 0.4));
  k.etiqueta(g, gx - 110, gy, "GLOSS", "255,225,150", 1, 50);
  k.etiqueta(g, mx - 95, my, "MATE", "235,210,215", nM, 50);
  // fogonazo en «espejo», arriba de la capa
  const [fx, fy] = P(640, SUP);
  k.brillo(g, fx, fy, 1400, "255,235,245", 0.9 * pulso(t, Tespejo + 0.08, 0.22));
  // la fuente de luz, arriba a la izquierda
  k.brillo(g, 60, 560, 700, "255,225,200", 0.35);
  velo(g, 0.5);
  golpeLuz(g, t, T0, "255,190,215", 0.25);
  marca(g);
}
