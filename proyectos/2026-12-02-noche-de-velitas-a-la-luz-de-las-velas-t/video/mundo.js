// Lo que comparten los planos: el velo del subtítulo, la marca de agua, la oscuridad con motas y el fondo dorado.
import * as k from "#kit";
import { loadImage } from "@napi-rs/canvas";
import { fileURLToPath } from "node:url";

const { mez, azar } = k;

export function velo(g, al = 0.45) {
  if (al <= 0.01) return;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const gr = g.createLinearGradient(0, 220, 0, 620);
  gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(0.3, `rgba(8,3,10,${al})`); gr.addColorStop(0.7, `rgba(8,3,10,${al})`); gr.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = gr; g.fillRect(0, 220, 1080, 400); g.restore();
}

const LOGO = await loadImage(fileURLToPath(new URL("./marca-innata.svg", import.meta.url)));
const REC = { x: 262, y: 458, w: 556, h: 162 };
export function marca(g, al = 0.32) {
  const w = 260, h = (w * REC.h) / REC.w, x = 540 - w / 2, y = 1490;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = al; g.globalCompositeOperation = "source-over";
  g.shadowColor = "rgba(0,0,0,0.35)"; g.shadowBlur = 6;
  g.drawImage(LOGO, REC.x, REC.y, REC.w, REC.h, x, y, w, h); g.restore();
}
export { LOGO, REC };

// la oscuridad: ciruela casi negra, con motas doradas que flotan y una luz rosa que crece con `luz`
const azM = azar(41);
const MOTAS = Array.from({ length: 60 }, () => ({ x: azM() * 1080, y: azM() * 1920, r: 2 + azM() * 6, f: azM() * 6, v: 10 + azM() * 30 }));
export function oscuridad(g, t, luz = 0, cx = 540, cy = 1000) {
  g.fillStyle = "#08030a"; g.fillRect(0, 0, 1080, 1920);
  const rg = g.createRadialGradient(cx, cy, 20, cx, cy, 1100);
  rg.addColorStop(0, `rgba(${Math.round(mez(70, 255, luz))},${Math.round(mez(25, 150, luz))},${Math.round(mez(60, 200, luz))},${0.35 + 0.4 * luz})`); rg.addColorStop(1, "rgba(10,4,14,0)");
  g.fillStyle = rg; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalCompositeOperation = "lighter";
  for (const m of MOTAS) { const y = ((m.y - t * m.v) % 1920 + 1920) % 1920; g.fillStyle = `rgba(236,196,110,${0.12 + 0.22 * Math.max(0, Math.sin(t * 2 + m.f))})`; g.beginPath(); g.arc(m.x, y, m.r, 0, Math.PI * 1.98); g.fill(); }
  g.restore();
}

// el fondo de marca, dorado y crema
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

// El bombillo de siempre (incandescente): vidrio, filamento y rosca. (x, y): el centro del vidrio; s: 1 ≈ 600 px de alto.
// enc (0..1): encendido; calor (0..1): rojo vivo y ondas de calor que suben.
export function bombillo(g, x, y, s, { enc = 1, calor = 0, t = 0 } = {}) {
  g.save(); g.translate(x, y); g.scale(s, s);
  // el resplandor
  if (enc > 0.01) {
    g.save(); g.globalCompositeOperation = "lighter";
    const rg = g.createRadialGradient(0, 0, 20, 0, 0, 520); rg.addColorStop(0, `rgba(255,${Math.round(mez(210, 140, calor))},${Math.round(mez(120, 60, calor))},${0.55 * enc})`); rg.addColorStop(1, "rgba(255,120,40,0)");
    g.fillStyle = rg; g.fillRect(-520, -520, 1040, 1040); g.restore();
  }
  // la rosca
  const mg = g.createLinearGradient(-90, 0, 90, 0); mg.addColorStop(0, "#5c5f66"); mg.addColorStop(0.3, "#e9ecf1"); mg.addColorStop(0.55, "#9ba0a8"); mg.addColorStop(1, "#4a4d54");
  g.fillStyle = mg; g.fillRect(-88, 160, 176, 150);
  g.strokeStyle = "rgba(40,40,46,0.6)"; g.lineWidth = 6; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(-88, 180 + i * 28); g.lineTo(88, 170 + i * 28); g.stroke(); }
  g.fillStyle = "#2a2a2e"; g.beginPath(); g.ellipse(0, 318, 44, 18, 0, 0, Math.PI * 1.98); g.fill();
  // el vidrio
  g.beginPath(); g.arc(0, -40, 200, Math.PI * 0.78, Math.PI * 2.22); g.quadraticCurveTo(110, 120, 88, 165); g.lineTo(-88, 165); g.quadraticCurveTo(-110, 120, -140, 100); g.closePath();
  const vg = g.createRadialGradient(-60, -100, 20, 0, -40, 230);
  vg.addColorStop(0, `rgba(255,250,230,${0.25 + 0.5 * enc})`); vg.addColorStop(0.7, `rgba(255,${Math.round(mez(220, 150, calor))},${Math.round(mez(160, 90, calor))},${0.15 + 0.3 * enc})`); vg.addColorStop(1, "rgba(200,200,210,0.35)");
  g.fillStyle = vg; g.fill(); g.strokeStyle = "rgba(255,255,255,0.55)"; g.lineWidth = 5; g.stroke();
  // los soportes y el filamento
  g.strokeStyle = "rgba(120,110,100,0.9)"; g.lineWidth = 5; g.beginPath(); g.moveTo(-30, 160); g.lineTo(-45, -20); g.moveTo(30, 160); g.lineTo(45, -20); g.stroke();
  g.save(); if (enc > 0.01) { g.shadowColor = `rgba(255,${Math.round(mez(200, 120, calor))},80,1)`; g.shadowBlur = 30 * enc; }
  g.strokeStyle = enc > 0.01 ? `rgb(255,${Math.round(mez(240, 170, calor))},${Math.round(mez(170, 90, calor))})` : "#6b5a50"; g.lineWidth = 7;
  g.beginPath(); g.moveTo(-45, -20); for (let i = 0; i <= 8; i++) g.lineTo(-45 + i * 11.25, -20 + (i % 2 ? -26 : 0)); g.stroke(); g.restore();
  // el reflejo del vidrio
  g.fillStyle = "rgba(255,255,255,0.45)"; g.beginPath(); g.ellipse(-110, -110, 26, 70, 0.5, 0, Math.PI * 1.98); g.fill();
  g.restore();
  // las ondas de calor que suben
  if (calor > 0.01) {
    g.save(); g.globalCompositeOperation = "lighter"; g.lineCap = "round";
    for (let i = 0; i < 7; i++) {
      const fx = x + (i - 3) * 70 * s, fase = ((t * 0.9 + i * 0.37) % 1);
      const y0 = y - 260 * s - fase * 420 * s, a = calor * Math.sin(fase * Math.PI) * 0.85;
      g.strokeStyle = `rgba(255,${90 + i * 10},40,${a})`; g.lineWidth = 10 * s;
      g.beginPath(); for (let j = 0; j <= 12; j++) { const yy = y0 - j * 14 * s; g.lineTo(fx + Math.sin(j * 0.9 + t * 6 + i) * 16 * s, yy); } g.stroke();
    }
    g.restore();
  }
}

// El LED (tipo SMD): cuerpo blanco cuadrado, lente redonda amarilla (el fósforo) y patas doradas. (x, y): el centro;
// s: 1 ≈ 360 px de ancho. luz (0..1): encendido (blanco rosado que se derrama).
export function led(g, x, y, s, luz = 0, t = 0) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = "rgba(0,0,0,0.35)"; g.beginPath(); g.ellipse(10, 150, 200, 34, 0, 0, Math.PI * 1.98); g.fill();
  // las patas
  const pg = g.createLinearGradient(0, -60, 0, 60); pg.addColorStop(0, "#fff1b8"); pg.addColorStop(0.5, "#d9a93a"); pg.addColorStop(1, "#8a6418");
  g.fillStyle = pg; k.redondo(g, -215, -70, 60, 140, 10); g.fill(); k.redondo(g, 155, -70, 60, 140, 10); g.fill();
  // el cuerpo
  const cg = g.createLinearGradient(-180, -150, 180, 150); cg.addColorStop(0, "#ffffff"); cg.addColorStop(0.6, "#e6e2dc"); cg.addColorStop(1, "#b9b3aa");
  g.fillStyle = cg; k.redondo(g, -180, -145, 360, 290, 26); g.fill();
  g.strokeStyle = "rgba(120,110,100,0.5)"; g.lineWidth = 4; k.redondo(g, -180, -145, 360, 290, 26); g.stroke();
  // la lente
  const lg = g.createRadialGradient(-30, -30, 10, 0, 0, 120);
  lg.addColorStop(0, `rgb(255,${Math.round(mez(236, 250, luz))},${Math.round(mez(150, 245, luz))})`); lg.addColorStop(1, `rgb(${Math.round(mez(225, 255, luz))},${Math.round(mez(185, 200, luz))},${Math.round(mez(60, 220, luz))})`);
  g.fillStyle = lg; g.beginPath(); g.arc(0, 0, 115, 0, Math.PI * 1.98); g.fill();
  g.strokeStyle = "rgba(150,120,40,0.6)"; g.lineWidth = 5; g.stroke();
  // el chip diminuto dentro
  g.fillStyle = luz > 0.5 ? "#fff" : "#3d3a40"; g.fillRect(-16, -16, 32, 32);
  g.strokeStyle = "rgba(220,190,90,0.9)"; g.lineWidth = 3; g.beginPath(); g.moveTo(-16, -8); g.quadraticCurveTo(-60, -50, -90, -10); g.stroke();
  // la luz
  if (luz > 0.01) {
    g.globalCompositeOperation = "lighter";
    const hg = g.createRadialGradient(0, 0, 0, 0, 0, 700 + 30 * Math.sin(t * 5)); hg.addColorStop(0, `rgba(255,245,250,${0.95 * luz})`); hg.addColorStop(0.18, `rgba(255,170,215,${0.55 * luz})`); hg.addColorStop(1, "rgba(255,120,180,0)");
    g.fillStyle = hg; g.fillRect(-720, -720, 1440, 1440);
  }
  g.restore();
}

// Un grano de arroz. (x, y): el centro; s: 1 ≈ 760 px de largo. ang: el giro.
export function arroz(g, x, y, s, ang = 0) {
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
  g.fillStyle = "rgba(0,0,0,0.3)"; g.beginPath(); g.ellipse(14, 90, 370, 40, 0, 0, Math.PI * 1.98); g.fill();
  const ag = g.createLinearGradient(0, -120, 0, 120); ag.addColorStop(0, "#fffdf6"); ag.addColorStop(0.55, "#eee6d2"); ag.addColorStop(1, "#c9bea4");
  g.fillStyle = ag; g.beginPath(); g.ellipse(0, 0, 380, 130, 0, 0, Math.PI * 1.98); g.fill();
  g.strokeStyle = "rgba(170,155,120,0.5)"; g.lineWidth = 4; g.stroke();
  g.strokeStyle = "rgba(190,175,140,0.35)"; g.lineWidth = 3; for (const yy of [-40, 10, 55]) { g.beginPath(); g.ellipse(0, yy, 330, 18, 0, Math.PI * 0.1, Math.PI * 0.9); g.stroke(); }
  g.fillStyle = "rgba(255,255,255,0.7)"; g.beginPath(); g.ellipse(-120, -70, 150, 20, -0.08, 0, Math.PI * 1.98); g.fill();
  g.restore();
}

// Una velita: el cilindro de cera con gotas, la mecha y la llama que tiembla. (x, y): la base; s: 1 ≈ 300 px de alto.
export function vela(g, x, y, s, t = 0, semilla = 0, brillo = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const w = 46, h = 220;
  // el resplandor
  if (brillo > 0.01) {
    g.save(); g.globalCompositeOperation = "lighter";
    const rg = g.createRadialGradient(0, -h - 40, 5, 0, -h - 40, 260); rg.addColorStop(0, `rgba(255,190,90,${0.55 * brillo})`); rg.addColorStop(0.4, `rgba(255,140,40,${0.2 * brillo})`); rg.addColorStop(1, "rgba(255,120,30,0)");
    g.fillStyle = rg; g.fillRect(-260, -h - 300, 520, 520); g.restore();
  }
  // la cera
  const cg = g.createLinearGradient(-w, 0, w, 0); cg.addColorStop(0, "#c98f5a"); cg.addColorStop(0.35, "#fff1d6"); cg.addColorStop(0.7, "#f2d3a6"); cg.addColorStop(1, "#a8703f");
  g.fillStyle = cg; g.fillRect(-w, -h, 2 * w, h);
  g.beginPath(); g.ellipse(0, -h, w, 12, 0, 0, Math.PI * 1.98); g.fillStyle = "#ffe8c2"; g.fill();
  for (const [dx, l] of [[-26, 40 + (semilla % 3) * 10], [12, 28], [30, 55 - (semilla % 2) * 15]]) { g.fillStyle = "#fff4e0"; g.beginPath(); g.ellipse(dx, -h + l / 2, 7, l / 2, 0, 0, Math.PI * 1.98); g.fill(); }
  // la mecha y la llama
  g.strokeStyle = "#2b1d14"; g.lineWidth = 4; g.beginPath(); g.moveTo(0, -h); g.lineTo(2, -h - 18); g.stroke();
  const ti = Math.sin(t * 9 + semilla) * 0.08 + Math.sin(t * 23 + semilla * 2) * 0.04, alto = 70 * (1 + ti);
  g.save(); g.translate(0, -h - 14); g.rotate(Math.sin(t * 5 + semilla) * 0.06);
  const fg = g.createRadialGradient(0, -alto * 0.35, 2, 0, -alto * 0.3, alto * 0.7); fg.addColorStop(0, "#fffbe6"); fg.addColorStop(0.35, "#ffd36b"); fg.addColorStop(0.75, "#ff8a1f"); fg.addColorStop(1, "rgba(255,90,20,0)");
  g.fillStyle = fg; g.beginPath(); g.moveTo(0, -alto); g.bezierCurveTo(22, -alto * 0.5, 20, 0, 0, 4); g.bezierCurveTo(-20, 0, -22, -alto * 0.5, 0, -alto); g.fill();
  g.fillStyle = "rgba(90,140,255,0.55)"; g.beginPath(); g.ellipse(0, -4, 7, 9, 0, 0, Math.PI * 1.98); g.fill();
  g.restore();
  g.restore();
}

// Un labial: el estuche dorado y la barra rosa cortada en bisel. (x, y): la base; s: 1 ≈ 420 px de alto. color: "r,g,b".
export function labial(g, x, y, s, color = "226,74,128") {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = "rgba(0,0,0,0.3)"; g.beginPath(); g.ellipse(0, 6, 90, 18, 0, 0, Math.PI * 1.98); g.fill();
  const og = g.createLinearGradient(-70, 0, 70, 0); og.addColorStop(0, "#7a5a1e"); og.addColorStop(0.3, "#f7e2a0"); og.addColorStop(0.6, "#c9a24b"); og.addColorStop(1, "#6b4c16");
  g.fillStyle = og; g.fillRect(-70, -200, 140, 200);
  g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(-70, -205, 140, 10);
  const [r, gg, b] = color.split(",").map(Number);
  const bg = g.createLinearGradient(-48, 0, 48, 0); bg.addColorStop(0, `rgb(${r * 0.6},${gg * 0.6},${b * 0.6})`); bg.addColorStop(0.4, `rgb(${Math.min(255, r * 1.15)},${Math.min(255, gg * 1.2)},${Math.min(255, b * 1.15)})`); bg.addColorStop(1, `rgb(${r * 0.55},${gg * 0.55},${b * 0.55})`);
  g.fillStyle = bg; g.beginPath(); g.moveTo(-48, -205); g.lineTo(-48, -340); g.lineTo(48, -410); g.lineTo(48, -205); g.closePath(); g.fill();
  g.fillStyle = "rgba(255,255,255,0.35)"; g.fillRect(-30, -390, 10, 170);
  g.restore();
}
