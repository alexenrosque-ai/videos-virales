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
export function sonrisa(g, cx, cy, w, { mancha = 1, brillo = 0, t = 0 } = {}) {
  const s = w / 1000;
  g.save(); g.translate(cx, cy); g.scale(s, s);
  // la piel alrededor
  const pg = g.createRadialGradient(0, -80, 100, 0, 0, 900); pg.addColorStop(0, "#f2c6aa"); pg.addColorStop(1, "#b9775a");
  g.fillStyle = pg; g.fillRect(-3000, -3000, 6000, 6000);
  // la boca abierta
  const boca = () => { g.beginPath(); g.moveTo(-430, -20); g.bezierCurveTo(-250, -130, 250, -130, 430, -20); g.bezierCurveTo(250, 200, -250, 200, -430, -20); g.closePath(); };
  boca(); g.fillStyle = "#3a0d16"; g.fill();
  g.save(); boca(); g.clip();
  // los dientes de arriba
  for (let i = -4; i <= 4; i++) {
    const x = i * 88, ancho = 84 - Math.abs(i) * 4, alto = 120 - Math.abs(i) * 8;
    const dg = g.createLinearGradient(0, -110, 0, 40); dg.addColorStop(0, "#ffffff"); dg.addColorStop(1, "#e9e1d6");
    g.fillStyle = dg; k.redondo(g, x - ancho / 2, -120, ancho, alto, 18); g.fill();
    g.strokeStyle = "rgba(160,140,130,0.5)"; g.lineWidth = 3; k.redondo(g, x - ancho / 2, -120, ancho, alto, 18); g.stroke();
  }
  // la mancha de labial en un diente
  if (mancha > 0.01) { g.globalAlpha *= mancha; g.fillStyle = "#c81e3c"; g.beginPath(); g.ellipse(-88, -40, 34, 22, 0.3, 0, Math.PI * 1.98); g.fill(); g.beginPath(); g.ellipse(-60, -20, 14, 10, 0, 0, Math.PI * 1.98); g.fill(); g.globalAlpha /= mancha; }
  g.restore();
  // los labios
  const lg = g.createLinearGradient(0, -200, 0, 260); lg.addColorStop(0, "#d4567e"); lg.addColorStop(1, "#a8325a");
  g.fillStyle = lg;
  g.beginPath(); g.moveTo(-470, -10); g.bezierCurveTo(-330, -200, -120, -210, 0, -170); g.bezierCurveTo(120, -210, 330, -200, 470, -10);
  g.bezierCurveTo(250, -130, -250, -130, -470, -10); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(-470, -10); g.bezierCurveTo(-250, 200, 250, 200, 470, -10); g.bezierCurveTo(330, 280, -330, 280, -470, -10); g.closePath(); g.fill();
  // el brillo del gloss
  g.save(); g.globalCompositeOperation = "lighter";
  const b = 0.25 + 0.75 * brillo;
  g.fillStyle = `rgba(255,240,248,${0.35 * b})`; g.beginPath(); g.ellipse(-120, 205, 110, 18, -0.05, 0, Math.PI * 1.98); g.fill(); g.beginPath(); g.ellipse(140, 205, 80, 14, 0.05, 0, Math.PI * 1.98); g.fill();
  g.fillStyle = `rgba(255,240,248,${0.3 * b})`; g.beginPath(); g.ellipse(-190, -150, 70, 12, 0.3, 0, Math.PI * 1.98); g.fill(); g.beginPath(); g.ellipse(190, -150, 70, 12, -0.3, 0, Math.PI * 1.98); g.fill();
  g.restore();
  g.restore();
}

// el fondo de marca, dorado y crema, con motas de luz
const azM = azar(31);
const MOTAS = Array.from({ length: 60 }, () => ({ x: azM() * 1080, y: azM() * 1920, r: 2 + azM() * 6, f: azM() * 6, v: 10 + azM() * 30 }));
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
