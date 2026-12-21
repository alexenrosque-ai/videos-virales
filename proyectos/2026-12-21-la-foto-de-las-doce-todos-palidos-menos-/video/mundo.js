// Lo que comparten los planos: el velo, la marca, la sala de Navidad con el arbolito, la familia (papá, abuela, hija,
// primo y la mamá en el centro), el visor del celular y la mano del tío que lo sostiene.
import * as k from "#kit";
import { loadImage, createCanvas } from "@napi-rs/canvas";
import { fileURLToPath } from "node:url";
import { chicaFrente } from "#piezas/chica-frente.js";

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

// la mamá: la chica de frente (#piezas/chica-frente.js), a escala s, con los labios en (x, y). gloss (0..1): su gloss.
export function mama(g, t, x, y, s, { gloss = 1, cierra = 0 } = {}) {
  g.save(); g.translate(x, y); g.scale(s, s); g.translate(-540, -1295);
  chicaFrente(g, t, { gloss, cierra, labial: ["#c45a78", "#9c3655"] });
  g.restore();
}

// la foto de familia: [tipo, x, y de la cabeza, escala]; la mamá aparte (labios en MAMA)
export const FAMILIA = [["abuela", 300, 1060, 0.78], ["papa", 150, 1250, 0.95], ["hija", 860, 1180, 0.9], ["primo", 960, 1420, 0.72]];
export const MAMA = { x: 530, y: 1360, s: 0.46 };
// dónde llega cada uno (de fuera, al apretarse): desplazamiento en x
const ENTRA = [-520, -620, 560, 600];
const capa = createCanvas(1080, 1920), forma = createCanvas(1080, 1920);
// la familia frente al arbolito. o.junta (0..1): cuánto han llegado al centro; o.aprieta (0..1): el apretón (se
// juntan un poco más y rebotan); o.palido (0..1): todos menos la mamá, sin color y con ojeras; o.cierra: parpadeo
export function familia(g, t, o = {}) {
  const junta = o.junta ?? 1, ap = o.aprieta || 0, pal = o.palido || 0;
  const c = capa.getContext("2d"); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 1080, 1920); c.setTransform(g.getTransform());
  const orden = [0, 2, 1, 3];
  for (const i of orden) {
    const [tipo, x, y, s] = FAMILIA[i];
    const dx = ENTRA[i] * (1 - junta) - Math.sign(x - 540) * 80 * ap, bote = Math.sin(t * 9 + i) * 8 * (1 - junta);
    persona(c, x + dx, y + bote + Math.sin(t * 1.7 + i * 1.3) * 6, s, { tipo, ojeras: pal, cierra: o.cierra ?? k.pulso(t, 1.2 + i * 0.7, 0.12), sonrie: mez(1, 0.5, pal) });
  }
  if (pal > 0.01) {
    const sil = forma.getContext("2d"); sil.setTransform(1, 0, 0, 1, 0, 0); sil.globalCompositeOperation = "copy"; sil.drawImage(capa, 0, 0);
    c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = "saturation"; c.fillStyle = `rgba(128,128,128,${0.85 * pal})`; c.fillRect(0, 0, 1080, 1920);
    c.globalCompositeOperation = "screen"; c.fillStyle = `rgba(150,160,170,${0.35 * pal})`; c.fillRect(0, 0, 1080, 1920);
    c.globalCompositeOperation = "destination-in"; c.drawImage(forma, 0, 0); c.restore();
  }
  // primero los de atrás (abuela) y luego la mamá en el centro y los de delante
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(capa, 0, 0); g.restore();
  const mdy = Math.sin(t * 9) * 6 * (1 - junta);
  mama(g, t, MAMA.x, MAMA.y + mdy, MAMA.s, { gloss: 1, cierra: o.cierraMama ?? o.cierra ?? k.pulso(t, 2.1, 0.12) });
}

// el visor del celular: las esquinas, el punto de REC y la hora arriba
export function visor(g, t, al = 1, hora = "") {
  if (al <= 0.01) return;
  g.save(); g.globalAlpha *= al; g.strokeStyle = "rgba(255,255,255,0.9)"; g.lineWidth = 7;
  for (const [x, y, dx, dy] of [[90, 680, 1, 1], [990, 680, -1, 1], [90, 1660, 1, -1], [990, 1660, -1, -1]]) { g.beginPath(); g.moveTo(x, y + 90 * dy); g.lineTo(x, y); g.lineTo(x + 90 * dx, y); g.stroke(); }
  g.fillStyle = `rgba(255,60,60,${0.5 + 0.5 * Math.sin(t * 8)})`; g.beginPath(); g.arc(130, 1720, 14, 0, Math.PI * 1.98); g.fill();
  // el botón de disparar
  g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.arc(540, 1760, 62, 0, Math.PI * 1.98); g.fill();
  g.strokeStyle = "rgba(0,0,0,0.35)"; g.lineWidth = 6; g.beginPath(); g.arc(540, 1760, 50, 0, Math.PI * 1.98); g.stroke();
  if (hora) k.pastilla(g, 540, 760, hora, "", "255,255,255", 1, 64);
  g.restore();
}

// la mano del tío sosteniendo el celular desde abajo, con la manga del suéter. (x, y): el borde de abajo del celular;
// s: escala. manoTio va antes del celular (la palma y el brazo, detrás) y dedosTio después (los dedos por los lados).
function piel(g) { const pg = g.createLinearGradient(-200, 0, 200, 0); pg.addColorStop(0, "#b97a58"); pg.addColorStop(0.5, "#e2a984"); pg.addColorStop(1, "#b97a58"); return pg; }
export function manoTio(g, x, y, s = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const mg = g.createLinearGradient(-140, 0, 140, 0); mg.addColorStop(0, "#11482a"); mg.addColorStop(0.5, "#1f6b3a"); mg.addColorStop(1, "#11482a");
  g.fillStyle = mg; k.redondo(g, -150, 60, 300, 900, 80); g.fill();
  g.fillStyle = "#f3ead8"; g.fillRect(-150, 130, 300, 18); g.fillRect(-150, 180, 300, 18);
  g.fillStyle = piel(g); k.redondo(g, -200, -260, 400, 360, 120); g.fill();
  g.restore();
}
export function dedosTio(g, x, y, s = 1) {
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = piel(g); g.strokeStyle = "rgba(110,55,35,0.45)"; g.lineWidth = 4;
  // el pulgar por la izquierda y tres dedos por la derecha, apoyados en el borde
  for (const [fx, fy, a, w, h] of [[-350, -200, 0.25, 72, 180], [352, -380, -0.1, 62, 112], [356, -270, -0.05, 64, 112], [352, -160, 0, 62, 106]]) { g.save(); g.translate(fx, fy); g.rotate(a); k.redondo(g, -w / 2, -h / 2, w, h, w / 2); g.fill(); g.stroke(); g.restore(); }
  g.restore();
}

// la foto ya tomada: la sala y la familia con la luz plana del flash. pal (0..1): todos pálidos y ojerosos menos la mamá
export function fotoFamilia(g, t, pal = 0) {
  sala(g, t, { luz: 0.85 });
  familia(g, t, { palido: pal, cierra: 0, cierraMama: 0 });
  g.save(); g.globalCompositeOperation = "screen"; g.fillStyle = "rgba(255,250,245,0.1)"; g.fillRect(-600, -600, 2280, 3120); g.restore();
}
// los labios de la mamá en la foto (coordenadas de la imagen)
export const LABIOS = { x: 530, y: 1360 };

// el guiño de la mamá: tapa su ojo derecho (en coordenadas de chicaFrente, x 675, y 1005) y dibuja el ojo cerrado con
// sus pestañas. u (0..1): cuánto lo cierra
export function guino(g, u) {
  if (u <= 0.01) return;
  const x = 675, y = 1005;
  g.save(); g.globalAlpha *= Math.min(1, u * 1.5);
  const pg = g.createRadialGradient(x, y, 10, x, y, 90); pg.addColorStop(0, "#f2c7b0"); pg.addColorStop(0.7, "#f0c2ad"); pg.addColorStop(1, "rgba(240,194,173,0)");
  g.fillStyle = pg; g.beginPath(); g.ellipse(x, y - 2, 90, 46, 0, 0, Math.PI * 1.98); g.fill();
  const sg = g.createRadialGradient(x, y - 20, 0, x, y - 20, 90); sg.addColorStop(0, "rgba(225,110,150,0.4)"); sg.addColorStop(1, "rgba(225,110,150,0)");
  g.fillStyle = sg; g.fillRect(x - 100, y - 90, 200, 110);
  g.strokeStyle = "#140805"; g.lineCap = "round"; g.lineWidth = 7;
  g.beginPath(); g.moveTo(x - 66, y - 4); g.quadraticCurveTo(x, y + 26, x + 68, y - 6); g.stroke();
  g.lineWidth = 3;
  for (let i = 0; i < 6; i++) { const px = x - 50 + i * 22, py = y + 12 - Math.abs(i - 2.5) * 4; g.beginPath(); g.moveTo(px, py); g.lineTo(px + 4, py + 18); g.stroke(); }
  g.restore();
}

import { gloss as glossInnata } from "#piezas/gloss-luz.js";
// la mano de la mamá sosteniendo su gloss de Innata, abierto y encendido. (x, y): el centro del tubo; ang: el giro
export function manoGloss(g, t, x, y, s = 1, ang = 0) {
  g.save(); g.translate(x, y); g.rotate(ang);
  glossInnata(g, 0, 0, 0.85 * s, { nombre: "innata", cara: "marca", abierto: 0.5, luz: 0.8, t });
  // la mano que lo agarra por abajo: el brazo, la palma y los dedos cerrados alrededor del pie del tubo
  g.scale(s, s);
  const pg = g.createLinearGradient(-120, 0, 120, 0); pg.addColorStop(0, "#d79e80"); pg.addColorStop(0.5, "#f3c6a8"); pg.addColorStop(1, "#c98e70");
  g.fillStyle = pg; g.strokeStyle = "rgba(140,70,50,0.35)"; g.lineWidth = 3;
  g.beginPath(); g.moveTo(-70, 230); g.quadraticCurveTo(-110, 600, -60, 900); g.lineTo(120, 900); g.quadraticCurveTo(110, 560, 80, 230); g.closePath(); g.fill();
  g.beginPath(); g.ellipse(0, 225, 100, 80, 0, 0, Math.PI * 1.98); g.fill(); g.stroke();
  for (let i = 0; i < 3; i++) { k.redondo(g, -62, 140 + i * 34, 118, 38, 19); g.fill(); g.stroke(); }
  g.fillStyle = "#e9b2c4"; for (let i = 0; i < 3; i++) { k.redondo(g, 30, 146 + i * 34, 20, 24, 9); g.fill(); }
  // el pulgar por delante, en diagonal
  g.fillStyle = pg; g.save(); g.translate(-60, 150); g.rotate(-0.5); k.redondo(g, -22, -70, 44, 110, 22); g.fill(); g.stroke(); g.restore();
  g.restore();
}
