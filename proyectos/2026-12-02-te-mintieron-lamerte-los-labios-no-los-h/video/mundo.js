// Lo que comparten los planos: el velo del subtítulo, la marca de agua, la piel de la cara y los labios grandes
// (que se resecan y se agrietan, o brillan con el gloss).
import * as k from "#kit";
import { loadImage } from "@napi-rs/canvas";
import { fileURLToPath } from "node:url";

const { mez, azar } = k;

export function velo(g, al = 0.45) {
  if (al <= 0.01) return;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const gr = g.createLinearGradient(0, 220, 0, 620);
  gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(0.3, `rgba(20,6,10,${al})`); gr.addColorStop(0.7, `rgba(20,6,10,${al})`); gr.addColorStop(1, "rgba(0,0,0,0)");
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

// La piel de la cara, lisa y con brillo: llena todo. brilloX (0..1): por dónde pasa el reflejo de luz.
export function piel(g, t, brilloX = -1, brilloAl = 0) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const pg = g.createRadialGradient(540, 820, 100, 540, 960, 1300); pg.addColorStop(0, "#f6d2b8"); pg.addColorStop(0.6, "#e3a888"); pg.addColorStop(1, "#a9684c");
  g.fillStyle = pg; g.fillRect(0, 0, 1080, 1920);
  // los poros, muy suaves
  g.globalAlpha = 0.06; g.fillStyle = "#7a3e28";
  for (const p of POROS) { g.beginPath(); g.arc(p.x, p.y, p.r, 0, Math.PI * 1.98); g.fill(); }
  g.globalAlpha = 1;
  if (brilloAl > 0.01) {
    g.globalCompositeOperation = "lighter";
    const x = mez(-300, 1380, brilloX), bg = g.createLinearGradient(x - 260, 0, x + 260, 0);
    bg.addColorStop(0, "rgba(255,240,230,0)"); bg.addColorStop(0.5, `rgba(255,240,230,${0.35 * brilloAl})`); bg.addColorStop(1, "rgba(255,240,230,0)");
    g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  }
  g.restore();
}
const azP = azar(5);
const POROS = Array.from({ length: 500 }, () => ({ x: azP() * 1080, y: azP() * 1920, r: 1 + azP() * 2.2 }));

// Los labios cerrados, grandes. Centro (cx, cy), ancho w. seco (0..1): opacos, con grietas y pielecitas.
// gloss (0..1): mojados, rosas y con reflejos. t: para los reflejos.
const azG = azar(9);
const GRIETAS = Array.from({ length: 26 }, (_, i) => {
  const arriba = i % 2 === 0, x = mez(-380, 380, (i + azG() * 0.6) / 26);
  const pts = []; let px = x, py = arriba ? -40 : 30; const n = 5;
  for (let j = 0; j <= n; j++) { pts.push([px, py]); px += (azG() - 0.5) * 14; py += (arriba ? -1 : 1) * (14 + azG() * 12); }
  return { arriba, pts, t0: azG() * 0.6 };
});
const PIELES = Array.from({ length: 18 }, () => ({ x: (azG() - 0.5) * 640, y: 40 + azG() * 110, r: 8 + azG() * 14, a: azG() * 6 }));
function forma(g) {
  // el labio de arriba (con su arco) y el de abajo, juntos
  g.beginPath(); g.moveTo(-470, 0);
  g.bezierCurveTo(-330, -150, -120, -190, -20, -140); g.quadraticCurveTo(0, -128, 20, -140);
  g.bezierCurveTo(120, -190, 330, -150, 470, 0);
  g.bezierCurveTo(330, 230, -330, 230, -470, 0); g.closePath();
}
export function labios(g, cx, cy, w, { seco = 0, gloss = 0, t = 0 } = {}) {
  const s = w / 1000;
  g.save(); g.translate(cx, cy); g.scale(s, s);
  // la sombra alrededor
  g.save(); g.shadowColor = "rgba(90,30,30,0.45)"; g.shadowBlur = 40; forma(g); g.fillStyle = "#b4506e"; g.fill(); g.restore();
  // el color: rosa vivo → apagado y morado al secarse
  const lg = g.createLinearGradient(0, -190, 0, 220);
  const top = [mez(222, 176, seco), mez(96, 112, seco), mez(132, 128, seco)], bot = [mez(176, 140, seco), mez(52, 82, seco), mez(92, 100, seco)];
  lg.addColorStop(0, `rgb(${top.map(Math.round)})`); lg.addColorStop(1, `rgb(${bot.map(Math.round)})`);
  forma(g); g.fillStyle = lg; g.fill();
  g.save(); forma(g); g.clip();
  // las líneas verticales de los labios
  g.strokeStyle = `rgba(110,30,55,${0.18 + 0.25 * seco})`; g.lineWidth = 3;
  for (let i = -9; i <= 9; i++) { const x = i * 46; g.beginPath(); g.moveTo(x, -10); g.quadraticCurveTo(x * 1.05, -80, x * 0.9, -150); g.stroke(); g.beginPath(); g.moveTo(x, 10); g.quadraticCurveTo(x * 1.05, 100, x * 0.95, 200); g.stroke(); }
  // la comisura: la línea entre los labios
  g.strokeStyle = "rgba(70,12,30,0.85)"; g.lineWidth = 9; g.lineCap = "round";
  g.beginPath(); g.moveTo(-460, 2); g.bezierCurveTo(-250, 34, -90, 14, 0, 24); g.bezierCurveTo(90, 14, 250, 34, 460, 2); g.stroke();
  // las grietas, que crecen con seco
  if (seco > 0.01) {
    g.strokeStyle = `rgba(90,20,40,${0.75 * Math.min(1, seco * 1.5)})`; g.lineWidth = 4;
    for (const c of GRIETAS) {
      const u = Math.max(0, Math.min(1, (seco - c.t0 * 0.5) / 0.5)); if (u <= 0) continue;
      const n = Math.max(1, Math.round((c.pts.length - 1) * u));
      g.beginPath(); g.moveTo(...c.pts[0]); for (let j = 1; j <= n; j++) g.lineTo(...c.pts[j]); g.stroke();
    }
    // las pielecitas que se levantan
    for (const p of PIELES) {
      const u = Math.max(0, (seco - 0.4) / 0.6); if (u <= 0) continue;
      g.fillStyle = `rgba(245,215,215,${0.55 * u})`; g.beginPath();
      for (let j = 0; j < 5; j++) { const a = p.a + j * 1.256, r = p.r * (0.6 + 0.4 * ((j * 37) % 5) / 5); g.lineTo(p.x + Math.cos(a) * r, p.y + Math.sin(a) * r * 0.7); }
      g.closePath(); g.fill();
    }
    g.fillStyle = `rgba(230,200,205,${0.18 * seco})`; g.fillRect(-500, -200, 1000, 440);
  }
  // el brillo: un poco al natural, mucho con el gloss
  g.globalCompositeOperation = "lighter";
  const b = (0.35 * (1 - seco) + gloss) ;
  if (b > 0.01) {
    const d = Math.sin(t * 1.5) * 20;
    const luz = (x, y, rx, ry, a, al) => { g.save(); g.translate(x, y); g.rotate(a); g.scale(rx, ry); const rg = g.createRadialGradient(0, 0, 0, 0, 0, 1); rg.addColorStop(0, `rgba(255,240,248,${al})`); rg.addColorStop(0.5, `rgba(255,225,240,${al * 0.45})`); rg.addColorStop(1, "rgba(255,220,240,0)"); g.fillStyle = rg; g.beginPath(); g.arc(0, 0, 1, 0, Math.PI * 1.98); g.fill(); g.restore(); };
    luz(-150 + d, 108, 190, 40, -0.05, 0.6 * b); luz(160 + d, 110, 150, 32, 0.05, 0.5 * b);
    luz(-200, -92, 120, 24, 0.35, 0.45 * b); luz(200, -92, 120, 24, -0.35, 0.45 * b);
    luz(-120 + d * 0.5, 100, 60, 12, -0.05, 0.7 * b); luz(0, -120, 40, 14, 0, 0.35 * b);
    if (gloss > 0.01) { g.fillStyle = `rgba(255,140,190,${0.22 * gloss})`; g.fillRect(-500, -200, 1000, 440); }
  }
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

// la noche: oscuro con luces de la calle desenfocadas
const azN = azar(44);
const BOKEH = Array.from({ length: 22 }, () => ({ x: azN() * 1080, y: 300 + azN() * 1400, r: 40 + azN() * 90, c: ["255,170,80", "255,90,160", "120,160,255", "255,220,150"][Math.floor(azN() * 4)], f: azN() * 6 }));
export function noche(g, t, al = 1, conFondo = true) {
  if (conFondo) { const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#0b0610"); bg.addColorStop(1, "#05030a"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); }
  g.save(); g.globalCompositeOperation = "lighter";
  for (const b of BOKEH) { const x = b.x + Math.sin(t * 0.4 + b.f) * 20, a = (0.16 + 0.06 * Math.sin(t * 1.5 + b.f)) * al;
    const rg = g.createRadialGradient(x, b.y, 0, x, b.y, b.r); rg.addColorStop(0, `rgba(${b.c},${a})`); rg.addColorStop(0.7, `rgba(${b.c},${a * 0.5})`); rg.addColorStop(1, `rgba(${b.c},0)`); g.fillStyle = rg; g.fillRect(x - b.r, b.y - b.r, 2 * b.r, 2 * b.r); }
  g.restore();
}

// Una enzima: una bolita morada con boca que muerde (abre y cierra) y un ojito. (x, y): el centro; r: el radio.
// ang: hacia dónde mira; muerde (0..1): cuánto abre la boca.
export function enzima(g, x, y, r, ang = 0, muerde = 0.5, al = 1) {
  if (al <= 0.01) return;
  g.save(); g.globalAlpha *= al; g.translate(x, y); g.rotate(ang);
  const a = 0.15 + 0.55 * muerde;
  const eg = g.createRadialGradient(-r * 0.3, -r * 0.35, r * 0.1, 0, 0, r); eg.addColorStop(0, "#d9a6ff"); eg.addColorStop(0.6, "#9a4fe0"); eg.addColorStop(1, "#5e2399");
  g.fillStyle = eg; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, r, a, Math.PI * 2 - a); g.closePath(); g.fill();
  g.strokeStyle = "rgba(60,10,100,0.6)"; g.lineWidth = r * 0.06; g.stroke();
  // los dientecitos
  g.fillStyle = "#fff"; for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const d = r * (0.35 + i * 0.22), aa = s * a; const px = Math.cos(aa) * d, py = Math.sin(aa) * d; g.beginPath(); g.moveTo(px, py); g.lineTo(px + Math.cos(aa) * r * 0.12 - s * Math.sin(aa) * -r * 0.1, py + Math.sin(aa) * r * 0.12 + s * Math.cos(aa) * -r * 0.1 * -1); g.lineTo(px + Math.cos(aa) * r * 0.2, py + Math.sin(aa) * r * 0.2); g.fill(); }
  g.fillStyle = "#fff"; g.beginPath(); g.arc(-r * 0.05, -r * 0.5, r * 0.16, 0, Math.PI * 1.98); g.fill();
  g.fillStyle = "#1a0830"; g.beginPath(); g.arc(r * 0.0, -r * 0.5, r * 0.08, 0, Math.PI * 1.98); g.fill();
  g.globalCompositeOperation = "lighter"; g.fillStyle = "rgba(255,255,255,0.35)"; g.beginPath(); g.ellipse(-r * 0.4, -r * 0.2, r * 0.18, r * 0.1, -0.6, 0, Math.PI * 1.98); g.fill();
  g.restore();
}

// la punta de la lengua, saliendo de entre los labios (y: la línea entre los labios)
export function lengua(g, x, y, s) {
  if (s <= 0.01) return;
  g.save(); g.translate(x, y); g.scale(s, s);
  // la boca entreabierta
  g.fillStyle = "#4a0f1f"; g.beginPath(); g.ellipse(0, 4, 135, 22, 0, 0, Math.PI * 1.98); g.fill();
  // la lengua: sale de la boca y cae sobre el labio de abajo
  const lg = g.createLinearGradient(0, 0, 0, 150); lg.addColorStop(0, "#c4475f"); lg.addColorStop(0.5, "#ec7086"); lg.addColorStop(1, "#d65a72");
  g.fillStyle = lg; g.beginPath(); g.moveTo(-105, 6); g.bezierCurveTo(-115, 95, -60, 150, 0, 150); g.bezierCurveTo(60, 150, 115, 95, 105, 6); g.closePath(); g.fill();
  g.strokeStyle = "rgba(140,30,55,0.55)"; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 20); g.quadraticCurveTo(4, 80, 0, 128); g.stroke();
  g.globalCompositeOperation = "lighter"; g.fillStyle = "rgba(255,225,235,0.4)"; g.beginPath(); g.ellipse(-38, 70, 30, 46, 0.2, 0, Math.PI * 1.98); g.fill();
  g.restore();
}

