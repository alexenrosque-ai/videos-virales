// Debajo de la piel, en corte (pieza compartida): el aire arriba, la epidermis, la dermis con fibras y la grasa; un
// folículo con su vaina, su bulbo, su papila, su pelo y el vasito de sangre con glóbulos que corren.
//   import { capas, foliculo, vaso, PAPILA } from "#piezas/piel-foliculo.js";
//   capas(g, t); foliculo(g, 0, t, { enc: 0.8, color: "190,140,255" });   // con una cámara 2D (zoom ~0,7-1,6)
//   vaso(u) → el punto [x, y] del vasito (u de 0 a 1, hasta la papila): para que algo suba por la sangre.
// foliculo: { prof (profundidad de la papila), esc, enc (cuánto se enciende), sale (cuánto pelo sale), vasoOn, color }.
// folículos con su pelo, su bulbo y su papila; el vasito de sangre que llega a la papila.
// Coordenadas del mundo: la superficie de la piel en y = 0; el folículo grande en x = 0, con la papila en (0, 1100).
import * as k from "#kit";

const { azar } = k;
export const PAPILA = [0, 1100];

const azF = azar(808);
const FIBRAS = Array.from({ length: 70 }, () => ({ x: -1400 + azF() * 2800, y: 120 + azF() * 1500, l: 120 + azF() * 260, a: (azF() - 0.5) * 0.8, w: 6 + azF() * 10 }));
const GRASA = Array.from({ length: 60 }, () => ({ x: -1500 + azF() * 3000, y: 1480 + azF() * 700, r: 50 + azF() * 70 }));

// el fondo: aire, epidermis ondulada, dermis con fibras, grasa
export function capas(g, t) {
  // aire
  const ai = g.createLinearGradient(0, -1600, 0, 0); ai.addColorStop(0, "#021a12"); ai.addColorStop(1, "#0b3a2a");
  g.fillStyle = ai; g.fillRect(-2000, -1600, 4000, 1600);
  // dermis
  const de = g.createLinearGradient(0, 0, 0, 1700); de.addColorStop(0, "#d98a78"); de.addColorStop(0.5, "#b8585a"); de.addColorStop(1, "#7a2c38");
  g.fillStyle = de; g.fillRect(-2000, 0, 4000, 2600);
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.22; g.drawImage(k.manchas, -2000, 0, 4000, 2600); g.restore();
  // fibras (colágeno): trazos claros suaves
  g.save(); g.lineCap = "round";
  for (const f of FIBRAS) {
    g.strokeStyle = "rgba(255,210,195,0.16)"; g.lineWidth = f.w;
    g.beginPath(); g.moveTo(f.x, f.y); g.quadraticCurveTo(f.x + f.l / 2, f.y + Math.sin(t * 0.6 + f.x) * 6 + f.l * f.a * 0.4, f.x + f.l, f.y + f.l * f.a); g.stroke();
  }
  g.restore();
  // grasa: bolsas amarillas
  for (const b of GRASA) {
    const gr = g.createRadialGradient(b.x - b.r * 0.3, b.y - b.r * 0.3, 4, b.x, b.y, b.r);
    gr.addColorStop(0, "#ffe9a8"); gr.addColorStop(0.8, "#e8b862"); gr.addColorStop(1, "#a0702e");
    g.fillStyle = gr; g.beginPath(); g.arc(b.x, b.y, b.r, 0, 6.2832); g.fill();
  }
  // epidermis: banda clara ondulada
  g.beginPath(); g.moveTo(-2000, 0);
  for (let x = -2000; x <= 2000; x += 40) g.lineTo(x, Math.sin(x * 0.012) * 6);
  for (let x = 2000; x >= -2000; x -= 40) g.lineTo(x, 70 + Math.sin(x * 0.02) * 22);
  g.closePath();
  const ep = g.createLinearGradient(0, 0, 0, 90); ep.addColorStop(0, "#f6c9a4"); ep.addColorStop(1, "#d99a7a");
  g.fillStyle = ep; g.fill();
  g.strokeStyle = "rgba(255,240,225,0.7)"; g.lineWidth = 4;
  g.beginPath(); for (let x = -2000; x <= 2000; x += 40) x === -2000 ? g.moveTo(x, Math.sin(x * 0.012) * 6) : g.lineTo(x, Math.sin(x * 0.012) * 6); g.stroke();
}

// El vasito de sangre: una curva que sube a la papila y vuelve a bajar. u de 0 a 1 → punto.
export function vaso(u, x0 = 0) {
  const P = [[x0 - 620, 1750], [x0 - 300, 1500], [x0 - 60, 1300], [x0, 1160]];
  const b = (a, c, d, e, s) => (1 - s) ** 3 * a + 3 * (1 - s) ** 2 * s * c + 3 * (1 - s) * s * s * d + s ** 3 * e;
  return [b(P[0][0], P[1][0], P[2][0], P[3][0], u), b(P[0][1], P[1][1], P[2][1], P[3][1], u)];
}
function dibujaVaso(g, x0, t) {
  for (const [w, c] of [[64, "#6e0f1c"], [50, "#c62a3a"], [16, "rgba(255,150,150,0.5)"]]) {
    g.strokeStyle = c; g.lineWidth = w; g.lineCap = "round";
    g.beginPath(); for (let i = 0; i <= 30; i++) { const [x, y] = vaso(i / 30, x0); i ? g.lineTo(x, y) : g.moveTo(x, y); }
    for (let i = 30; i >= 0; i--) { const [x, y] = vaso(i / 30, x0); g.lineTo(-x + 2 * x0 + 40, y); }
    g.stroke();
  }
  // glóbulos que corren por dentro
  for (let i = 0; i < 14; i++) {
    const u = ((t * 0.35 + i / 14) % 1), [x, y] = vaso(u * 0.95, x0);
    g.fillStyle = "rgba(255,90,100,0.85)"; g.beginPath(); g.ellipse(x, y, 13, 8, 0.7, 0, 6.2832); g.fill();
  }
}

// Un folículo en x0 (con la papila a la profundidad prof): la vaina, el bulbo, la papila y el pelo que sale.
// enc: cuánto se enciende el bulbo (0..1); esc: tamaño.
export function foliculo(g, x0, t, { prof = 1100, esc = 1, enc = 0, sale = 420, vasoOn = true, color = "255,220,160" } = {}) {
  g.save(); g.translate(x0, 0); g.scale(esc, esc);
  const yb = prof / esc;
  if (vasoOn) dibujaVaso(g, 0, t);
  // la vaina: un tubo claro desde la superficie hasta el bulbo
  const vg = g.createLinearGradient(-60, 0, 60, 0);
  vg.addColorStop(0, "#9c4a4c"); vg.addColorStop(0.3, "#f0b9a6"); vg.addColorStop(0.7, "#e7a690"); vg.addColorStop(1, "#8a3e42");
  g.fillStyle = vg; k.redondo(g, -52, 40, 104, yb - 110, 40); g.fill();
  // el bulbo: forma de cebolla
  g.beginPath(); g.moveTo(-52, yb - 170);
  g.bezierCurveTo(-60, yb - 110, -130, yb - 70, -125, yb + 10);
  g.bezierCurveTo(-120, yb + 95, -40, yb + 120, 0, yb + 118);
  g.bezierCurveTo(40, yb + 120, 120, yb + 95, 125, yb + 10);
  g.bezierCurveTo(130, yb - 70, 60, yb - 110, 52, yb - 170); g.closePath();
  const bg = g.createRadialGradient(-30, yb - 30, 10, 0, yb, 160); bg.addColorStop(0, "#ffd6c4"); bg.addColorStop(0.7, "#e39886"); bg.addColorStop(1, "#9a4a4e");
  g.fillStyle = bg; g.fill();
  g.strokeStyle = "rgba(255,235,225,0.6)"; g.lineWidth = 4; g.stroke();
  // la papila: el corazón rojo del bulbo
  const pg = g.createRadialGradient(-12, yb + 30, 4, 0, yb + 45, 70); pg.addColorStop(0, "#ff9a9a"); pg.addColorStop(1, "#b0263a");
  g.fillStyle = pg; g.beginPath(); g.ellipse(0, yb + 45, 56, 66, 0, 0, 6.2832); g.fill();
  // el pelo: de la parte alta del bulbo hacia arriba, saliendo de la piel
  const hg = g.createLinearGradient(-16, 0, 16, 0); hg.addColorStop(0, "#1a0d06"); hg.addColorStop(0.45, "#6a4024"); hg.addColorStop(1, "#140904");
  g.fillStyle = hg;
  g.beginPath(); g.moveTo(-20, yb - 40); g.lineTo(-17, -sale + 40); g.quadraticCurveTo(-8, -sale - 10, 4, -sale); g.lineTo(17, -sale + 40); g.lineTo(20, yb - 40);
  g.quadraticCurveTo(0, yb - 10, -20, yb - 40); g.fill();
  g.fillStyle = "rgba(255,210,170,0.25)"; g.fillRect(-9, -sale + 50, 5, yb - 90 + sale - 50);
  // la luz al encenderse
  if (enc > 0) {
    k.brillo(g, 0, yb + 20, 420, color, 0.9 * enc);
    g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = 0.35 * enc;
    g.fillStyle = `rgb(${color})`; g.beginPath(); g.ellipse(0, yb + 20, 125, 115, 0, 0, 6.2832); g.fill(); g.restore();
  }
  g.restore();
}
