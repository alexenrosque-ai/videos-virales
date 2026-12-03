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


// El restaurante a media luz: pared granate oscura, puntos de luz cálida desenfocados (otras velas, lámparas).
export function restaurante(g, t, luz = 1) {
  const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#1a0b0c"); bg.addColorStop(0.55, "#2a1212"); bg.addColorStop(1, "#0c0505");
  g.fillStyle = bg; g.fillRect(-600, -600, 2280, 3120);
  g.save(); g.globalCompositeOperation = "lighter";
  for (let i = 0; i < 26; i++) {
    const x = (i * 211) % 1300 - 110, y = 260 + ((i * 157) % 760), r = 30 + (i % 4) * 16, a = (0.1 + 0.07 * Math.sin(t * 2.4 + i)) * luz;
    const rg = g.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, `rgba(255,180,100,${a})`); rg.addColorStop(1, "rgba(255,140,60,0)");
    g.fillStyle = rg; g.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  g.restore();
}

// La mesa: mantel oscuro que sale por debajo del cuadro, con su borde en (y). La vela encima va aparte (vela).
export function mesa(g, y = 1500) {
  const mg = g.createLinearGradient(0, y, 0, y + 500); mg.addColorStop(0, "#4a2622"); mg.addColorStop(0.15, "#3a1c19"); mg.addColorStop(1, "#160909");
  g.fillStyle = mg; g.beginPath(); g.moveTo(-600, y + 40); g.quadraticCurveTo(540, y - 30, 1680, y + 40); g.lineTo(1680, 2600); g.lineTo(-600, 2600); g.closePath(); g.fill();
  g.strokeStyle = "rgba(255,190,140,0.18)"; g.lineWidth = 3; g.beginPath(); g.moveTo(-600, y + 40); g.quadraticCurveTo(540, y - 30, 1680, y + 40); g.stroke();
}

// La luz de la vela sobre todo: un tinte cálido que sale de (x, y) y oscurece lo lejano.
export function luzVela(g, x, y, t, al = 1, r = 900) {
  const tiembla = 1 + 0.04 * Math.sin(t * 11) + 0.03 * Math.sin(t * 23);
  g.save(); g.globalCompositeOperation = "lighter";
  const rg = g.createRadialGradient(x, y, 10, x, y, r * tiembla); rg.addColorStop(0, `rgba(255,170,80,${0.3 * al})`); rg.addColorStop(0.5, `rgba(255,120,50,${0.1 * al})`); rg.addColorStop(1, "rgba(255,100,40,0)");
  g.fillStyle = rg; g.fillRect(x - r * 1.1, y - r * 1.1, r * 2.2, r * 2.2); g.restore();
  g.save(); g.globalCompositeOperation = "multiply";
  const sg = g.createRadialGradient(x, y, r * 0.3, x, y, r * 1.4); sg.addColorStop(0, "rgba(255,255,255,1)"); sg.addColorStop(1, `rgba(${Math.round(255 - 200 * al)},${Math.round(255 - 215 * al)},${Math.round(255 - 205 * al)},1)`);
  g.fillStyle = sg; g.fillRect(-600, -600, 2280, 3120); g.restore();
}

// Él, de espaldas en primer plano (silueta oscura: nuca con pelo corto, hombros, chaqueta). (x, y): la nuca; s: escala.
export function elEspalda(g, x, y, s = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const cg = g.createLinearGradient(-300, 0, 300, 0); cg.addColorStop(0, "#0b0a0e"); cg.addColorStop(0.5, "#1c1820"); cg.addColorStop(1, "#08070a");
  g.fillStyle = cg; g.beginPath(); g.moveTo(-90, 120); g.bezierCurveTo(-200, 150, -330, 190, -360, 420); g.lineTo(-360, 900); g.lineTo(360, 900); g.lineTo(360, 420); g.bezierCurveTo(330, 190, 200, 150, 90, 120); g.closePath(); g.fill();
  g.fillStyle = "#2a1a14"; g.beginPath(); g.moveTo(-70, 60); g.lineTo(70, 60); g.lineTo(85, 140); g.lineTo(-85, 140); g.closePath(); g.fill();
  const hg = g.createRadialGradient(-30, -60, 10, 0, -20, 170); hg.addColorStop(0, "#2a1d17"); hg.addColorStop(1, "#0d0907");
  g.fillStyle = hg; g.beginPath(); g.ellipse(0, -30, 120, 140, 0, 0, Math.PI * 1.98); g.fill();
  g.strokeStyle = "rgba(255,170,90,0.35)"; g.lineWidth = 5; g.beginPath(); g.ellipse(0, -30, 120, 140, 0, -Math.PI * 0.95, -Math.PI * 0.35); g.stroke();
  g.restore();
}

// Una cuchara de plata, vista de arriba: el cuenco en (x, y), el mango hacia abajo a la derecha. s: 1 ≈ el cuenco de
// 300 × 420. reflejo(g): lo que se ve dentro del cuenco, en coordenadas del cuenco (centro 0,0), ya recortado.
export function cuchara(g, x, y, s, ang = 0, reflejo = null) {
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
  g.save(); g.fillStyle = "rgba(0,0,0,0.35)"; g.beginPath(); g.ellipse(14, 24, 160, 220, 0, 0, Math.PI * 1.98); g.fill(); g.restore();
  const mg = g.createLinearGradient(-30, 0, 30, 0); mg.addColorStop(0, "#5c5f66"); mg.addColorStop(0.45, "#e9ecf0"); mg.addColorStop(1, "#6d7078");
  g.fillStyle = mg; g.beginPath(); g.moveTo(-22, 190); g.bezierCurveTo(-14, 400, -40, 700, -34, 900); g.lineTo(34, 900); g.bezierCurveTo(40, 700, 14, 400, 22, 190); g.closePath(); g.fill();
  const og = g.createRadialGradient(-40, -60, 20, 0, 0, 230); og.addColorStop(0, "#f4f6f9"); og.addColorStop(0.6, "#9da2aa"); og.addColorStop(1, "#4b4e55");
  g.fillStyle = og; g.beginPath(); g.ellipse(0, 0, 150, 210, 0, 0, Math.PI * 1.98); g.fill();
  if (reflejo) { g.save(); g.beginPath(); g.ellipse(0, 0, 132, 190, 0, 0, Math.PI * 1.98); g.clip(); reflejo(g); g.restore(); }
  g.strokeStyle = "rgba(255,255,255,0.55)"; g.lineWidth = 6; g.beginPath(); g.ellipse(0, 0, 146, 206, 0, Math.PI * 1.05, Math.PI * 1.6); g.stroke();
  g.fillStyle = "rgba(255,255,255,0.4)"; g.beginPath(); g.ellipse(-60, -95, 28, 60, -0.4, 0, Math.PI * 1.98); g.fill();
  g.restore();
}
