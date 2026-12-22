// Lo que comparten los planos: el velo, la marca, la actriz de los años treinta (chicaFrente), el escenario de cine
// antiguo con su telón y los focos, el pincel del maquillador, los reflectores de estudio, la sala de cine y el filtro
// de película vieja (blanco y negro, grano, rayas y parpadeo).
import * as k from "#kit";
import { loadImage } from "@napi-rs/canvas";
import { fileURLToPath } from "node:url";
import { chicaFrente } from "#piezas/chica-frente.js";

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
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = al;
  g.shadowColor = "rgba(0,0,0,0.35)"; g.shadowBlur = 6; g.drawImage(LOGO, REC.x, REC.y, REC.w, REC.h, x, y, w, h); g.restore();
}
export { LOGO, REC };

// la actriz: labios en (x, y), a escala s (1 = primer plano que llena la imagen)
export function actriz(g, t, x, y, s, { gloss = 0, cierra = 0 } = {}) {
  g.save(); g.translate(x, y); g.scale(s, s); g.translate(-540, -1295);
  const px = chicaFrente(g, t, { gloss, cierra, labial: ["#b0303f", "#7c1a28"] });
  // el collar de perlas, de los años treinta
  for (let i = 0; i <= 16; i++) {
    const u = i / 16, x = 540 + (u - 0.5) * 300, y = 1560 + 70 * Math.sin(u * Math.PI);
    const pg = g.createRadialGradient(x - 5, y - 5, 2, x, y, 16); pg.addColorStop(0, "#ffffff"); pg.addColorStop(0.6, "#e8e2d8"); pg.addColorStop(1, "#9c968c");
    g.fillStyle = pg; g.beginPath(); g.arc(x, y, 15, 0, Math.PI * 2); g.fill();
  }
  g.restore();
  return x + (px - 540) * s;
}

// el escenario: telón de terciopelo con pliegues y un foco circular detrás de ella (luz 0..1)
export function escenario(g, t, luz = 1) {
  g.fillStyle = "#120607"; g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 9; i++) {
    const x0 = -60 + i * 140, gr = g.createLinearGradient(x0, 0, x0 + 140, 0);
    gr.addColorStop(0, "#2a0b0e"); gr.addColorStop(0.45, "#7a1f27"); gr.addColorStop(0.6, "#8e2a32"); gr.addColorStop(1, "#2a0b0e");
    g.fillStyle = gr; g.fillRect(x0, 0, 141, 1920);
  }
  // la cenefa arriba
  g.fillStyle = "#3a0d12"; g.beginPath(); g.moveTo(0, 0); g.lineTo(1080, 0); g.lineTo(1080, 150);
  for (let i = 6; i >= 0; i--) g.quadraticCurveTo(i * 180 + 90, 250, i * 180, 150);
  g.closePath(); g.fill();
  // el círculo del foco
  if (luz > 0.01) {
    const r = g.createRadialGradient(540, 1000, 60, 540, 1000, 760);
    r.addColorStop(0, `rgba(255,245,225,${0.55 * luz})`); r.addColorStop(0.6, `rgba(255,230,200,${0.22 * luz})`); r.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = r; g.fillRect(0, 0, 1080, 1920);
  }
  const os = g.createRadialGradient(540, 1000, 300, 540, 1000, 1200);
  os.addColorStop(0, "rgba(0,0,0,0)"); os.addColorStop(1, `rgba(0,0,0,${mez(0.85, 0.55, luz)})`);
  g.fillStyle = os; g.fillRect(0, 0, 1080, 1920);
}

// el haz de un foco que baja de (x0, y0) a (x1, y1), con su ancho abajo
export function haz(g, x0, y0, x1, y1, ancho, al) {
  if (al <= 0.01) return;
  g.save(); g.globalCompositeOperation = "lighter";
  const gr = g.createLinearGradient(x0, y0, x1, y1);
  gr.addColorStop(0, `rgba(255,250,235,${0.5 * al})`); gr.addColorStop(1, `rgba(255,240,215,${0.08 * al})`);
  const a = Math.atan2(y1 - y0, x1 - x0) + Math.PI / 2, dx = Math.cos(a) * ancho, dy = Math.sin(a) * ancho;
  g.fillStyle = gr; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1 + dx, y1 + dy); g.lineTo(x1 - dx, y1 - dy); g.closePath(); g.fill();
  g.restore();
}

// el pincel del maquillador: la punta en (x, y)
export function pincel(g, x, y, ang = -0.5, s = 1) {
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
  // la mano (manga y dedos)
  g.fillStyle = "#2b2b30"; g.beginPath(); g.roundRect(230, -70, 420, 140, 60); g.fill();
  g.fillStyle = "#e7b896"; g.beginPath(); g.ellipse(215, 0, 70, 52, 0, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.ellipse(170, -30, 46, 20, -0.2, 0, Math.PI * 2); g.fill();
  // el mango, la virola y la punta
  g.fillStyle = "#1c1c1c"; g.beginPath(); g.roundRect(70, -11, 170, 22, 10); g.fill();
  g.fillStyle = "#cfcfcf"; g.fillRect(30, -9, 44, 18);
  g.fillStyle = "#b0303f"; g.beginPath(); g.moveTo(32, -9); g.quadraticCurveTo(-6, -6, -2, 0); g.quadraticCurveTo(-6, 6, 32, 9); g.closePath(); g.fill();
  g.restore();
}

// el reflector de estudio en su trípode: (x, y) la base; apunta a (ax, ay); on 0..1
export function reflector(g, x, y, ax, ay, on, s = 1) {
  const hx = x, hy = y - 520 * s, a = Math.atan2(ay - hy, ax - hx);
  g.save(); g.strokeStyle = "#1a1a1a"; g.lineWidth = 12 * s; g.lineCap = "round";
  g.beginPath(); g.moveTo(hx, hy); g.lineTo(x, y - 60 * s); g.moveTo(x, y - 60 * s); g.lineTo(x - 110 * s, y); g.moveTo(x, y - 60 * s); g.lineTo(x + 110 * s, y); g.moveTo(x, y - 60 * s); g.lineTo(x, y + 20 * s); g.stroke();
  g.translate(hx, hy); g.rotate(a);
  const cu = g.createLinearGradient(0, -90 * s, 0, 90 * s); cu.addColorStop(0, "#3a3a3a"); cu.addColorStop(0.5, "#777"); cu.addColorStop(1, "#202020");
  g.fillStyle = cu; g.beginPath(); g.moveTo(-120 * s, -60 * s); g.lineTo(40 * s, -95 * s); g.lineTo(40 * s, 95 * s); g.lineTo(-120 * s, 60 * s); g.closePath(); g.fill();
  g.fillStyle = on > 0.01 ? `rgb(${Math.round(mez(60, 255, on))},${Math.round(mez(60, 250, on))},${Math.round(mez(60, 235, on))})` : "#3c3c3c";
  g.beginPath(); g.ellipse(40 * s, 0, 18 * s, 92 * s, 0, 0, Math.PI * 2); g.fill();
  g.restore();
  if (on > 0.01) k.brillo(g, hx + Math.cos(a) * 40 * s, hy + Math.sin(a) * 40 * s, 260 * s, "blanca", on);
}

// la sala de cine a oscuras: el haz del proyector desde atrás y las cabezas del público abajo
const azP = azar(7);
const PUBLICO = Array.from({ length: 3 }, (_, f) => Array.from({ length: 9 }, (_, i) => ({ x: -30 + i * 140 + (f % 2) * 70 + (azP() - 0.5) * 30, r: 56 + f * 10 + azP() * 10, f }))).flat();
export function salaCine(g, luzPantalla = 1) {
  g.fillStyle = "#07070a"; g.fillRect(0, 0, 1080, 1920);
  const r = g.createRadialGradient(540, 900, 100, 540, 900, 1100);
  r.addColorStop(0, `rgba(200,200,210,${0.18 * luzPantalla})`); r.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = r; g.fillRect(0, 0, 1080, 1920);
}
export function publico(g) {
  for (const p of PUBLICO) {
    const y = 1500 + p.f * 110;
    g.fillStyle = "#020203"; g.beginPath(); g.arc(p.x, y, p.r, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(p.x, y + p.r * 2.1, p.r * 1.9, p.r * 1.4, 0, 0, Math.PI * 2); g.fill();
  }
}

// la película vieja: todo a blanco y negro (bn 0..1), con grano, rayas, parpadeo y viñeta
const azG = azar(77);
const GRANO = Array.from({ length: 900 }, () => [azG(), azG(), azG()]);
export function peliculaVieja(g, t, bn = 1) {
  if (bn <= 0.01) return;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalCompositeOperation = "saturation"; g.fillStyle = `rgba(128,128,128,${bn})`; g.fillRect(0, 0, 1080, 1920);
  g.globalCompositeOperation = "source-over";
  const fr = Math.floor(t * 24), sh = (fr * 7919) % 900;
  // el parpadeo del proyector
  const fl = 0.06 * Math.abs(Math.sin(fr * 12.9898) * 43758.5453 % 1);
  g.fillStyle = `rgba(0,0,0,${fl * bn})`; g.fillRect(0, 0, 1080, 1920);
  // el grano
  for (let i = 0; i < 260; i++) {
    const [a, b, c] = GRANO[(i + sh) % 900];
    g.fillStyle = c > 0.5 ? `rgba(255,255,255,${0.10 * bn})` : `rgba(0,0,0,${0.14 * bn})`;
    g.fillRect(a * 1080, b * 1920, 2 + c * 3, 2 + c * 3);
  }
  // dos rayas verticales que saltan
  g.strokeStyle = `rgba(230,230,230,${0.18 * bn})`; g.lineWidth = 2;
  for (let j = 0; j < 2; j++) { const x = GRANO[(fr * 3 + j * 101) % 900][0] * 1080; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 8, 1920); g.stroke(); }
  // la viñeta redonda de la película
  const v = g.createRadialGradient(540, 960, 520, 540, 960, 1150);
  v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, `rgba(0,0,0,${0.7 * bn})`);
  g.fillStyle = v; g.fillRect(0, 0, 1080, 1920);
  g.restore();
}

// los colores de la discoteca (escena 2) y los haces que barren desde el techo
export const NEON = ["255,70,170", "170,80,255", "60,200,255", "255,120,200", "120,90,255"];
const azH = azar(77);
const HACES = Array.from({ length: 6 }, (_, i) => ({ x: 120 + i * 170 + azH() * 60, c: NEON[i % NEON.length], f: 0.6 + azH() * 0.8, fa: azH() * 6.28, abre: 0.12 + azH() * 0.08 }));
export function haces(g, t, al = 1, y0 = -40) {
  g.save(); g.globalCompositeOperation = "lighter";
  for (const h of HACES) {
    const a = Math.sin(t * h.f + h.fa) * 0.55, L = 2300;
    const gr = g.createLinearGradient(h.x, y0, h.x + Math.sin(a) * L, y0 + Math.cos(a) * L);
    gr.addColorStop(0, `rgba(${h.c},${0.32 * al})`); gr.addColorStop(0.6, `rgba(${h.c},${0.08 * al})`); gr.addColorStop(1, `rgba(${h.c},0)`);
    g.fillStyle = gr; g.beginPath(); g.moveTo(h.x, y0); g.lineTo(h.x + Math.sin(a - h.abre) * L, y0 + Math.cos(a - h.abre) * L); g.lineTo(h.x + Math.sin(a + h.abre) * L, y0 + Math.cos(a + h.abre) * L); g.closePath(); g.fill();
  }
  g.restore();
}
// las luces desenfocadas de la pista
const azB = azar(3030);
const BOKEH = Array.from({ length: 26 }, (_, i) => ({ x: azB() * 1080, y: 300 + azB() * 1600, r: 30 + azB() * 80, c: NEON[i % NEON.length], f: azB() * 6 }));
export function pista(g, t, al = 1) {
  g.fillStyle = "#0a0410"; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalCompositeOperation = "lighter";
  for (const b of BOKEH) { const gr = g.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r); gr.addColorStop(0, `rgba(${b.c},${al * (0.18 + 0.1 * Math.sin(t * 2 + b.f))})`); gr.addColorStop(1, `rgba(${b.c},0)`); g.fillStyle = gr; g.fillRect(b.x - b.r, b.y - b.r, 2 * b.r, 2 * b.r); }
  g.restore();
}
