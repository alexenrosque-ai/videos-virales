// Un perfil de hombre dibujado (de la nariz a la nuca, con oreja, ceja, ojo, labios y pelo corto) y su barba pelo a
// pelo, que crece por zonas (bigote, mentón, mejilla, cuello). Sirve para todo lo de barba y cabello: comparar dos
// barbas, una que brota, los huecos de la mejilla, una barba que se llena.
//   import { perfil, hacerPelos, densAmigo, densTu, PIEL_AMIGO, PIEL_TU } from "#piezas/perfil-barba.js";
//   const PELOS = hacerPelos(11);            // una vez, arriba del archivo (la semilla cambia el reparto)
//   perfil(g, { x: 262, y: 1010, mira: 1, piel: PIEL_AMIGO, pelos: PELOS, dens: densAmigo(1), largo: 1, t });
// mira: 1 mira a la derecha, -1 a la izquierda. dens(z, parche) → 0..1: cuánto se ve en cada zona (0 bigote, 1 mentón,
// 2 mejilla, 3 cuello); parche (0..1) sirve para hacer huecos. densAmigo(u): llena; densTu(u): a parches. largo: el
// largo de los pelos (1 normal, 1,3 larga). luz: el borde de luz (0..1). Con esc se cambia el tamaño (unos 490 × 880 a 1).
// Dos caras frente a frente: x 262 (mira 1) y x 818 (mira -1), y 1010. Se dibuja en 2D con la cámara que tengas.
import * as k from "#kit";

const { azar } = k;

// ---------------------------------------------------------------- curvas suaves por puntos
export function curvaCerrada(g, P) {
  const n = P.length;
  g.beginPath(); g.moveTo(P[0][0], P[0][1]);
  for (let i = 0; i < n; i++) {
    const p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n];
    g.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]);
  }
  g.closePath();
}
const dentro = (P, x, y) => {
  let d = false;
  for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
    const [xi, yi] = P[i], [xj, yj] = P[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) d = !d;
  }
  return d;
};

// ---------------------------------------------------------------- el perfil (mirando a la derecha, en coordenadas locales)
// Origen: debajo de la oreja, a la altura de la boca. La cara va de x -300 (nuca) a 190 (nariz), de y -480 a 400.
export const CARA = [
  [-250, 980], [-212, 175], [-262, 30], [-300, -200], [-210, -430], [-40, -490], [90, -430], [128, -320], [138, -248],
  [118, -205], [150, -160], [192, -112], [168, -88], [122, -76], [130, -50], [108, -28], [126, -6], [102, 30], [126, 70],
  [118, 118], [80, 140], [0, 152], [-30, 190], [-60, 980],
];
const PELO = [[96, -410], [60, -470], [-60, -500], [-215, -440], [-305, -220], [-285, -30], [-240, -10], [-232, -140], [-170, -250], [-40, -330], [70, -360]];
const BARBA = [
  [-108, -205], [-60, -150], [10, -112], [70, -84], [96, -40], [86, -20], [112, 2], [98, 30], [122, 70], [114, 116],
  [78, 138], [0, 150], [-30, 186], [-60, 215], [-120, 160], [-150, 95], [-118, 40], [-100, -60],
];
const BIGOTE = [[60, -74], [122, -78], [132, -56], [104, -32], [80, -40]];

// La zona de cada punto: 0 bigote, 1 mentón, 2 mejilla, 3 cuello/mandíbula.
function zona(x, y) {
  if (dentro(BIGOTE, x, y)) return 0;
  if (x > 40 && y > -15) return 1;
  if (y < 70 && x <= 40) return 2;
  return 3;
}
// Ruido suave (para los parches).
function ruido2(x, y, sem) {
  const h = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7 + sem * 74.7) * 43758.5453; return s - Math.floor(s); };
  const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j, ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
  return k.mez(k.mez(h(i, j), h(i + 1, j), ux), k.mez(h(i, j + 1), h(i + 1, j + 1), ux), uy);
}

// Los pelos de una barba: puntos dentro de la barba, cada uno con su zona, su ángulo, su largo y su umbral (se ve si
// la densidad de su zona pasa su umbral).
export function hacerPelos(sem, n = 2600) {
  const az = azar(sem), l = [];
  const xs = BARBA.map((p) => p[0]).concat(BIGOTE.map((p) => p[0])), ys = BARBA.map((p) => p[1]).concat(BIGOTE.map((p) => p[1]));
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  while (l.length < n) {
    const x = x0 + az() * (x1 - x0), y = y0 + az() * (y1 - y0);
    if (!dentro(BARBA, x, y) && !dentro(BIGOTE, x, y)) continue;
    const z = zona(x, y);
    // hacia abajo, un poco hacia delante en el mentón, hacia atrás en el cuello
    const ang = Math.PI / 2 + (z === 1 ? -0.35 : z === 3 ? 0.25 : z === 0 ? -0.2 : 0.05) + (az() - 0.5) * 0.7;
    l.push({ x, y, z, ang, L: 14 + az() * 16, curva: (az() - 0.5) * 0.9, umbral: az(), parche: ruido2(x / 46, y / 46, sem), tono: az() });
  }
  return l;
}

// Dibuja un perfil. o: { x, y, esc, mira (1 derecha, -1 izquierda), piel: [claro, medio, oscuro], pelos, dens(z, p) →
// 0..1 (cuánto se ve en esa zona, con p el parche), largo (0..1), luz (0..1 brillo extra) }.
export function perfil(g, o) {
  const { x, y, esc = 1, mira = 1, piel, pelos, dens, largo = 1, luz = 0, t = 0 } = o;
  g.save(); g.translate(x, y); g.scale(esc * mira, esc);
  // sombra en el fondo
  g.save(); g.shadowColor = "rgba(0,0,0,0.55)"; g.shadowBlur = 80; g.shadowOffsetX = -30 * mira; g.shadowOffsetY = 30;
  curvaCerrada(g, CARA); g.fillStyle = piel[1]; g.fill(); g.restore();
  // la piel: luz desde delante (la cara), sombra en la nuca
  const pg = g.createLinearGradient(190, -300, -300, 200);
  pg.addColorStop(0, piel[0]); pg.addColorStop(0.45, piel[1]); pg.addColorStop(1, piel[2]);
  curvaCerrada(g, CARA); g.fillStyle = pg; g.fill();
  g.save(); curvaCerrada(g, CARA); g.clip();
  g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.18; g.drawImage(k.manchas, -400, -600, 800, 1100);
  g.globalAlpha = 0.08; g.drawImage(k.red, -400, -600, 800, 1100);
  g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
  // la mejilla, más rosada; la sombra bajo la mandíbula
  const mj = g.createRadialGradient(50, -110, 10, 50, -110, 120); mj.addColorStop(0, "rgba(220,110,90,0.22)"); mj.addColorStop(1, "rgba(220,110,90,0)");
  g.fillStyle = mj; g.fillRect(-100, -260, 300, 300);
  const sj = g.createLinearGradient(0, 110, 0, 300); sj.addColorStop(0, "rgba(40,15,5,0)"); sj.addColorStop(0.3, "rgba(40,15,5,0.42)"); sj.addColorStop(1, "rgba(40,15,5,0)");
  g.fillStyle = sj; g.fillRect(-300, 110, 500, 190);
  const cu = g.createLinearGradient(0, 300, 0, 900); cu.addColorStop(0, "rgba(10,20,14,0)"); cu.addColorStop(1, "rgba(10,20,14,0.85)");
  g.fillStyle = cu; g.fillRect(-300, 300, 500, 700);
  // el pelo de la cabeza
  curvaCerrada(g, PELO);
  const hg = g.createLinearGradient(60, -470, -300, -60); hg.addColorStop(0, "#3b2618"); hg.addColorStop(1, "#140a05");
  g.fillStyle = hg; g.fill();
  g.save(); curvaCerrada(g, PELO); g.clip(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.35; g.drawImage(k.red2, -320, -520, 250, 260); g.drawImage(k.red2, -70, -520, 250, 260); g.drawImage(k.red2, -320, -260, 250, 260);
  g.globalCompositeOperation = "screen"; g.globalAlpha = 0.25; const br = g.createLinearGradient(80, -450, -100, -300); br.addColorStop(0, "rgba(255,210,170,0.6)"); br.addColorStop(1, "rgba(255,210,170,0)"); g.fillStyle = br; g.fillRect(-320, -520, 450, 400); g.restore();
  g.restore();
  // la oreja
  g.save(); g.translate(-125, -125);
  const og = g.createRadialGradient(10, -10, 5, 0, 0, 70); og.addColorStop(0, piel[0]); og.addColorStop(1, piel[2]);
  g.beginPath(); g.ellipse(0, 0, 40, 64, -0.15, 0, Math.PI * 2); g.fillStyle = og; g.fill();
  g.strokeStyle = "rgba(60,25,10,0.55)"; g.lineWidth = 5; g.beginPath(); g.ellipse(2, -2, 24, 44, -0.15, -1.2, 2.6); g.stroke();
  g.restore();
  // la ceja y el ojo
  g.lineCap = "round";
  g.strokeStyle = "#22140b"; g.lineWidth = 14; g.beginPath(); g.moveTo(40, -258); g.quadraticCurveTo(95, -272, 132, -252); g.stroke();
  g.strokeStyle = "rgba(40,20,10,0.9)"; g.lineWidth = 6; g.beginPath(); g.moveTo(68, -214); g.quadraticCurveTo(95, -224, 116, -212); g.stroke();
  g.fillStyle = "#1b0f08"; g.beginPath(); g.ellipse(104, -210, 7, 9, 0, 0, Math.PI * 2); g.fill();
  // los labios
  g.fillStyle = "rgba(150,60,50,0.55)";
  g.beginPath(); g.moveTo(108, -28); g.quadraticCurveTo(122, -40, 129, -50); g.lineTo(122, -30); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(108, -28); g.quadraticCurveTo(128, -12, 125, -6); g.lineTo(110, -18); g.closePath(); g.fill();
  // el borde de luz por delante
  g.save(); curvaCerrada(g, CARA); g.clip();
  g.strokeStyle = `rgba(255,236,200,${0.35 + 0.4 * luz})`; g.lineWidth = 10; g.filter = "blur(4px)";
  g.translate(-6, 0); curvaCerrada(g, CARA); g.stroke();
  g.restore();

  // la barba: primero la sombra (cuanto más densa, más oscura), luego pelo a pelo
  if (pelos && largo > 0) {
    const media = [0, 1, 2, 3].map((z) => { let s = 0, c = 0; for (const p of pelos) if (p.z === z) { s += Math.min(1, dens(z, p.parche)); c++; } return c ? s / c : 0; });
    g.save(); curvaCerrada(g, CARA); g.clip();
    for (const [P, z] of [[BARBA, 2], [BIGOTE, 0]]) {
      const d = z === 0 ? media[0] : (media[1] + media[2] + media[3]) / 3;
      g.globalAlpha = Math.min(0.75, d * 0.8) * Math.min(1, largo * 1.4);
      curvaCerrada(g, P); g.fillStyle = "#1d1007"; g.filter = "blur(6px)"; g.fill(); g.filter = "none";
    }
    g.restore();
    g.lineCap = "round";
    for (const p of pelos) {
      const d = dens(p.z, p.parche);
      if (p.umbral > d) continue;
      const crece = Math.min(1, Math.max(0, (d - p.umbral) * 6)) * largo;
      if (crece <= 0.02) continue;
      const L = p.L * crece, an = p.ang + 0.07 * Math.sin(t * 2.2 + p.x * 0.03 + p.y * 0.02), ex = p.x + Math.cos(an) * L, ey = p.y + Math.sin(an) * L;
      const cx = p.x + Math.cos(an + p.curva) * L * 0.55, cy = p.y + Math.sin(an + p.curva) * L * 0.55;
      const c = 18 + p.tono * 30;
      g.strokeStyle = `rgb(${c + 14},${c * 0.6 + 4},${c * 0.3})`; g.lineWidth = 3.2;
      g.beginPath(); g.moveTo(p.x, p.y); g.quadraticCurveTo(cx, cy, ex, ey); g.stroke();
      if (p.tono > 0.7) { g.strokeStyle = "rgba(190,130,80,0.35)"; g.lineWidth = 1.2; g.stroke(); }
    }
  }
  g.restore();
}

// Las dos caras y sus barbas.
export const PIEL_AMIGO = ["#d29468", "#a86a44", "#5b3220"];
export const PIEL_TU = ["#e8b48c", "#c2885f", "#6e4128"];
export const PELOS_AMIGO = hacerPelos(11);
export const PELOS_TU = hacerPelos(29);
// La densidad de cada zona. Amigo: todo lleno (u de 0 a 1). Tú: bigote y mentón a medias, mejilla a parches.
export const densAmigo = (u) => () => u * 1.05;
export function densTu(u, mejilla = 0.32) {
  return (z, parche) => {
    const base = z === 0 ? 0.38 : z === 1 ? 0.5 : z === 2 ? (parche > 0.6 ? mejilla : mejilla * 0.08) : (parche > 0.55 ? 0.3 : 0.04);
    return base * u;
  };
}
