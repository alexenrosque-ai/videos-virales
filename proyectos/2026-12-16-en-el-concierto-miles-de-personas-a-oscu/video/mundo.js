// Lo que comparten los planos: el velo, la marca de agua, la pista con neón y la sonrisa con su mancha de labial.
import * as k from "#kit";
import { loadImage } from "@napi-rs/canvas";
import { fileURLToPath } from "node:url";

const { mez, azar } = k;

export function velo(g, al = 0.45) {
  if (al <= 0.01) return;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const gr = g.createLinearGradient(0, 220, 0, 620);
  gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(0.3, `rgba(8,3,12,${al})`); gr.addColorStop(0.7, `rgba(8,3,12,${al})`); gr.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = gr; g.fillRect(0, 220, 1080, 400); g.restore();
}
const LOGO = await loadImage(fileURLToPath(new URL("./marca-innata.svg", import.meta.url)));
const REC = { x: 262, y: 458, w: 556, h: 162 };
export function marca(g, al = 0.32) {
  const w = 260, h = (w * REC.h) / REC.w, x = 540 - w / 2, y = 1490;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = al; g.globalCompositeOperation = "source-over";
  g.shadowColor = "rgba(0,0,0,0.35)"; g.shadowBlur = 6; g.drawImage(LOGO, REC.x, REC.y, REC.w, REC.h, x, y, w, h); g.restore();
}
export { LOGO, REC };

// la pista: fondo oscuro con haces de neón que barren y manchas de luz
export const NEON = ["255,60,170", "170,80,255", "60,200,255", "255,140,60"];
export function pista(g, t, al = 1) {
  const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#14061e"); bg.addColorStop(1, "#06020a");
  g.fillStyle = bg; g.fillRect(-600, -600, 2280, 3120);
  g.save(); g.globalCompositeOperation = "lighter";
  for (let i = 0; i < 18; i++) { const c = NEON[i % 4]; g.fillStyle = `rgba(${c},${(0.12 + 0.08 * Math.sin(t * 3 + i)) * al})`; g.beginPath(); g.arc((i * 173) % 1300 - 100, 300 + ((i * 271) % 1300), 40 + (i % 5) * 18, 0, Math.PI * 1.98); g.fill(); }
  g.restore();
}
export function haces(g, t, al = 1) {
  if (al <= 0.01) return;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "lighter";
  for (let i = 0; i < 6; i++) {
    const hx = 90 + i * 180, a = Math.sin(t * (0.9 + i * 0.13) + i) * 0.6, L = 2300, c = NEON[i % 4];
    const gr = g.createLinearGradient(hx, 0, hx + Math.sin(a) * L, Math.cos(a) * L); gr.addColorStop(0, `rgba(${c},${0.4 * al})`); gr.addColorStop(1, `rgba(${c},0)`);
    g.fillStyle = gr; g.beginPath(); g.moveTo(hx, -20); g.lineTo(hx + Math.sin(a - 0.12) * L, Math.cos(a - 0.12) * L); g.lineTo(hx + Math.sin(a + 0.12) * L, Math.cos(a + 0.12) * L); g.closePath(); g.fill();
  }
  g.restore();
}

// La sonrisa grande: labios rosas abiertos con los dientes; `mancha` (0..1): el labial rojo en un diente.
// Centro (cx, cy), ancho total w. brillo (0..1): el gloss en los labios.

// La multitud del concierto: filas de siluetas (cabeza y hombros) de lejos a cerca, algunas con el brazo arriba y la
// luz del celular. y0: la fila de más lejos; filas hacia abajo, cada una más grande. luz (0..1): el contraluz del escenario.
const azP = azar(77);
export const GENTE = Array.from({ length: 9 }, (_, f) => Array.from({ length: 7 + f }, (_, i) => ({ x: (i + 0.5 + (azP() - 0.5) * 0.6) / (7 + f), b: azP(), brazo: azP() < 0.22, cel: azP() < 0.5, ph: azP() * 6 })));
export function persona(g, x, y, s, t, p, luz = 1, color = "#07040a") {
  g.save(); g.translate(x, y + Math.sin(t * 4 + p.ph) * 4 * s); g.scale(s, s);
  if (p.brazo) {
    const a = -0.25 + Math.sin(t * 3 + p.ph) * 0.12;
    g.save(); g.translate(60, 70); g.rotate(a); g.fillStyle = color; k.redondo(g, -18, -260, 36, 270, 18); g.fill();
    if (p.cel) { g.fillStyle = "#1b1c22"; k.redondo(g, -22, -320, 44, 70, 8); g.fill(); k.brillo(g, 0, -300, 140, "255,250,230", 0.55); }
    g.restore();
  }
  g.fillStyle = color; g.beginPath(); g.moveTo(-120, 220); g.bezierCurveTo(-120, 120, -80, 90, -40, 80); g.lineTo(40, 80); g.bezierCurveTo(80, 90, 120, 120, 120, 220); g.closePath(); g.fill();
  g.beginPath(); g.ellipse(0, 0, 58, 72, 0, 0, Math.PI * 1.98); g.fill();
  if (luz > 0.01) { g.strokeStyle = `rgba(200,150,255,${0.45 * luz})`; g.lineWidth = 5; g.beginPath(); g.ellipse(0, 0, 58, 72, 0, -Math.PI * 0.9, -Math.PI * 0.1); g.stroke(); }
  g.restore();
}
// el escenario al fondo: un resplandor violeta y rosa arriba, con focos
export function escenario(g, t, al = 1, y = 520) {
  const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#0c0614"); bg.addColorStop(1, "#040206");
  g.fillStyle = bg; g.fillRect(-800, -800, 2680, 3520);
  g.save(); g.globalCompositeOperation = "lighter";
  const rg = g.createRadialGradient(540, y, 40, 540, y, 900); rg.addColorStop(0, `rgba(200,110,255,${0.5 * al})`); rg.addColorStop(0.4, `rgba(255,70,170,${0.18 * al})`); rg.addColorStop(1, "rgba(120,40,200,0)");
  g.fillStyle = rg; g.fillRect(-800, -800, 2680, 3520);
  for (let i = 0; i < 9; i++) { const x = 140 + i * 100, b = 0.5 + 0.5 * Math.sin(t * 6 + i * 1.3); g.fillStyle = `rgba(255,240,255,${(0.5 + 0.5 * b) * al})`; g.beginPath(); g.arc(x, y - 120, 9, 0, Math.PI * 1.98); g.fill(); k.brillo(g, x, y - 120, 90, "255,200,255", 0.4 * b * al); }
  g.restore();
}
// la multitud entera: de la fila de atrás (arriba, pequeña) a la de delante (abajo, grande). hueco: una x (0..1) de la
// fila `fh` donde no se dibuja a nadie (ahí va ella).
export function multitud(g, t, { y0 = 700, luz = 1, desde = 0, hasta = GENTE.length, hueco = null, fh = 4 } = {}) {
  for (let f = desde; f < hasta; f++) {
    const s = 0.28 + f * 0.17, y = y0 + f * (60 + f * 22), fila = GENTE[f];
    for (const p of fila) { if (hueco != null && f === fh && Math.abs(p.x - hueco) < 0.09) continue; persona(g, -150 + p.x * 1380, y, s, t, p, luz); }
  }
}
export const filaY = (f, y0 = 700) => y0 + f * (60 + f * 22);
export const filaS = (f) => 0.28 + f * 0.17;

// el fondo dorado de la marca, con motas de luz que suben
const azD = azar(31);
const MOTAS = Array.from({ length: 46 }, () => ({ x: azD() * 1080, y: azD() * 1920, r: 3 + azD() * 7, f: azD() * 6, v: 20 + azD() * 40 }));
export function fondoDorado(g, t, luz = 0) {
  const bg = g.createLinearGradient(0, 0, 0, 1920);
  bg.addColorStop(0, "#3a2016"); bg.addColorStop(0.45, "#a87a4c"); bg.addColorStop(0.75, "#e9cfa6"); bg.addColorStop(1, "#7a5232");
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  const rg = g.createRadialGradient(540, 1150, 50, 540, 1150, 900);
  rg.addColorStop(0, `rgba(255,${Math.round(mez(236, 200, luz))},${Math.round(mez(200, 225, luz))},${0.55 + 0.25 * luz})`); rg.addColorStop(1, "rgba(255,230,200,0)");
  g.fillStyle = rg; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalCompositeOperation = "lighter";
  for (const m of MOTAS) { const y = ((m.y - t * m.v) % 1920 + 1920) % 1920; g.fillStyle = `rgba(255,214,140,${0.18 + 0.25 * Math.max(0, Math.sin(t * 2 + m.f))})`; g.beginPath(); g.arc(m.x, y, m.r, 0, Math.PI * 1.98); g.fill(); }
  g.restore();
  const vg = g.createRadialGradient(540, 1100, 500, 540, 1100, 1300); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(30,12,6,0.55)");
  g.fillStyle = vg; g.fillRect(0, 0, 1080, 1920);
}

