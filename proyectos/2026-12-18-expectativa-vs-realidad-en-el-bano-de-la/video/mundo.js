// Lo que comparten los planos: el velo, la marca, el pasillo de la fiesta, la puerta del baño, el interruptor, el baño a oscuras y el fondo dorado.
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


// La multitud del concierto: filas de siluetas (cabeza y hombros) de lejos a cerca, algunas con el brazo arriba y la
// luz del celular. y0: la fila de más lejos; filas hacia abajo, cada una más grande. luz (0..1): el contraluz del escenario.
const azP = azar(77);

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


// El pasillo de la fiesta: pared violeta oscura con una guirnalda de bombillitas que titilan. luz (0..1): la luz del pasillo.
const azF = azar(41);
const BOMBILLAS = Array.from({ length: 16 }, (_, i) => ({ x: -40 + i * 76, c: NEON[i % 4], f: azF() * 6 }));
export function pasillo(g, t, luz = 1) {
  const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#2a1736"); bg.addColorStop(0.7, "#1a0d22"); bg.addColorStop(1, "#0c0610");
  g.fillStyle = bg; g.fillRect(-600, -600, 2280, 3120);
  // el zócalo y el piso
  g.fillStyle = "#120a16"; g.fillRect(-600, 1640, 2280, 1000);
  g.fillStyle = "rgba(255,200,240,0.08)"; g.fillRect(-600, 1636, 2280, 6);
  // la guirnalda
  g.strokeStyle = "rgba(20,10,20,0.9)"; g.lineWidth = 4; g.beginPath(); g.moveTo(-60, 420);
  for (const b of BOMBILLAS) g.lineTo(b.x, 440 + 40 * Math.sin(b.x * 0.008)); g.stroke();
  g.save(); g.globalCompositeOperation = "lighter";
  for (const b of BOMBILLAS) { const y = 452 + 40 * Math.sin(b.x * 0.008), on = (0.55 + 0.45 * Math.sin(t * 3 + b.f)) * luz; g.fillStyle = `rgba(${b.c},${0.9 * on})`; g.beginPath(); g.ellipse(b.x, y, 10, 14, 0, 0, Math.PI * 1.98); g.fill(); k.brillo(g, b.x, y, 90, b.c, 0.5 * on); }
  g.restore();
}

// La puerta del baño: marco, hoja, manija y la rendija de abajo. (x, y): el centro de la hoja; dentro: "r,g,b" de la luz
// de adentro y dAl (0..1) cuánta se escapa por la rendija y el marco.
export const PW = 440, PH = 1040;
export function puerta(g, x, y, dentro = "255,240,200", dAl = 1) {
  const x0 = x - PW / 2, y0 = y - PH / 2;
  g.fillStyle = "#3b2633"; g.fillRect(x0 - 34, y0 - 34, PW + 68, PH + 34);
  // la luz que se escapa por el marco y la rendija
  if (dAl > 0.01) {
    g.save(); g.globalCompositeOperation = "lighter";
    g.fillStyle = `rgba(${dentro},${0.9 * dAl})`; g.fillRect(x0 - 4, y0 + PH - 10, PW + 8, 12);
    const rg = g.createLinearGradient(0, y0 + PH, 0, y0 + PH + 260); rg.addColorStop(0, `rgba(${dentro},${0.45 * dAl})`); rg.addColorStop(1, `rgba(${dentro},0)`);
    g.fillStyle = rg; g.beginPath(); g.moveTo(x0, y0 + PH); g.lineTo(x0 + PW, y0 + PH); g.lineTo(x0 + PW + 160, y0 + PH + 260); g.lineTo(x0 - 160, y0 + PH + 260); g.closePath(); g.fill();
    g.fillStyle = `rgba(${dentro},${0.35 * dAl})`; g.fillRect(x0 - 6, y0 - 6, 6, PH); g.fillRect(x0 + PW, y0 - 6, 6, PH);
    g.restore();
  }
  const pg = g.createLinearGradient(x0, 0, x0 + PW, 0); pg.addColorStop(0, "#5c3a4a"); pg.addColorStop(0.5, "#6e4658"); pg.addColorStop(1, "#4e3040");
  g.fillStyle = pg; g.fillRect(x0, y0, PW, PH - 8);
  g.strokeStyle = "rgba(0,0,0,0.25)"; g.lineWidth = 6;
  for (const [a, b, c, d] of [[40, 50, PW - 80, 400], [40, 520, PW - 80, 440]]) g.strokeRect(x0 + a, y0 + b, c, d);
  // la manija y el letrero
  g.fillStyle = "#d8c08a"; g.beginPath(); g.arc(x0 + PW - 60, y, 18, 0, Math.PI * 1.98); g.fill(); k.redondo(g, x0 + PW - 110, y - 8, 60, 16, 8); g.fill();
  g.fillStyle = "#f1e6d6"; k.redondo(g, x - 90, y0 + 120, 180, 70, 14); g.fill();
  g.fillStyle = "#3b2633"; g.font = "800 40px Figtree"; g.textAlign = "center"; g.fillText("BAÑO", x, y0 + 170); g.textAlign = "left";
}

// El interruptor de la luz: placa y tecla. on (0..1): 1 arriba (encendida), 0 abajo.
export function interruptor(g, x, y, on = 1) {
  g.fillStyle = "#efe6da"; k.redondo(g, x - 55, y - 85, 110, 170, 16); g.fill();
  g.strokeStyle = "rgba(0,0,0,0.2)"; g.lineWidth = 3; g.stroke();
  g.fillStyle = "#d9cfc2"; k.redondo(g, x - 26, y - 50, 52, 100, 10); g.fill();
  g.fillStyle = "#fffaf2"; k.redondo(g, x - 24, mez(y + 4, y - 48, on), 48, 44, 9); g.fill();
}

// Una mano con el índice estirado (silueta suave), apuntando hacia arriba; ang: el giro.
export function mano(g, x, y, s = 1, ang = 0) {
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
  g.fillStyle = "#e3a888"; g.strokeStyle = "rgba(120,60,40,0.4)"; g.lineWidth = 3;
  k.redondo(g, -22, -170, 44, 150, 22); g.fill(); g.stroke();          // el índice
  k.redondo(g, -70, -40, 140, 150, 50); g.fill(); g.stroke();          // el puño
  k.redondo(g, -55, 90, 110, 300, 40); g.fill();                      // el brazo
  g.fillStyle = "#c7425f"; k.redondo(g, -62, 160, 124, 240, 30); g.fill(); // la manga
  g.restore();
}

// Adentro del baño, a oscuras: azulejos apenas visibles. luz (0..1): cuánto se ve (la luz rosa del gloss).
export function banio(g, t, luz = 0) {
  g.fillStyle = "#07050a"; g.fillRect(-600, -600, 2280, 3120);
  g.strokeStyle = `rgba(160,130,170,${0.06 + 0.12 * luz})`; g.lineWidth = 3;
  for (let x = -600; x < 1700; x += 120) { g.beginPath(); g.moveTo(x, -600); g.lineTo(x, 2600); g.stroke(); }
  for (let y = -600; y < 2600; y += 120) { g.beginPath(); g.moveTo(-600, y); g.lineTo(1700, y); g.stroke(); }
}

// La sala de la novena: pared cálida a media luz, la guirnalda de luces de colores y el pesebre en su mesita, con la
// estrella encima. (px, py): el centro del pesebre; luz (0..1): cuánto se ve la sala.
const NAVIDAD = ["255,70,60", "80,220,110", "255,200,80", "90,150,255"];
const azN = azar(53);
const LUCES = Array.from({ length: 18 }, (_, i) => ({ x: -60 + i * 72, c: NAVIDAD[i % 4], f: azN() * 6 }));
export function sala(g, t, luz = 1, px = 540, py = 820) {
  const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#3a1a16"); bg.addColorStop(0.6, "#25100e"); bg.addColorStop(1, "#120706");
  g.fillStyle = bg; g.fillRect(-600, -600, 2280, 3120);
  const cal = g.createRadialGradient(px, py, 60, px, py, 900); cal.addColorStop(0, `rgba(255,170,90,${0.35 * luz})`); cal.addColorStop(1, "rgba(255,150,80,0)");
  g.fillStyle = cal; g.fillRect(-600, -600, 2280, 3120);
  // la guirnalda de luces de colores
  g.strokeStyle = "rgba(20,40,20,0.9)"; g.lineWidth = 4; g.beginPath(); g.moveTo(-80, 330);
  for (const b of LUCES) g.lineTo(b.x, 350 + 46 * Math.sin(b.x * 0.009)); g.stroke();
  g.save(); g.globalCompositeOperation = "lighter";
  for (const b of LUCES) { const y = 362 + 46 * Math.sin(b.x * 0.009), on = (0.55 + 0.45 * Math.sin(t * 3 + b.f)) * luz; g.fillStyle = `rgba(${b.c},${0.95 * on})`; g.beginPath(); g.ellipse(b.x, y, 10, 15, 0, 0, Math.PI * 1.98); g.fill(); k.brillo(g, b.x, y, 80, b.c, 0.5 * on); }
  g.restore();
  pesebre(g, t, px, py, 1, luz);
}
// El pesebre: la mesita con musgo, el portal de madera con su techo, el niño en la cuna de paja, María y José y la
// estrella arriba.
export function pesebre(g, t, x, y, s = 1, luz = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  // la mesa y el musgo
  g.fillStyle = "#4a2a18"; g.fillRect(-360, 150, 720, 40); g.fillRect(-330, 190, 26, 260); g.fillRect(304, 190, 26, 260);
  g.fillStyle = "#3f5a2a"; g.beginPath(); g.ellipse(0, 150, 380, 34, 0, Math.PI, Math.PI * 2); g.fill();
  // el portal: dos postes y el techo
  g.fillStyle = "#6b4426"; g.fillRect(-210, -150, 26, 300); g.fillRect(184, -150, 26, 300);
  g.fillStyle = "#7d522e"; g.beginPath(); g.moveTo(-260, -140); g.lineTo(0, -290); g.lineTo(260, -140); g.lineTo(240, -120); g.lineTo(0, -255); g.lineTo(-240, -120); g.closePath(); g.fill();
  const adentro = g.createRadialGradient(0, 60, 10, 0, 60, 220); adentro.addColorStop(0, `rgba(255,200,120,${0.55 * luz})`); adentro.addColorStop(1, "rgba(255,180,100,0)");
  g.fillStyle = adentro; g.fillRect(-190, -140, 380, 290);
  // María (izquierda, manto azul) y José (derecha, manto café)
  for (const [cx, manto, cabeza] of [[-110, "#3d5a9a", "#e9d2bd"], [110, "#7a5636", "#d8b496"]]) {
    g.fillStyle = manto; g.beginPath(); g.moveTo(cx - 48, 140); g.quadraticCurveTo(cx - 40, 10, cx, -10); g.quadraticCurveTo(cx + 40, 10, cx + 48, 140); g.closePath(); g.fill();
    g.fillStyle = cabeza; g.beginPath(); g.arc(cx, -30, 24, 0, Math.PI * 1.98); g.fill();
    g.fillStyle = manto; g.beginPath(); g.arc(cx, -38, 28, Math.PI, Math.PI * 2); g.fill();
  }
  // la cuna de paja y el niño
  g.fillStyle = "#c99a4c"; g.beginPath(); g.moveTo(-50, 100); g.lineTo(50, 100); g.lineTo(38, 140); g.lineTo(-38, 140); g.closePath(); g.fill();
  g.fillStyle = "#f4ead8"; g.beginPath(); g.ellipse(0, 96, 34, 14, 0, 0, Math.PI * 1.98); g.fill();
  g.fillStyle = "#e9c9a6"; g.beginPath(); g.arc(-22, 90, 12, 0, Math.PI * 1.98); g.fill();
  // la estrella
  const sy = -350, br = 0.7 + 0.3 * Math.sin(t * 2.5);
  g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, 0, sy, 140, "255,220,140", 0.6 * br * luz); g.restore();
  g.fillStyle = "#ffd977"; g.beginPath();
  for (let i = 0; i < 10; i++) { const r = i % 2 ? 16 : 40, a = -Math.PI / 2 + (i * Math.PI) / 5; g.lineTo(Math.cos(a) * r, sy + Math.sin(a) * r); }
  g.closePath(); g.fill();
  g.restore();
}

// La mesa de la novena, en primer plano abajo: el borde de madera, el plato de buñuelos, la natilla y el librito de la
// novena. y: el borde de la mesa.
export function mesa(g, t, y = 1700) {
  const mg = g.createLinearGradient(0, y, 0, y + 400); mg.addColorStop(0, "#7a4a26"); mg.addColorStop(0.08, "#5a3218"); mg.addColorStop(1, "#2a160a");
  g.fillStyle = mg; g.fillRect(-600, y, 2280, 1200);
  g.fillStyle = "rgba(255,220,170,0.25)"; g.fillRect(-600, y, 2280, 5);
  // el mantel navideño (rojo, con su franja)
  g.fillStyle = "#8e1f22"; g.fillRect(-600, y + 12, 2280, 260); g.fillStyle = "#e9d7a6"; g.fillRect(-600, y + 40, 2280, 10);
  // el plato de buñuelos (izquierda)
  g.fillStyle = "#f2ede4"; g.beginPath(); g.ellipse(250, y + 70, 190, 52, 0, 0, Math.PI * 1.98); g.fill();
  for (const [bx, by, r] of [[180, y + 40, 40], [260, y + 30, 42], [330, y + 48, 38], [215, y + 72, 40], [300, y + 78, 40], [250, y + 5, 36]]) {
    const bg = g.createRadialGradient(bx - r * 0.35, by - r * 0.4, 2, bx, by, r); bg.addColorStop(0, "#f5c66a"); bg.addColorStop(0.7, "#c9832c"); bg.addColorStop(1, "#8a5016");
    g.fillStyle = bg; g.beginPath(); g.arc(bx, by, r, 0, Math.PI * 1.98); g.fill();
  }
  // la natilla (derecha): cuadritos en su plato
  g.fillStyle = "#f2ede4"; g.beginPath(); g.ellipse(830, y + 70, 170, 46, 0, 0, Math.PI * 1.98); g.fill();
  for (const [nx, ny] of [[760, y + 30], [830, y + 22], [900, y + 34], [795, y + 62], [870, y + 66]]) {
    g.fillStyle = "#a8663a"; k.redondo(g, nx - 30, ny - 24, 60, 48, 8); g.fill();
    g.fillStyle = "rgba(255,230,190,0.35)"; k.redondo(g, nx - 30, ny - 24, 60, 12, 6); g.fill();
  }
  // el librito de la novena (centro)
  g.save(); g.translate(540, y + 120); g.rotate(-0.06);
  g.fillStyle = "#1f4a7a"; k.redondo(g, -110, -40, 220, 120, 8); g.fill();
  g.fillStyle = "#f3d98a"; g.font = "800 30px Figtree"; g.textAlign = "center"; g.fillText("NOVENA", 0, 18); g.textAlign = "left";
  g.restore();
}

// Detrás de ella en la mesa: la sala a media luz, con la guirnalda (el pesebre queda fuera de cuadro).
export function fondoSala(g, t, luz = 0.8) { sala(g, t, luz, 1750, 820); }

// ——— Día 20: el labial al comer ———
export const ROJO = ["#c8102e", "#8e0a20"];
// el comedor: pared cálida con luz de lámpara, a oscuras alrededor
export function comedor(g, t) {
  const bg = g.createRadialGradient(540, 900, 60, 540, 1000, 1500);
  bg.addColorStop(0, "#7a4a2c"); bg.addColorStop(0.5, "#3e2418"); bg.addColorStop(1, "#140a06");
  g.fillStyle = bg; g.fillRect(-1200, -1200, 3480, 4320);
  g.save(); g.globalCompositeOperation = "lighter";
  for (let i = 0; i < 7; i++) { const x = 80 + i * 160, y = 520 + 30 * Math.sin(i * 1.7); g.fillStyle = `rgba(255,190,110,${0.1 + 0.04 * Math.sin(t * 2 + i)})`; g.beginPath(); g.arc(x, y, 50, 0, 7); g.fill(); }
  g.restore();
}
// la empanada: media luna dorada con su repulgue; mordida (0..1) le quita un bocado en el lado izquierdo; mancha (0..1): el labial que le quedó
export function empanada(g, x, y, s = 1, { mordida = 0, mancha = 0, ang = 0 } = {}) {
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
  const R = 95 * mordida;
  if (R > 1) { g.beginPath(); g.rect(-400, -400, 800, 800); g.arc(-215, -10, R, 0, 7, true); g.clip("evenodd"); }
  g.shadowColor = "rgba(0,0,0,0.4)"; g.shadowBlur = 24; g.shadowOffsetY = 10;
  g.beginPath(); g.moveTo(-200, 40); g.bezierCurveTo(-200, -170, 200, -170, 200, 40); g.closePath();
  const dg = g.createLinearGradient(0, -130, 0, 40); dg.addColorStop(0, "#f3c46a"); dg.addColorStop(1, "#c98a32");
  g.fillStyle = dg; g.fill(); g.shadowColor = "transparent";
  g.fillStyle = "rgba(150,90,20,0.35)"; const r = azar(7);
  for (let i = 0; i < 18; i++) { const px = -150 + r() * 300, py = -90 + r() * 110; g.beginPath(); g.arc(px, py, 5 + r() * 6, 0, 7); g.fill(); }
  g.strokeStyle = "#a86a22"; g.lineWidth = 7;
  for (let i = 1; i < 14; i++) { const a = Math.PI + (i / 14) * Math.PI, px = Math.cos(a) * 190, py = 40 + Math.sin(a) * 150; g.beginPath(); g.arc(px, py, 16, a - 0.8, a + 0.8); g.stroke(); }
  if (R > 1) { // el borde del bocado, con el relleno a la vista
    g.strokeStyle = "#b5532c"; g.lineWidth = 16; g.beginPath(); g.arc(-215, -10, R + 8, -1.1, 1.1); g.stroke();
    g.strokeStyle = "#f6d896"; g.lineWidth = 6; g.beginPath(); g.arc(-215, -10, R + 2, -1.1, 1.1); g.stroke();
  }
  if (mancha > 0) {
    g.globalAlpha = Math.min(1, mancha); g.lineCap = "round";
    g.strokeStyle = ROJO[0]; g.lineWidth = 12; g.beginPath(); g.arc(-215, -10, Math.max(R, 55) + 20, -0.8, 0.8); g.stroke();
    g.fillStyle = "rgba(200,16,46,0.7)"; g.beginPath(); g.ellipse(-120, -40, 24, 9, 0.3, 0, 7); g.fill(); g.beginPath(); g.ellipse(-112, 22, 18, 7, -0.2, 0, 7); g.fill();
  }
  g.restore();
}
// la servilleta: cuadro blanco con sus pliegues; huella (0..1): la boca roja estampada, a medias
export function servilleta(g, x, y, s = 1, { huella = 0, ang = 0 } = {}) {
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
  g.shadowColor = "rgba(0,0,0,0.35)"; g.shadowBlur = 30; g.shadowOffsetY = 12;
  g.fillStyle = "#f7f3ee"; g.beginPath(); g.moveTo(-230, -210); g.lineTo(220, -230); g.lineTo(235, 215); g.lineTo(-220, 230); g.closePath(); g.fill();
  g.shadowColor = "transparent";
  g.strokeStyle = "rgba(170,160,150,0.5)"; g.lineWidth = 4; g.beginPath(); g.moveTo(-225, 5); g.lineTo(228, -8); g.moveTo(0, -220); g.lineTo(8, 222); g.stroke();
  g.strokeStyle = "rgba(200,190,180,0.6)"; g.lineWidth = 3; g.strokeRect(-200, -185, 400, 380);
  if (huella > 0) { // media boca: solo la mitad derecha de unos labios, con vetas
    g.save(); g.globalAlpha = Math.min(1, huella);
    g.beginPath(); g.rect(-20, -200, 260, 400); g.clip();
    g.fillStyle = ROJO[0];
    g.beginPath(); g.moveTo(-130, 0); g.bezierCurveTo(-90, -30, -50, -55, -22, -50); g.bezierCurveTo(-10, -48, -4, -38, 0, -36);
    g.bezierCurveTo(4, -38, 10, -48, 22, -50); g.bezierCurveTo(50, -55, 90, -30, 130, 0);
    g.bezierCurveTo(90, 40, 45, 60, 0, 60); g.bezierCurveTo(-45, 60, -90, 40, -130, 0); g.closePath(); g.fill();
    g.strokeStyle = "rgba(247,243,238,0.7)"; g.lineWidth = 4;
    for (let i = 0; i < 8; i++) { const px = 5 + i * 15; g.beginPath(); g.moveTo(px, -40 + (i % 3) * 4); g.lineTo(px + 4, 50 - (i % 2) * 6); g.stroke(); }
    g.fillStyle = "rgba(247,243,238,0.9)"; g.beginPath(); g.ellipse(40, 2, 90, 5, 0, 0, 7); g.fill();
    g.restore();
  }
  g.restore();
}
// el labial que se borra: en coordenadas de chicaFrente (labios ~ x 430-650, y 1250-1345); nivel 0..1, más por la derecha
export function borrado(g, nivel) {
  if (nivel <= 0.01) return;
  g.save();
  g.beginPath(); g.moveTo(430, 1290);
  g.bezierCurveTo(460, 1268, 495, 1248, 518, 1252); g.bezierCurveTo(530, 1254, 536, 1262, 540, 1264);
  g.bezierCurveTo(544, 1262, 550, 1254, 562, 1252); g.bezierCurveTo(585, 1248, 620, 1268, 650, 1290);
  g.bezierCurveTo(620, 1325, 580, 1345, 540, 1345); g.bezierCurveTo(500, 1345, 460, 1325, 430, 1290); g.closePath(); g.clip();
  const rg = g.createRadialGradient(615, 1300, 10, 600, 1300, 40 + 150 * nivel);
  rg.addColorStop(0, `rgba(214,150,135,${Math.min(1, 0.4 + nivel)})`); rg.addColorStop(0.7, `rgba(214,150,135,${0.85 * nivel})`); rg.addColorStop(1, "rgba(214,150,135,0)");
  g.fillStyle = rg; g.fillRect(420, 1240, 240, 110);
  // bordecitos de labial que quedan sueltos
  g.fillStyle = `rgba(200,16,46,${0.5 * nivel})`; const r = azar(3);
  for (let i = 0; i < 10; i++) { g.beginPath(); g.ellipse(560 + r() * 80, 1262 + r() * 75, 6 + r() * 8, 3, r() * 3, 0, 7); g.fill(); }
  g.restore();
}
// la barra de labial: tubo dorado y la barra roja con su punta en bisel; x, y: el pie
export function labialBarra(g, x, y, s = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const mg = g.createLinearGradient(-70, 0, 70, 0); ["#7a5a22", "#f3d68a", "#b98d3c", "#ffe9a8", "#6b4c18"].forEach((c, i) => mg.addColorStop(i / 4, c));
  g.fillStyle = mg; g.fillRect(-70, -260, 140, 260);
  g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(-70, -170, 140, 8);
  const rg = g.createLinearGradient(-55, 0, 55, 0); rg.addColorStop(0, ROJO[1]); rg.addColorStop(0.4, ROJO[0]); rg.addColorStop(0.6, "#e0485e"); rg.addColorStop(1, ROJO[1]);
  g.fillStyle = rg; g.beginPath(); g.moveTo(-55, -260); g.lineTo(-55, -420); g.lineTo(55, -480); g.lineTo(55, -260); g.closePath(); g.fill();
  g.fillStyle = "rgba(255,255,255,0.25)"; g.fillRect(-35, -430, 14, 165);
  g.restore();
}

// ——— Mi mamá y mi gloss con luz ———
import { chica } from "#piezas/chica-perfil.js";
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
// el garaje de noche
export function garaje(g) {
  const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#1b1a2a"); bg.addColorStop(1, "#0b0a12");
  g.fillStyle = bg; g.fillRect(-1200, -1200, 3480, 4320);
  g.fillStyle = "#25232f"; g.fillRect(-1200, 1450, 3480, 2000);
}
// el carro, de lado: x, y el centro de la carrocería; mira a la derecha
export function carro(g, x, y, s = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = "rgba(0,0,0,0.6)"; g.beginPath(); g.ellipse(0, 175, 560, 30, 0, 0, 7); g.fill();
  const cg = g.createLinearGradient(0, -200, 0, 150); cg.addColorStop(0, "#d23a3a"); cg.addColorStop(1, "#7a1414");
  g.fillStyle = cg; g.beginPath(); g.moveTo(-540, 120); g.lineTo(-540, 10); g.quadraticCurveTo(-530, -40, -440, -50);
  g.lineTo(-250, -60); g.quadraticCurveTo(-170, -200, -60, -205); g.lineTo(170, -205); g.quadraticCurveTo(270, -200, 330, -60);
  g.lineTo(480, -45); g.quadraticCurveTo(545, -35, 545, 30); g.lineTo(545, 120); g.closePath(); g.fill();
  g.fillStyle = "#9fc3d8"; g.beginPath(); g.moveTo(-215, -65); g.quadraticCurveTo(-150, -180, -60, -182); g.lineTo(40, -182); g.lineTo(40, -65); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(65, -65); g.lineTo(65, -182); g.lineTo(165, -182); g.quadraticCurveTo(245, -175, 300, -65); g.closePath(); g.fill();
  g.fillStyle = "#fff3b0"; g.beginPath(); g.ellipse(525, -10, 18, 26, 0, 0, 7); g.fill();
  for (const wx of [-330, 330]) { g.fillStyle = "#151515"; g.beginPath(); g.arc(wx, 120, 88, 0, 7); g.fill(); g.fillStyle = "#9a9a9a"; g.beginPath(); g.arc(wx, 120, 40, 0, 7); g.fill(); }
  g.restore();
}
// el haz de luz del gloss, de (x0,y0) hacia (x1,y1), con su ancho al final
export function haz(g, x0, y0, x1, y1, ancho, al = 1) {
  if (al <= 0.01) return;
  const a = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(a) * ancho / 2, ny = Math.cos(a) * ancho / 2;
  g.save(); g.globalCompositeOperation = "lighter";
  const hg = g.createLinearGradient(x0, y0, x1, y1); hg.addColorStop(0, `rgba(255,235,245,${0.55 * al})`); hg.addColorStop(1, "rgba(255,200,225,0)");
  g.fillStyle = hg; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1 + nx, y1 + ny); g.lineTo(x1 - nx, y1 - ny); g.closePath(); g.fill();
  g.restore();
}
// las llaves en el suelo
export function llaves(g, x, y, s = 1, brillo = 0) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.strokeStyle = "#c9c9c9"; g.lineWidth = 8; g.beginPath(); g.arc(0, 0, 30, 0, 7); g.stroke();
  g.fillStyle = "#d9b44a"; g.save(); g.rotate(0.5); k.redondo(g, 20, -12, 90, 24, 8); g.fill(); g.restore();
  g.fillStyle = "#c0c0c0"; g.save(); g.rotate(-0.4); k.redondo(g, 20, -10, 80, 20, 6); g.fill(); g.restore();
  g.fillStyle = "#3a6fd8"; g.beginPath(); g.arc(-25, 30, 22, 0, 7); g.fill();
  g.restore();
}
// la cartera: café, abierta (abre 0..1)
export function cartera(g, x, y, s = 1, abre = 0) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.strokeStyle = "#5a3418"; g.lineWidth = 22; g.beginPath(); g.arc(0, -150, 170, Math.PI * 1.08, Math.PI * 1.92); g.stroke();
  g.fillStyle = "#3a1f0e"; g.beginPath(); g.ellipse(0, -160, 250, 40 * abre + 6, 0, 0, 7); g.fill();
  const bg = g.createLinearGradient(-280, 0, 280, 0); bg.addColorStop(0, "#7a4723"); bg.addColorStop(0.5, "#a8673a"); bg.addColorStop(1, "#6a3c1d");
  g.fillStyle = bg; g.beginPath(); g.moveTo(-250, -160); g.lineTo(250, -160); g.lineTo(290, 160); g.quadraticCurveTo(0, 190, -290, 160); g.closePath(); g.fill();
  g.fillStyle = "#d9b44a"; k.redondo(g, -30, -150, 60, 34, 8); g.fill();
  g.restore();
}
// la olla con arroz: x, y el centro de la boca; pega (0..1): el fondo dorado a la vista
export function olla(g, x, y, s = 1, pega = 0) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const og = g.createLinearGradient(-300, 0, 300, 0); og.addColorStop(0, "#6c6f76"); og.addColorStop(0.4, "#c9ccd2"); og.addColorStop(1, "#55585e");
  g.fillStyle = og; g.beginPath(); g.moveTo(-300, 0); g.lineTo(-280, 330); g.quadraticCurveTo(0, 370, 280, 330); g.lineTo(300, 0); g.closePath(); g.fill();
  g.fillStyle = "#2b2b2e"; for (const sx of [-1, 1]) k.redondo(g, sx * 300 - (sx > 0 ? 0 : 70), 40, 70, 30, 12), g.fill();
  g.fillStyle = "#f5f1e6"; g.beginPath(); g.ellipse(0, 0, 300, 70, 0, 0, 7); g.fill();
  g.fillStyle = "rgba(200,190,170,0.6)"; const r = azar(5); for (let i = 0; i < 70; i++) { const a = r() * 6.28, d = Math.sqrt(r()); g.beginPath(); g.ellipse(Math.cos(a) * d * 280, Math.sin(a) * d * 60, 10, 4, r() * 3, 0, 7); g.fill(); }
  if (pega > 0) { // la pega: un hueco en el arroz con el fondo dorado y tostado
    g.save(); g.globalAlpha = Math.min(1, pega);
    const pg = g.createRadialGradient(40, 5, 5, 40, 5, 190); pg.addColorStop(0, "#e0a040"); pg.addColorStop(0.7, "#b06a1c"); pg.addColorStop(1, "rgba(150,90,30,0)");
    g.fillStyle = pg; g.beginPath(); g.ellipse(40, 5, 190 * pega, 46 * pega, 0, 0, 7); g.fill(); g.restore();
  }
  g.restore();
}
// la cocina: pared de baldosas cálidas
export function cocina(g) {
  g.fillStyle = "#f1e2c8"; g.fillRect(-1200, -1200, 3480, 4320);
  g.strokeStyle = "rgba(180,150,110,0.35)"; g.lineWidth = 4;
  for (let i = -10; i < 30; i++) { g.beginPath(); g.moveTo(-1200, i * 120); g.lineTo(2280, i * 120); g.stroke(); g.beginPath(); g.moveTo(i * 120, -1200); g.lineTo(i * 120, 3120); g.stroke(); }
  g.fillStyle = "#6b4a32"; g.fillRect(-1200, 1500, 3480, 1800);
  g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(-1200, 0, 3480, 4320);
}

// ——— El bolso de rumba (vista desde arriba) ———
// la cama: sábana con pliegues, bañada de neón rosado y azul; luz (0..1): la luz del cuarto
export function cama(g, t, luz = 1) {
  const bg = g.createLinearGradient(0, 0, 1080, 1920); bg.addColorStop(0, "#d9d2e6"); bg.addColorStop(1, "#b9b0cc");
  g.fillStyle = bg; g.fillRect(-1200, -1200, 3480, 4320);
  g.strokeStyle = "rgba(120,100,150,0.25)"; g.lineWidth = 10; g.lineCap = "round";
  for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(-100, 200 + i * 220); g.bezierCurveTo(300, 120 + i * 220, 700, 320 + i * 220, 1200, 180 + i * 220); g.stroke(); }
  g.save(); g.globalCompositeOperation = "multiply";
  const ng = g.createLinearGradient(0, 0, 1080, 1920); ng.addColorStop(0, "#ff7fc8"); ng.addColorStop(0.5, "#b48cff"); ng.addColorStop(1, "#6fd2ff");
  g.fillStyle = ng; g.fillRect(-1200, -1200, 3480, 4320); g.restore();
  g.fillStyle = `rgba(6,2,14,${0.25 + 0.7 * (1 - luz)})`; g.fillRect(-1200, -1200, 3480, 4320);
}
// el bolso abierto, desde arriba: x, y el centro de la boca
export function bolso(g, x, y, s = 1, { fondo = false } = {}) {
  g.save(); g.translate(x, y); g.scale(s, s);
  if (fondo) { // el cuerpo y el hueco (se dibuja antes que lo que cae dentro)
    g.fillStyle = "rgba(0,0,0,0.35)"; g.beginPath(); g.ellipse(18, 30, 420, 300, 0, 0, 7); g.fill();
    const cg = g.createLinearGradient(-400, -280, 400, 280); cg.addColorStop(0, "#e85d98"); cg.addColorStop(1, "#9c2860");
    g.fillStyle = cg; k.redondo(g, -400, -280, 800, 560, 120); g.fill();
    const ig = g.createRadialGradient(0, 0, 40, 0, 0, 360); ig.addColorStop(0, "#3a1028"); ig.addColorStop(1, "#1a0612");
    g.fillStyle = ig; g.beginPath(); g.ellipse(0, 0, 330, 210, 0, 0, 7); g.fill();
  } else { // el borde y las asas, por encima
    g.strokeStyle = "#f7a6c8"; g.lineWidth = 16; g.beginPath(); g.ellipse(0, 0, 334, 214, 0, 0, 7); g.stroke();
    g.strokeStyle = "#d9b44a"; g.lineWidth = 10; g.setLineDash([22, 14]); g.beginPath(); g.ellipse(0, 0, 360, 240, 0, 0, 7); g.stroke(); g.setLineDash([]);
    g.strokeStyle = "#7a1c48"; g.lineWidth = 34; g.lineCap = "round";
    g.beginPath(); g.moveTo(-200, -250); g.bezierCurveTo(-180, -520, 180, -520, 200, -250); g.stroke();
    g.fillStyle = "#d9b44a"; for (const sx of [-200, 200]) { g.beginPath(); g.arc(sx, -250, 22, 0, 7); g.fill(); }
  }
  g.restore();
}
// lo que cae: cédula, billetes, cargador, chicle
export function cedula(g, x, y, s = 1, ang = 0) {
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
  g.shadowColor = "rgba(0,0,0,0.4)"; g.shadowBlur = 14; g.shadowOffsetY = 6;
  const cg = g.createLinearGradient(-170, 0, 170, 0); cg.addColorStop(0, "#f3e3a8"); cg.addColorStop(1, "#c9e0f0");
  g.fillStyle = cg; k.redondo(g, -170, -105, 340, 210, 18); g.fill(); g.shadowColor = "transparent";
  g.fillStyle = "#c8a98e"; k.redondo(g, -150, -70, 100, 125, 8); g.fill();
  g.fillStyle = "#6b4a3a"; g.beginPath(); g.arc(-100, -25, 26, 0, 7); g.fill(); g.beginPath(); g.ellipse(-100, 40, 42, 26, 0, Math.PI, 0); g.fill();
  g.fillStyle = "rgba(40,50,80,0.7)"; g.font = "bold 28px sans-serif"; g.textAlign = "left"; g.fillText("CÉDULA", -30, -60);
  g.fillStyle = "rgba(40,50,80,0.4)"; for (let i = 0; i < 4; i++) g.fillRect(-30, -30 + i * 30, 170 - (i % 2) * 50, 12);
  g.restore();
}
export function billetes(g, x, y, s = 1, ang = 0) {
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
  for (let i = 0; i < 3; i++) {
    g.save(); g.rotate(-0.25 + i * 0.22); g.shadowColor = "rgba(0,0,0,0.35)"; g.shadowBlur = 10;
    g.fillStyle = ["#9fd28c", "#f2a3b6", "#9fc8e8"][i]; g.fillRect(-170, -75, 340, 150); g.shadowColor = "transparent";
    g.strokeStyle = "rgba(0,0,0,0.25)"; g.lineWidth = 4; g.strokeRect(-155, -60, 310, 120);
    g.fillStyle = "rgba(0,0,0,0.45)"; g.font = "bold 44px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(["20 mil", "10 mil", "50 mil"][i], 30, 0);
    g.beginPath(); g.arc(-100, 0, 34, 0, 7); g.fill(); g.restore();
  }
  g.restore();
}
export function cargador(g, x, y, s = 1, ang = 0) {
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
  g.strokeStyle = "#f4f4f6"; g.lineWidth = 14; g.lineCap = "round";
  g.beginPath(); for (let a = 0; a < 12.5; a += 0.15) { const r = 70 + 8 * Math.sin(a * 3); const px = Math.cos(a) * r * 1.2 + a * 3, py = Math.sin(a) * r * 0.8; a === 0 ? g.moveTo(px, py) : g.lineTo(px, py); } g.stroke();
  g.shadowColor = "rgba(0,0,0,0.35)"; g.shadowBlur = 10;
  g.fillStyle = "#ffffff"; k.redondo(g, 80, -60, 110, 110, 18); g.fill(); g.shadowColor = "transparent";
  g.fillStyle = "#b9b9c2"; g.fillRect(105, -95, 16, 38); g.fillRect(150, -95, 16, 38);
  g.restore();
}
export function chicle(g, x, y, s = 1, ang = 0) {
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
  g.shadowColor = "rgba(0,0,0,0.35)"; g.shadowBlur = 10;
  g.fillStyle = "#3fc4c9"; k.redondo(g, -110, -45, 220, 90, 14); g.fill(); g.shadowColor = "transparent";
  g.fillStyle = "#ffffff"; g.font = "bold 40px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("menta", 0, 2);
  g.fillStyle = "rgba(255,255,255,0.3)"; g.fillRect(-100, -38, 200, 14);
  g.restore();
}
// cae dentro del bolso: de grande (cerca de la cámara) a su tamaño, con un rebote al llegar
export function caida(t, t0, dur = 0.45) {
  const u = Math.max(0, Math.min(1, (t - t0) / dur));
  const rebote = t > t0 + dur ? Math.exp(-(t - t0 - dur) * 9) * Math.sin((t - t0 - dur) * 30) * 0.04 : 0;
  return { u, esc: 1 + 1.6 * (1 - u) * (1 - u) + rebote, al: Math.min(1, u * 3) };
}
// el baño de la rumba, a oscuras, con la puerta a la derecha; rosa (0..1): la luz del gloss que lo alumbra
export function banoReal(g, t, rosa = 0) {
  banio(g, t, 0.15 + 0.6 * rosa);
  g.fillStyle = "#1a1420"; g.fillRect(820, 200, 400, 1300);
  g.strokeStyle = "rgba(120,100,140,0.35)"; g.lineWidth = 6; g.strokeRect(850, 240, 340, 1220);
  g.fillStyle = "rgba(255,200,140,0.3)"; g.fillRect(820, 1490, 400, 20);
}
// la luz rosa del gloss sobre lo que haya cerca de (x, y)
export function luzRosa(g, x, y, al, r = 700) {
  if (al <= 0.01) return;
  g.save(); g.globalCompositeOperation = "lighter";
  const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(255,140,200,${0.42 * al})`); gr.addColorStop(1, "rgba(255,120,180,0)");
  g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore();
}
// el cuerpo de la amiga (top violeta de lentejuelas), bajo la cabeza de perfil en (x, y) con escala esc
export function torsoAmiga(g, x, y, esc) {
  const H = 620 * esc;
  g.save(); g.translate(x, y);
  g.fillStyle = "#e3a888"; g.fillRect(-0.12 * H, 0.2 * H, 0.2 * H, 0.45 * H);
  const tg = g.createLinearGradient(-0.6 * H, 0, 0.6 * H, 0); tg.addColorStop(0, "#5b2f8f"); tg.addColorStop(0.5, "#8d5bd0"); tg.addColorStop(1, "#4a2477");
  g.fillStyle = tg; g.beginPath(); g.moveTo(-0.3 * H, 0.6 * H); g.bezierCurveTo(-0.6 * H, 0.66 * H, -0.7 * H, 0.9 * H, -0.72 * H, 1.8 * H);
  g.lineTo(0.75 * H, 1.8 * H); g.bezierCurveTo(0.72 * H, 0.9 * H, 0.55 * H, 0.66 * H, 0.25 * H, 0.6 * H); g.closePath(); g.fill();
  g.fillStyle = "rgba(255,255,255,0.35)"; for (let i = 0; i < 24; i++) { g.beginPath(); g.arc((-0.55 + (i % 6) * 0.22) * H, (0.8 + Math.floor(i / 6) * 0.22) * H, 0.012 * H, 0, 7); g.fill(); }
  g.restore();
}
