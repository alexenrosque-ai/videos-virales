// Lo que comparten los planos: el asiento de atrás del taxi (la noche que pasa por la ventana, las farolas que le
// cruzan la cara, los cabezales y el taxímetro), el velo del subtítulo, la marca de agua y el fondo dorado.
import * as k from "#kit";
import { loadImage } from "@napi-rs/canvas";
import { fileURLToPath } from "node:url";

const { mez, azar } = k;

export function velo(g, al = 0.45) {
  if (al <= 0.01) return;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const gr = g.createLinearGradient(0, 220, 0, 620);
  gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(0.3, `rgba(6,4,12,${al})`); gr.addColorStop(0.7, `rgba(6,4,12,${al})`); gr.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = gr; g.fillRect(0, 220, 1080, 400);
  g.restore();
}

const LOGO = await loadImage(fileURLToPath(new URL("./marca-innata.svg", import.meta.url)));
const REC = { x: 262, y: 458, w: 556, h: 162 };
export function marca(g, al = 0.32) {
  const w = 260, h = (w * REC.h) / REC.w, x = 540 - w / 2, y = 1490;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = al; g.globalCompositeOperation = "source-over";
  g.shadowColor = "rgba(0,0,0,0.35)"; g.shadowBlur = 6;
  g.drawImage(LOGO, REC.x, REC.y, REC.w, REC.h, x, y, w, h);
  g.restore();
}
export { LOGO, REC };

// ---------- La noche que pasa por la ventana ----------
// Luces de la ciudad: manchas de colores que pasan de derecha a izquierda, rayadas por la velocidad.
const COL = ["255,170,70", "255,120,60", "255,80,150", "90,180,255", "255,220,140", "170,110,255"];
const azN = azar(13);
const LUCES = Array.from({ length: 60 }, () => ({ x: azN(), y: azN(), r: 10 + azN() * 40, c: COL[Math.floor(azN() * COL.length)], v: 0.5 + azN() * 1.2, l: 80 + azN() * 260 }));
// la ventana: un rectángulo (x0, y0, w, h) en el que pasa la ciudad; vel: cuánto corre; al: cuánta luz
export function calle(g, t, x0, y0, w, h, vel = 1, al = 1) {
  g.save(); g.beginPath(); g.rect(x0, y0, w, h); g.clip();
  const bg = g.createLinearGradient(0, y0, 0, y0 + h); bg.addColorStop(0, "#0a0a1e"); bg.addColorStop(0.6, "#1a1030"); bg.addColorStop(1, "#2a1428");
  g.fillStyle = bg; g.fillRect(x0, y0, w, h);
  g.globalCompositeOperation = "lighter";
  for (const L of LUCES) {
    const span = w + 2 * L.l, x = x0 + w + L.l - ((L.x * span + t * 900 * L.v * vel) % span), y = y0 + L.y * h;
    const gr = g.createLinearGradient(x - L.l * vel, 0, x + L.r, 0);
    gr.addColorStop(0, `rgba(${L.c},0)`); gr.addColorStop(0.8, `rgba(${L.c},${0.55 * al})`); gr.addColorStop(1, `rgba(${L.c},${0.85 * al})`);
    g.fillStyle = gr; g.beginPath(); g.ellipse(x - (L.l * vel) / 2, y, (L.l * vel) / 2 + L.r, L.r * 0.6, 0, 0, Math.PI * 1.98); g.fill();
  }
  g.restore();
}

// la farola que le cruza la cara: una banda naranja en diagonal que pasa cada `cada` segundos (al: cuánto)
export function farolas(g, t, al = 1, cada = 1.6, color = "255,170,80") {
  if (al <= 0.01) return;
  const u = (t % cada) / cada, x = mez(1500, -500, u);
  g.save(); g.globalCompositeOperation = "lighter";
  g.translate(x, 960); g.rotate(-0.35);
  const gr = g.createLinearGradient(-260, 0, 260, 0); gr.addColorStop(0, `rgba(${color},0)`); gr.addColorStop(0.5, `rgba(${color},${0.32 * al})`); gr.addColorStop(1, `rgba(${color},0)`);
  g.fillStyle = gr; g.fillRect(-260, -1400, 520, 2800);
  g.restore();
}

// el interior del taxi detrás de ella: el respaldo y la ventana a su izquierda (pantalla), con la noche pasando
export function interior(g, t, vel = 1, al = 1) {
  g.fillStyle = "#0c0910"; g.fillRect(-600, -600, 2280, 3120);
  // la ventana de atrás, a un lado, y el respaldo del asiento
  calle(g, t, 700, 520, 520, 620, vel, al);
  calle(g, t, -160, 520, 240, 620, vel, al);
  // los marcos de las puertas: el amarillo del taxi
  for (const x of [656, 50]) { const mg = g.createLinearGradient(x, 0, x + 50, 0); mg.addColorStop(0, "#8a6a00"); mg.addColorStop(0.5, "#f2c200"); mg.addColorStop(1, "#6a5000"); g.fillStyle = mg; k.redondo(g, x, 490, 50, 690, 14); g.fill(); }
  g.fillStyle = "#f2c200"; g.fillRect(-600, 470, 2280, 26); g.fillRect(-600, 1160, 2280, 22);
  // el letrero TAXI de la ventana
  g.save(); g.translate(960, 600); g.font = "800 54px Figtree"; g.textAlign = "center"; g.fillStyle = "rgba(255,210,40,0.85)"; g.shadowColor = "rgba(255,200,40,0.8)"; g.shadowBlur = 18; g.fillText("TAXI", 0, 0); g.restore();
  const rg = g.createLinearGradient(0, 1100, 0, 1920); rg.addColorStop(0, "#2a2230"); rg.addColorStop(1, "#120d16");
  g.fillStyle = rg; k.redondo(g, 40, 1100, 1000, 1000, 80); g.fill();
  g.strokeStyle = "rgba(255,255,255,0.05)"; g.lineWidth = 4; for (let x = 160; x < 1000; x += 120) { g.beginPath(); g.moveTo(x, 1150); g.lineTo(x, 1900); g.stroke(); }
}

// lo de delante: los dos cabezales de los asientos de delante y el taxímetro (en pantalla; s: cuánto se separan)
export function delante(g, t, s = 1) {
  for (const lado of [-1, 1]) {
    const x = 540 + lado * mez(330, 620, s);
    const hg = g.createRadialGradient(x - lado * 40, 1520, 40, x, 1600, 380); hg.addColorStop(0, "#2c2630"); hg.addColorStop(1, "#060408");
    g.fillStyle = hg; k.redondo(g, x - 260, 1380, 520, 460, 150); g.fill();
    g.fillStyle = "#08060a"; g.fillRect(x - 60, 1800, 30, 200); g.fillRect(x + 30, 1800, 30, 200);
    g.strokeStyle = "rgba(255,190,120,0.18)"; g.lineWidth = 5; k.redondo(g, x - 258, 1382, 516, 456, 148); g.stroke();
  }
  // el taxímetro rojo, abajo en el centro
  const tx = 540, ty = 1790;
  g.fillStyle = "#050405"; k.redondo(g, tx - 150, ty - 50, 300, 100, 16); g.fill();
  g.save(); g.font = "800 62px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#ff3b30"; g.shadowColor = "rgba(255,40,30,0.9)"; g.shadowBlur = 24;
  g.fillText(`${(8 + Math.floor(t * 0.4)) * 100}`.replace(/\B(?=(\d{3})+(?!\d))/g, "."), tx, ty + 4); g.restore();
}

// la parte de atrás de un celular con su linterna (centro en x, y; esc 1 ≈ 300 × 600)
export function celularAtras(g, x, y, esc, ang, flash = 0) {
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(esc, esc);
  g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 40;
  const cg = g.createLinearGradient(-150, 0, 150, 0); cg.addColorStop(0, "#1b1d24"); cg.addColorStop(0.4, "#3a3e48"); cg.addColorStop(1, "#14161b");
  g.fillStyle = cg; k.redondo(g, -150, -300, 300, 600, 46); g.fill(); g.shadowBlur = 0;
  g.strokeStyle = "rgba(255,255,255,0.18)"; g.lineWidth = 3; k.redondo(g, -150, -300, 300, 600, 46); g.stroke();
  g.fillStyle = "#0b0c10"; k.redondo(g, -130, -280, 140, 150, 34); g.fill();
  for (const [cx, cy] of [[-95, -245], [-95, -165], [-25, -205]]) { g.fillStyle = "#222631"; g.beginPath(); g.arc(cx, cy, 26, 0, Math.PI * 1.98); g.fill(); g.fillStyle = "#06070a"; g.beginPath(); g.arc(cx, cy, 15, 0, Math.PI * 1.98); g.fill(); }
  g.fillStyle = flash > 0.05 ? "#fffbe8" : "#c9b98a"; g.beginPath(); g.arc(-25, -150, 11, 0, Math.PI * 1.98); g.fill();
  if (flash > 0) k.brillo(g, -25, -150, 300 + 700 * flash, "255,250,235", flash);
  g.restore();
}

// El fondo de marca: crema y dorado, con motas doradas que suben.
const azD = azar(19);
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

// oscurecer lo que hay (la noche dentro del taxi): al 0..1
export function noche(g, al) {
  if (al <= 0.01) return;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = `rgba(4,3,10,${al})`; g.fillRect(0, 0, 1080, 1920); g.restore();
}
