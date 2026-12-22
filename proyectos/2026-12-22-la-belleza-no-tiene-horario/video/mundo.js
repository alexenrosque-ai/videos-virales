// Lo que comparten los planos (la misma familia de «Mi mamá quedó oliendo a buñuelo»): el velo, la marca, la sala de
// Navidad, la mamá en bata y rulos, la hija de perfil; y aquí, la tele y el control.
import * as k from "#kit";
import { loadImage, createCanvas } from "@napi-rs/canvas";
import { fileURLToPath } from "node:url";
import { chica } from "#piezas/chica-perfil.js";

const { mez, azar, suave: su, tramo: tr } = k;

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
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = al;
  g.shadowColor = "rgba(0,0,0,0.35)"; g.shadowBlur = 6; g.drawImage(LOGO, REC.x, REC.y, REC.w, REC.h, x, y, w, h); g.restore();
}
export { LOGO, REC };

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

// ——— La sala de Navidad ———
const NAVIDAD = ["255,70,60", "80,220,110", "255,200,80", "90,150,255"];
const azN = azar(53);
const LUCES = Array.from({ length: 18 }, (_, i) => ({ x: -60 + i * 72, c: NAVIDAD[i % 4], f: azN() * 6 }));
// el arbolito: pisos de ramas verdes, bolas, luces que titilan y la estrella. (x, y): la base; s: la escala; chispa
// (0..1): un golpe de brillo en todas las luces.
const azA = azar(9);
const BOLAS = Array.from({ length: 22 }, () => ({ u: azA(), v: 0.12 + azA() * 0.85, c: ["#d8343a", "#f2c14e", "#e9e2d6", "#3a7bd5"][Math.floor(azA() * 4)] }));
const FOCOS = Array.from({ length: 30 }, () => ({ u: azA(), v: 0.08 + azA() * 0.9, c: NAVIDAD[Math.floor(azA() * 4)], f: azA() * 6 }));
export function arbolito(g, t, x, y, s = 1, chispa = 0, luz = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const H = 900, W = 560;
  // la matera
  g.fillStyle = "#8e1f22"; g.beginPath(); g.moveTo(-90, 0); g.lineTo(90, 0); g.lineTo(70, 110); g.lineTo(-70, 110); g.closePath(); g.fill();
  g.fillStyle = "#e9c66a"; g.fillRect(-96, -10, 192, 22);
  g.fillStyle = "#4a2a16"; g.fillRect(-22, -60, 44, 60);
  // los pisos de ramas (de abajo arriba)
  for (let i = 0; i < 5; i++) {
    const b = -40 - i * (H - 120) / 5, w = W * (1 - i * 0.18) / 2, h = (H - 60) / 4;
    const gr = g.createLinearGradient(-w, 0, w, 0); gr.addColorStop(0, "#0f3d22"); gr.addColorStop(0.45, "#2c8a4a"); gr.addColorStop(1, "#0c2f1a");
    g.fillStyle = gr; g.beginPath(); g.moveTo(0, b - h);
    g.quadraticCurveTo(w * 0.4, b - h * 0.4, w, b); g.quadraticCurveTo(w * 0.5, b - 18, 0, b + 8); g.quadraticCurveTo(-w * 0.5, b - 18, -w, b); g.quadraticCurveTo(-w * 0.4, b - h * 0.4, 0, b - h);
    g.fill();
  }
  const pos = (u, vv) => { const yy = -40 - vv * (H - 120); const w = (W / 2) * (1 - vv * 0.92); return [(u * 2 - 1) * w * 0.85, yy]; };
  for (const b of BOLAS) { const [bx, by] = pos(b.u, b.v); const r = 18 * (1 - b.v * 0.4); const bg = g.createRadialGradient(bx - r * 0.4, by - r * 0.4, 1, bx, by, r); bg.addColorStop(0, "#fff"); bg.addColorStop(0.3, b.c); bg.addColorStop(1, "rgba(0,0,0,0.6)"); g.fillStyle = bg; g.beginPath(); g.arc(bx, by, r, 0, Math.PI * 1.98); g.fill(); }
  g.save(); g.globalCompositeOperation = "lighter";
  for (const f of FOCOS) { const [fx, fy] = pos(f.u, f.v); const on = Math.min(1, (0.55 + 0.45 * Math.sin(t * 3 + f.f)) * luz + chispa); g.fillStyle = `rgba(${f.c},${0.95 * on})`; g.beginPath(); g.arc(fx, fy, 7, 0, Math.PI * 1.98); g.fill(); k.brillo(g, fx, fy, 60 + 60 * chispa, f.c, 0.45 * on); }
  // la estrella
  const sy = -40 - H + 70, br = Math.min(1.4, 0.7 + 0.3 * Math.sin(t * 2.5) + chispa);
  k.brillo(g, 0, sy, 200, "255,220,140", 0.6 * br * luz);
  g.restore();
  g.fillStyle = "#ffd977"; g.beginPath();
  for (let i = 0; i < 10; i++) { const r = i % 2 ? 22 : 54, a = -Math.PI / 2 + (i * Math.PI) / 5; g.lineTo(Math.cos(a) * r, sy + Math.sin(a) * r); }
  g.closePath(); g.fill();
  g.restore();
}
// la sala: pared cálida, la guirnalda de luces, la ventana de noche y el arbolito detrás de la familia
export function sala(g, t, { chispa = 0, luz = 1 } = {}) {
  const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#3a1a16"); bg.addColorStop(0.6, "#25100e"); bg.addColorStop(1, "#120706");
  g.fillStyle = bg; g.fillRect(-600, -600, 2280, 3120);
  // la ventana de noche, con la luna (izquierda)
  g.fillStyle = "#0d1430"; g.fillRect(40, 470, 300, 420); g.fillStyle = "#f4ecd0"; g.beginPath(); g.arc(250, 560, 34, 0, Math.PI * 1.98); g.fill();
  g.fillStyle = "#0d1430"; g.beginPath(); g.arc(266, 550, 30, 0, Math.PI * 1.98); g.fill();
  g.strokeStyle = "#5a3424"; g.lineWidth = 16; g.strokeRect(40, 470, 300, 420); g.beginPath(); g.moveTo(190, 470); g.lineTo(190, 890); g.moveTo(40, 680); g.lineTo(340, 680); g.stroke();
  const cal = g.createRadialGradient(720, 820, 60, 720, 820, 900); cal.addColorStop(0, `rgba(255,170,90,${0.38 * luz})`); cal.addColorStop(1, "rgba(255,150,80,0)");
  g.fillStyle = cal; g.fillRect(-600, -600, 2280, 3120);
  g.strokeStyle = "rgba(20,40,20,0.9)"; g.lineWidth = 4; g.beginPath(); g.moveTo(-80, 330);
  for (const b of LUCES) g.lineTo(b.x, 350 + 46 * Math.sin(b.x * 0.009)); g.stroke();
  g.save(); g.globalCompositeOperation = "lighter";
  for (const b of LUCES) { const y = 362 + 46 * Math.sin(b.x * 0.009), on = Math.min(1, (0.55 + 0.45 * Math.sin(t * 3 + b.f)) * luz + chispa); g.fillStyle = `rgba(${b.c},${0.95 * on})`; g.beginPath(); g.ellipse(b.x, y, 10, 15, 0, 0, Math.PI * 1.98); g.fill(); k.brillo(g, b.x, y, 80, b.c, 0.5 * on); }
  g.restore();
  arbolito(g, t, 760, 1260, 0.95, chispa, luz);
  sofa(g);
}
// el sofá detrás de la familia: el espaldar y los cojines, de lado a lado, hasta abajo
export function sofa(g, y = 1430) {
  const sg = g.createLinearGradient(0, y, 0, y + 600); sg.addColorStop(0, "#7a2a24"); sg.addColorStop(1, "#3a100e");
  g.fillStyle = sg; k.redondo(g, -200, y, 1480, 900, 60); g.fill();
  g.strokeStyle = "rgba(0,0,0,0.25)"; g.lineWidth = 6;
  for (const x of [180, 540, 900]) { g.beginPath(); g.moveTo(x, y + 30); g.lineTo(x, y + 300); g.stroke(); }
  g.fillStyle = "rgba(255,200,170,0.12)"; k.redondo(g, -200, y, 1480, 14, 7); g.fill();
}

// ——— La familia ———
// Una persona de frente, hasta el pecho, con su suéter navideño. (x, y): el centro de la cabeza; s: la escala (la
// cabeza mide 2 × 120 · s). o.tipo: "papa" (pelo corto y bigote), "abuela" (moño gris y gafas), "hija" (pelo largo
// castaño), "primo" (niño con gorrito); o.ojeras (0..1); o.cierra (0..1): el parpadeo; o.sonrie (0..1).
const PERS = {
  papa: { piel: ["#e2a984", "#b97a58"], pelo: "#2e2019", sueter: ["#b3262c", "#7c1418"], dib: "#f3ead8" },
  abuela: { piel: ["#efc3a4", "#c48d6c"], pelo: "#cfcac4", sueter: ["#1f6b3a", "#11482a"], dib: "#f3ead8" },
  hija: { piel: ["#f3c9ac", "#cf9878"], pelo: "#5a3420", sueter: ["#2c5aa8", "#1b3a78"], dib: "#f3ead8" },
  primo: { piel: ["#d79b74", "#a86c4c"], pelo: "#1e1512", sueter: ["#e0a23a", "#a8701c"], dib: "#8e1f22" },
};
export function persona(g, x, y, s, o = {}) {
  const P = PERS[o.tipo || "papa"], R = 120;
  g.save(); g.translate(x, y); g.scale(s, s);
  // el pelo de atrás (hija: melena larga)
  if (o.tipo === "hija") { g.fillStyle = P.pelo; g.beginPath(); g.ellipse(0, 60, 150, 230, 0, 0, Math.PI * 1.98); g.fill(); }
  // el suéter (hombros) con su franja navideña
  const sg = g.createLinearGradient(-260, 0, 260, 0); sg.addColorStop(0, P.sueter[1]); sg.addColorStop(0.5, P.sueter[0]); sg.addColorStop(1, P.sueter[1]);
  g.fillStyle = sg; g.beginPath(); g.moveTo(-70, 100); g.bezierCurveTo(-200, 130, -270, 200, -280, 420); g.lineTo(280, 420); g.bezierCurveTo(270, 200, 200, 130, 70, 100); g.closePath(); g.fill();
  g.save(); g.clip();
  g.fillStyle = P.dib; g.fillRect(-300, 250, 600, 16); g.fillRect(-300, 320, 600, 16);
  g.beginPath(); for (let i = -6; i <= 6; i++) { g.moveTo(i * 46 - 16, 293); g.lineTo(i * 46, 275); g.lineTo(i * 46 + 16, 293); g.lineTo(i * 46, 311); g.closePath(); } g.fill();
  g.restore();
  // el cuello
  g.fillStyle = P.piel[1]; g.fillRect(-40, 70, 80, 60);
  // la cabeza
  const pg = g.createRadialGradient(-30, -30, 10, 0, 0, R * 1.15); pg.addColorStop(0, P.piel[0]); pg.addColorStop(1, P.piel[1]);
  g.fillStyle = pg; g.beginPath(); g.ellipse(0, 0, R * 0.88, R, 0, 0, Math.PI * 1.98); g.fill();
  // las orejas
  g.fillStyle = P.piel[1]; for (const l of [-1, 1]) { g.beginPath(); g.ellipse(l * R * 0.88, 10, 18, 30, 0, 0, Math.PI * 1.98); g.fill(); }
  // el pelo
  g.fillStyle = P.pelo;
  if (o.tipo === "papa") { g.beginPath(); g.ellipse(0, -60, R * 0.92, 70, 0, Math.PI, Math.PI * 2); g.fill(); g.fillRect(-R * 0.9, -62, 26, 50); g.fillRect(R * 0.9 - 26, -62, 26, 50); }
  else if (o.tipo === "abuela") { g.beginPath(); g.ellipse(0, -55, R * 0.95, 80, 0, Math.PI, Math.PI * 2); g.fill(); g.beginPath(); g.arc(0, -140, 48, 0, Math.PI * 1.98); g.fill(); }
  else if (o.tipo === "hija") { g.beginPath(); g.ellipse(0, -55, R * 0.95, 82, 0, Math.PI, Math.PI * 2); g.fill(); g.beginPath(); g.moveTo(-R * 0.95, -55); g.quadraticCurveTo(-R, 60, -R * 0.8, 140); g.lineTo(-R * 0.7, -20); g.closePath(); g.fill(); g.beginPath(); g.moveTo(R * 0.95, -55); g.quadraticCurveTo(R, 60, R * 0.8, 140); g.lineTo(R * 0.7, -20); g.closePath(); g.fill(); }
  else if (o.tipo === "primo") { g.beginPath(); g.ellipse(0, -50, R * 0.9, 70, 0, Math.PI, Math.PI * 2); g.fill();
    // el gorrito de Navidad
    g.fillStyle = "#c9282e"; g.beginPath(); g.moveTo(-R * 0.85, -70); g.quadraticCurveTo(0, -230, 150, -170); g.quadraticCurveTo(40, -150, R * 0.85, -70); g.closePath(); g.fill();
    g.fillStyle = "#f6f1ea"; k.redondo(g, -R * 0.95, -92, R * 1.9, 36, 18); g.fill(); g.beginPath(); g.arc(158, -168, 24, 0, Math.PI * 1.98); g.fill(); }
  // las ojeras (moradas, debajo de los ojos)
  const oj = o.ojeras || 0;
  if (oj > 0.01) { g.fillStyle = `rgba(90,50,90,${0.55 * oj})`; for (const l of [-1, 1]) { g.beginPath(); g.ellipse(l * 42, 22, 30, 16, 0, 0, Math.PI * 1.98); g.fill(); } }
  // los ojos (se cierran con el parpadeo)
  const c = o.cierra || 0;
  for (const l of [-1, 1]) {
    g.fillStyle = "#fff"; g.beginPath(); g.ellipse(l * 42, 0, 20, 14 * (1 - c) + 1, 0, 0, Math.PI * 1.98); g.fill();
    if (c < 0.7) { g.fillStyle = "#2a1a12"; g.beginPath(); g.arc(l * 42, 1, 9 * (1 - c), 0, Math.PI * 1.98); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(l * 42 + 3, -3, 3, 0, Math.PI * 1.98); g.fill(); }
    g.strokeStyle = P.pelo === "#cfcac4" ? "#8a8580" : P.pelo; g.lineWidth = 7; g.lineCap = "round"; g.beginPath(); g.moveTo(l * 22, -34); g.quadraticCurveTo(l * 42, -44, l * 62, -34); g.stroke();
  }
  if (o.tipo === "abuela") { g.strokeStyle = "#7a5a3a"; g.lineWidth = 5; for (const l of [-1, 1]) { g.beginPath(); g.arc(l * 42, 2, 30, 0, Math.PI * 1.98); g.stroke(); } g.beginPath(); g.moveTo(-12, 0); g.lineTo(12, 0); g.stroke(); }
  // la nariz y la boca
  g.strokeStyle = "rgba(120,60,40,0.55)"; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 10); g.quadraticCurveTo(-10, 42, 4, 48); g.stroke();
  if (o.tipo === "papa") { g.fillStyle = P.pelo; k.redondo(g, -50, 56, 100, 20, 10); g.fill(); }
  const so = o.sonrie ?? 1;
  g.fillStyle = "#7a2a2a"; g.beginPath(); g.moveTo(-32, 80); g.quadraticCurveTo(0, 80 + 32 * so, 32, 80); g.quadraticCurveTo(0, 86 + 8 * so, -32, 80); g.fill();
  if (so > 0.4) { g.fillStyle = "#fff"; g.beginPath(); g.moveTo(-24, 82); g.quadraticCurveTo(0, 82 + 14 * so, 24, 82); g.closePath(); g.fill(); }
  // el rubor
  g.fillStyle = "rgba(230,110,110,0.18)"; for (const l of [-1, 1]) { g.beginPath(); g.ellipse(l * 66, 50, 22, 14, 0, 0, Math.PI * 1.98); g.fill(); }
  g.restore();
}


// ——— Los personajes y el perfume (como en «Mi mamá y el perfume para el pelo») ———
// la mamá: la chica de perfil (mira a la izquierda) con bata rosada y rulos de colores. x, y: el centro de la cabeza.
export function mama(g, x, y, esc, o = {}) {
  const H = 620 * esc;
  // la bata
  g.save(); g.translate(x, y);
  const bg = g.createLinearGradient(-0.5 * H, 0, 0.5 * H, 0); bg.addColorStop(0, "#f3a7c4"); bg.addColorStop(1, "#c76f94");
  g.fillStyle = bg; g.beginPath(); g.moveTo(-0.12 * H, 0.6 * H);
  g.bezierCurveTo(-0.35 * H, 0.68 * H, -0.5 * H, 0.8 * H, -0.52 * H, 1.6 * H); g.lineTo(0.55 * H, 1.6 * H);
  g.bezierCurveTo(0.55 * H, 0.85 * H, 0.4 * H, 0.66 * H, 0.18 * H, 0.6 * H); g.closePath(); g.fill();
  g.fillStyle = "rgba(255,255,255,0.35)"; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc((-0.4 + (i % 3) * 0.35) * H, (0.85 + Math.floor(i / 3) * 0.25) * H, 0.035 * H, 0, 7); g.fill(); }
  g.strokeStyle = "#a84f76"; g.lineWidth = 0.02 * H; g.beginPath(); g.moveTo(-0.1 * H, 0.62 * H); g.lineTo(0.05 * H, 0.95 * H); g.lineTo(0.16 * H, 0.62 * H); g.stroke();
  g.restore();
  chica(g, x, y, esc, { pelo: 0.15, ...o });
  // los rulos sobre la cabeza
  const C = ["#7fc8f0", "#f7d26b", "#f08aa8", "#9be0b0", "#c4a3f0"];
  g.save(); g.translate(x, y);
  [[-0.1, -0.47], [0.06, -0.5], [0.2, -0.46], [0.31, -0.36], [0.36, -0.22]].forEach(([u, w], i) => {
    g.save(); g.translate(u * H, w * H); g.rotate(-0.3 + i * 0.35);
    g.fillStyle = C[i]; k.redondo(g, -0.09 * H, -0.045 * H, 0.18 * H, 0.09 * H, 0.04 * H); g.fill();
    g.strokeStyle = "rgba(0,0,0,0.2)"; g.lineWidth = 0.006 * H; for (let j = -2; j <= 2; j++) { g.beginPath(); g.moveTo(j * 0.03 * H, -0.045 * H); g.lineTo(j * 0.03 * H, 0.045 * H); g.stroke(); }
    g.restore();
  });
  g.restore();
}
// la hija: la chica de perfil pero mirando a la derecha, con un top violeta. x, y: el centro de la cabeza.
export function hija(g, x, y, esc, o = {}) {
  const H = 620 * esc;
  g.save(); g.translate(x, y); g.scale(-1, 1);
  g.fillStyle = "#e3a888"; g.fillRect(-0.12 * H, 0.2 * H, 0.2 * H, 0.45 * H);
  const tg = g.createLinearGradient(-0.6 * H, 0, 0.6 * H, 0); tg.addColorStop(0, "#5b2f8f"); tg.addColorStop(0.5, "#8d5bd0"); tg.addColorStop(1, "#4a2477");
  g.fillStyle = tg; g.beginPath(); g.moveTo(-0.3 * H, 0.6 * H); g.bezierCurveTo(-0.6 * H, 0.66 * H, -0.7 * H, 0.9 * H, -0.72 * H, 1.8 * H);
  g.lineTo(0.75 * H, 1.8 * H); g.bezierCurveTo(0.72 * H, 0.9 * H, 0.55 * H, 0.66 * H, 0.25 * H, 0.6 * H); g.closePath(); g.fill();
  g.fillStyle = "rgba(255,255,255,0.35)"; for (let i = 0; i < 24; i++) { g.beginPath(); g.arc((-0.55 + (i % 6) * 0.22) * H, (0.8 + Math.floor(i / 6) * 0.22) * H, 0.012 * H, 0, 7); g.fill(); }
  chica(g, 0, 0, esc, o);
  g.restore();
}
// el perfume para el cabello: frasco de vidrio rosado con atomizador dorado y su etiqueta de Innata. rocia (0..1): la nube.
export function perfume(g, x, y, s = 1, ang = 0, rocia = 0) {
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
  if (rocia > 0.01) {
    g.save(); g.globalCompositeOperation = "lighter";
    for (let i = 0; i < 26; i++) { const a = -2.4 + (i % 9) * 0.08, d = 60 + rocia * (80 + (i * 37) % 220); g.fillStyle = `rgba(255,200,230,${0.35 * (1 - rocia * 0.6)})`; g.beginPath(); g.arc(Math.cos(a) * d - 30, -190 + Math.sin(a) * d * 0.5, 10 + (i % 4) * 6, 0, 7); g.fill(); }
    g.restore();
  }
  const vg = g.createLinearGradient(-80, 0, 80, 0); vg.addColorStop(0, "rgba(232,120,170,0.95)"); vg.addColorStop(0.5, "rgba(255,190,220,0.95)"); vg.addColorStop(1, "rgba(200,90,140,0.95)");
  g.fillStyle = vg; k.redondo(g, -80, -120, 160, 230, 34); g.fill();
  g.fillStyle = "rgba(255,255,255,0.4)"; g.fillRect(-60, -100, 16, 180);
  g.fillStyle = "#d9b44a"; g.fillRect(-22, -160, 44, 42); g.fillStyle = "#f2d08f"; k.redondo(g, -30, -200, 60, 44, 10); g.fill();
  g.fillStyle = "#f6eee6"; k.redondo(g, -55, -20, 110, 70, 10); g.fill();
  g.fillStyle = "#c45a78"; g.font = "italic 700 30px serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("innata", 0, 6);
  g.restore();
}
// las rayitas verdes del mal olor, que suben ondulando desde (x, y)
export function olor(g, t, x, y, al) {
  if (al <= 0.01) return;
  g.save(); g.strokeStyle = `rgba(150,200,90,${0.8 * al})`; g.lineWidth = 9; g.lineCap = "round";
  for (let i = 0; i < 3; i++) { g.beginPath(); for (let j = 0; j <= 20; j++) { const yy = y - j * 12, xx = x + (i - 1) * 50 + 14 * Math.sin(j * 0.6 + t * 6 + i); j ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); }
  g.restore();
}

// el buñuelo: bola dorada con su textura. (x, y): el centro; r: el radio
export function bunuelo(g, x, y, r = 50) {
  const bg = g.createRadialGradient(x - r * 0.35, y - r * 0.4, 2, x, y, r); bg.addColorStop(0, "#f5c66a"); bg.addColorStop(0.7, "#c9832c"); bg.addColorStop(1, "#8a5016");
  g.fillStyle = bg; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 1.98); g.fill();
  g.fillStyle = "rgba(120,60,10,0.35)"; for (let i = 0; i < 7; i++) { g.beginPath(); g.arc(x + Math.cos(i * 2.3) * r * 0.55, y + Math.sin(i * 2.3) * r * 0.5, r * 0.08, 0, Math.PI * 1.98); g.fill(); }
}
// el cuadrito de natilla, con canela por encima. (x, y): el centro; s: la escala (1 ≈ 110 px)
export function natilla(g, x, y, s = 1, ang = 0) {
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
  g.fillStyle = "#a8663a"; k.redondo(g, -55, -42, 110, 84, 12); g.fill();
  g.fillStyle = "#c98a52"; k.redondo(g, -55, -42, 110, 26, 10); g.fill();
  g.fillStyle = "rgba(90,40,15,0.6)"; for (let i = 0; i < 10; i++) { g.beginPath(); g.arc(-44 + (i * 23) % 90, -34 + (i * 7) % 14, 3, 0, Math.PI * 1.98); g.fill(); }
  g.restore();
}

// las dos, como acaba la escena 1: la hija (izquierda) con el perfume en la mano y la mamá (derecha), en la sala.
// o.ladeo: la mamá inclina la cabeza; o.risa: la mamá se ríe; o.agita: el perfume se sacude (0..1)
export function dos(g, t, o = {}) {
  sala(g, t, { luz: 0.9 });
  hija(g, 290, 900, 0.62, { t, pelo: 0.6 });
  g.save(); g.translate(680, 880); g.rotate(o.ladeo || 0); g.translate(-680, -880);
  mama(g, 680, 880, 0.62, { t, risa: o.risa || 0 });
  g.restore();
  const ag = o.agita || 0;
  perfume(g, 420 + 18 * Math.sin(t * 40) * ag, 1240 - 20 * ag, 0.7, 0.1 + 0.15 * Math.sin(t * 30) * ag);
}

// el brazo de la mamá (manga de la bata) que señala con el índice: la punta del dedo en (x, y)
export function senala(g, x, y, s = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const bg = g.createLinearGradient(0, -60, 0, 60); bg.addColorStop(0, "#f3a7c4"); bg.addColorStop(1, "#c76f94");
  g.fillStyle = bg; k.redondo(g, -760, -62, 560, 124, 60); g.fill();
  g.fillStyle = "#e3a888"; g.beginPath(); g.ellipse(-190, 0, 78, 56, 0, 0, Math.PI * 2); g.fill();
  k.redondo(g, -150, -22, 150, 40, 20); g.fill();
  g.fillStyle = "#cf8f70"; for (let i = 0; i < 3; i++) { k.redondo(g, -200, 10 + i * 16, 70, 20, 10); g.fill(); }
  g.restore();
}

// el tío dormido: persona "papa" con la cabeza ladeada, la boca abierta y la mancha en el suéter. (x, y): la cabeza
export function tio(g, t, x, y, s, mancha = 1, brilloMancha = 0) {
  g.save(); g.translate(x, y + 130 * s); g.rotate(0.22 + 0.03 * Math.sin(t * 1.6)); g.translate(-x, -y - 130 * s);
  persona(g, x, y, s, { tipo: "papa", cierra: 1, sonrie: 0, ojeras: 0.3 });
  // la boca abierta, roncando
  const ab = 0.7 + 0.3 * Math.sin(t * 3.2);
  g.fillStyle = "#3a1212"; g.beginPath(); g.ellipse(x, y + 92 * s, 22 * s, 16 * s * ab, 0, 0, Math.PI * 2); g.fill();
  g.restore();
  // la mancha (salsa) en el suéter
  if (mancha > 0.01) {
    const mx = x + 70 * s, my = y + 330 * s, r = (40 + 8 * brilloMancha) * s;
    g.save(); g.globalAlpha *= mancha; g.fillStyle = "#6b3a14";
    g.beginPath(); for (let i = 0; i <= 14; i++) { const a = i / 14 * Math.PI * 2, rr = r * (0.8 + 0.3 * Math.sin(i * 2.7)); i ? g.lineTo(mx + Math.cos(a) * rr * 1.3, my + Math.sin(a) * rr) : g.moveTo(mx + Math.cos(a) * rr * 1.3, my + Math.sin(a) * rr); } g.closePath(); g.fill();
    g.beginPath(); g.arc(mx - r * 1.6, my - r * 0.6, r * 0.3, 0, Math.PI * 2); g.arc(mx + r * 1.4, my + r * 0.9, r * 0.22, 0, Math.PI * 2); g.fill();
    if (brilloMancha > 0.01) { g.strokeStyle = `rgba(255,220,90,${brilloMancha})`; g.lineWidth = 10 * s; g.beginPath(); g.ellipse(mx, my, r * 2.4, r * 1.9, 0, 0, Math.PI * 2); g.stroke(); }
    g.restore();
  }
}

// ——— La tele y el control ———
// la tele de la sala, a la izquierda: (x, y) la esquina de arriba a la izquierda; on (0..1): encendida (la novela,
// manchas de color que cambian, y su luz azulada en la sala).
export function tele(g, t, x, y, on = 1) {
  g.fillStyle = "#151313"; k.redondo(g, x - 18, y - 18, 456, 296, 18); g.fill();
  const pg = g.createLinearGradient(x, y, x + 420, y + 260);
  if (on > 0.01) {
    pg.addColorStop(0, `rgba(${Math.round(90 + 60 * Math.sin(t * 1.3))},120,200,${on})`); pg.addColorStop(0.5, `rgba(220,${Math.round(120 + 50 * Math.sin(t * 0.9))},150,${on})`); pg.addColorStop(1, `rgba(60,90,${Math.round(170 + 40 * Math.sin(t * 1.7))},${on})`);
  } else { pg.addColorStop(0, "#0b0c10"); pg.addColorStop(1, "#050507"); }
  g.fillStyle = "#08090c"; g.fillRect(x, y, 420, 260);
  g.fillStyle = pg; g.fillRect(x, y, 420, 260);
  if (on > 0.01) {
    // dos siluetas de novela que se miran
    g.fillStyle = `rgba(20,10,30,${0.55 * on})`;
    for (const [cx, s] of [[x + 140, 1], [x + 290, -1]]) { g.beginPath(); g.arc(cx, y + 120, 34, 0, 7); g.fill(); g.beginPath(); g.ellipse(cx, y + 230, 62, 80, 0, Math.PI, 0); g.fill(); }
  }
  g.fillStyle = "rgba(255,255,255,0.06)"; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 180, y); g.lineTo(x, y + 140); g.closePath(); g.fill();
  g.fillStyle = "#151313"; g.fillRect(x + 190, y + 278, 40, 50); g.fillRect(x + 120, y + 320, 180, 16);
}
// la luz de la tele sobre la sala (azulada, desde la izquierda, que titila)
export function luzTele(g, t, x, y, al) {
  if (al <= 0.01) return;
  const f = 0.85 + 0.15 * Math.sin(t * 7) * Math.sin(t * 2.3);
  const r = g.createRadialGradient(x, y, 40, x, y, 1100); r.addColorStop(0, `rgba(140,170,255,${0.42 * al * f})`); r.addColorStop(1, "rgba(120,150,255,0)");
  g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = r; g.fillRect(-600, -600, 2280, 3120); g.restore();
}
// la mano de la mamá (manga de la bata) con el control: (x, y) la punta del control; ang: hacia dónde apunta
export function control(g, x, y, s = 1, ang = 0, clic = 0) {
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
  const mg = g.createLinearGradient(0, -40, 0, 40); mg.addColorStop(0, "#f3a7c4"); mg.addColorStop(1, "#c76f94");
  g.fillStyle = mg; g.beginPath(); g.moveTo(150, -46); g.lineTo(420, -70); g.lineTo(420, 70); g.lineTo(150, 46); g.closePath(); g.fill();
  g.fillStyle = "#e3a888"; g.beginPath(); g.ellipse(120, 0, 58, 44, 0, 0, 7); g.fill();
  g.fillStyle = "#1c1c22"; k.redondo(g, 0, -22, 150, 44, 14); g.fill();
  g.fillStyle = clic > 0.5 ? "#ff5050" : "#b83a3a"; g.beginPath(); g.arc(26, 0, 9, 0, 7); g.fill();
  g.fillStyle = "#555a66"; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(60 + i * 22, -8, 5, 0, 7); g.fill(); g.beginPath(); g.arc(60 + i * 22, 8, 5, 0, 7); g.fill(); }
  g.fillStyle = "#d89878"; g.beginPath(); g.ellipse(86, -30, 30, 14, -0.2 - 0.25 * clic, 0, 7); g.fill(); // el pulgar
  g.restore();
}
// la oscuridad con un hueco de luz: tapa todo menos un círculo alrededor de (x, y) de radio r (al: lo oscuro)
export function oscuro(g, al, x = 540, y = 960, r = 0, hueco = 0) {
  if (al <= 0.01) return;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  if (r > 1 && hueco > 0.01) {
    const gr = g.createRadialGradient(x, y, r * 0.15, x, y, r);
    gr.addColorStop(0, `rgba(2,1,4,${al * (1 - hueco)})`); gr.addColorStop(1, `rgba(2,1,4,${al})`);
    g.fillStyle = gr;
  } else g.fillStyle = `rgba(2,1,4,${al})`;
  g.fillRect(0, 0, 1080, 1920); g.restore();
}
