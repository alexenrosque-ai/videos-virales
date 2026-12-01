// La chica de perfil (pieza): mira a la izquierda, al estilo ilustración de moda: perfil fino, nariz pequeña y
// respingada, labios llenos, pestañas largas, ceja definida, rubor, aro dorado y melena larga ondulada que se mece.
//   import { chica, BOCA_CHICA } from "#piezas/chica-perfil.js";
//   chica(g, x, y, esc, { risa, gloss, luz, luzAl, t, pelo, capa });
// x, y: el centro de la cabeza; esc 1 = la cabeza mide ~620 px. BOCA_CHICA: dónde están los labios (× 620 × esc).
// risa (0..1) cierra el ojo y abre la boca; gloss (0..1) labios rosas mojados que brillan; luz "r,g,b" y luzAl: la luz
// que le da en la cara desde delante; pelo (0..1): cuánto se mece la melena.
// capa: "todo"; o, para ponerle un cuerpo (hombros, top) que empate con el cuello, primero "cara", luego el cuerpo y
// luego "pelo" (la melena cae por encima del hombro). Ver el torso de proyectos/2026-11-28-fila-del-bano-labial-que-brilla/video/planos/05-ella.js.
import * as k from "#kit";

const PIEL = ["#f6d2b8", "#e3a888", "#b9775a"];
export const BOCA_CHICA = [-0.228, 0.142]; // dónde están sus labios (unidades de la cabeza)

function perfil(g) {
  // de la coronilla a la nuca, por delante (la cara mira a la izquierda: x negativa)
  g.beginPath();
  g.moveTo(0.05, -0.47);
  g.bezierCurveTo(-0.1, -0.47, -0.19, -0.38, -0.2, -0.24);          // la frente
  g.bezierCurveTo(-0.205, -0.19, -0.215, -0.16, -0.205, -0.13);      // el arco de la ceja
  g.bezierCurveTo(-0.2, -0.1, -0.235, -0.05, -0.262, 0.0);          // el puente de la nariz
  g.bezierCurveTo(-0.275, 0.025, -0.27, 0.045, -0.245, 0.05);        // la punta, respingada
  g.bezierCurveTo(-0.228, 0.058, -0.215, 0.065, -0.218, 0.085);      // bajo la nariz
  g.bezierCurveTo(-0.225, 0.1, -0.245, 0.108, -0.24, 0.125);         // el labio de arriba
  g.bezierCurveTo(-0.235, 0.135, -0.215, 0.14, -0.218, 0.145);       // la comisura
  g.bezierCurveTo(-0.24, 0.155, -0.24, 0.18, -0.22, 0.19);           // el labio de abajo
  g.bezierCurveTo(-0.205, 0.2, -0.2, 0.21, -0.205, 0.23);            // bajo el labio
  g.bezierCurveTo(-0.215, 0.27, -0.2, 0.305, -0.16, 0.31);           // la barbilla
  g.bezierCurveTo(-0.1, 0.315, -0.04, 0.27, 0.06, 0.2);              // la mandíbula
  g.lineTo(-0.07, 0.3);                                               // (el cuello por delante sale de bajo la barbilla)
  g.bezierCurveTo(-0.075, 0.45, -0.08, 0.62, -0.07, 0.8);
  g.lineTo(0.17, 0.8);
  g.bezierCurveTo(0.15, 0.6, 0.16, 0.4, 0.2, 0.2);                   // la nuca
  g.bezierCurveTo(0.27, 0.0, 0.27, -0.3, 0.18, -0.42);
  g.bezierCurveTo(0.14, -0.46, 0.1, -0.47, 0.05, -0.47);
  g.closePath();
}

// La melena: una masa ondulada que cae por la espalda hasta más abajo de los hombros.
function melena(g, t, mece) {
  const m = (i) => Math.sin(t * 2.2 + i) * 0.015 * mece;
  g.beginPath();
  g.moveTo(-0.17, -0.36);
  g.bezierCurveTo(-0.12, -0.52, 0.12, -0.56, 0.26, -0.44);
  g.bezierCurveTo(0.38, -0.32, 0.36, -0.1, 0.38 + m(1), 0.1);
  g.bezierCurveTo(0.42 + m(2), 0.3, 0.34, 0.45, 0.42 + m(3), 0.62);
  g.bezierCurveTo(0.48 + m(4), 0.8, 0.4, 0.95, 0.46 + m(5), 1.12);
  g.bezierCurveTo(0.3, 1.18, 0.2, 1.1, 0.14 + m(6), 1.0);
  g.bezierCurveTo(0.08, 0.85, 0.14, 0.7, 0.1, 0.55);
  g.bezierCurveTo(0.06, 0.4, 0.12, 0.2, 0.08, 0.06);                 // por detrás de la oreja
  g.bezierCurveTo(0.03, -0.12, -0.04, -0.28, -0.17, -0.36);           // el nacimiento, sobre la frente
  g.closePath();
}

export function chica(g, x, y, esc, o = {}) {
  const { risa = 0, gloss = 0, luz = "255,150,200", luzAl = 0, t = 0, pelo = 0.4, capa = "todo" } = o;
  g.save(); g.translate(x, y); g.scale(esc * 620, esc * 620);
  if (capa === "pelo") { peloDelante(g, t, pelo); g.restore(); return; }
  // la melena de atrás (sombra)
  g.save(); g.translate(0.02, 0.02); melena(g, t, pelo); g.fillStyle = "#1a0b06"; g.fill(); g.restore();
  // la piel: luz desde delante, sombra hacia la nuca
  const pg = g.createLinearGradient(-0.3, -0.1, 0.25, 0.2);
  pg.addColorStop(0, PIEL[0]); pg.addColorStop(0.55, PIEL[1]); pg.addColorStop(1, PIEL[2]);
  perfil(g); g.fillStyle = pg; g.fill();
  g.save(); perfil(g); g.clip();
  // la sombra bajo la mandíbula, sobre el cuello
  const sm = g.createLinearGradient(0, 0.25, 0, 0.45); sm.addColorStop(0, "rgba(120,60,40,0.55)"); sm.addColorStop(1, "rgba(120,60,40,0)");
  g.fillStyle = sm; g.beginPath(); g.moveTo(-0.2, 0.26); g.bezierCurveTo(-0.1, 0.33, 0.0, 0.3, 0.1, 0.22); g.lineTo(0.2, 0.5); g.lineTo(-0.2, 0.5); g.closePath(); g.fill();
  // el rubor y el brillo del pómulo
  const ru = g.createRadialGradient(-0.12, 0.03, 0, -0.12, 0.03, 0.11); ru.addColorStop(0, "rgba(240,110,130,0.45)"); ru.addColorStop(1, "rgba(240,110,130,0)");
  g.fillStyle = ru; g.fillRect(-0.3, -0.1, 0.3, 0.3);
  g.fillStyle = "rgba(255,240,230,0.5)"; g.beginPath(); g.ellipse(-0.13, -0.035, 0.045, 0.014, -0.3, 0, Math.PI * 1.98); g.fill();
  g.fillStyle = "rgba(255,245,235,0.55)"; g.beginPath(); g.ellipse(-0.245, 0.02, 0.012, 0.022, -0.5, 0, Math.PI * 1.98); g.fill(); // la punta de la nariz
  // la luz de delante (el gloss que alumbra)
  if (luzAl > 0) {
    const lg = g.createLinearGradient(-0.3, 0, 0.1, 0); lg.addColorStop(0, `rgba(${luz},${0.55 * luzAl})`); lg.addColorStop(1, `rgba(${luz},0)`);
    g.globalCompositeOperation = "lighter"; g.fillStyle = lg; g.fillRect(-0.3, -0.5, 0.5, 1.4); g.globalCompositeOperation = "source-over";
  }
  g.restore();
  // la oreja, con su aro dorado
  g.fillStyle = PIEL[1]; g.beginPath(); g.ellipse(0.075, -0.02, 0.035, 0.065, 0.15, 0, Math.PI * 1.98); g.fill();
  g.strokeStyle = "rgba(150,80,60,0.6)"; g.lineWidth = 0.008; g.beginPath(); g.ellipse(0.078, -0.02, 0.018, 0.04, 0.15, -1.2, 1.6); g.stroke();
  g.strokeStyle = "#e8c06a"; g.lineWidth = 0.011; g.beginPath(); g.arc(0.07, 0.1, 0.045, -1.3, 4.6); g.stroke();
  g.strokeStyle = "rgba(255,250,220,0.9)"; g.lineWidth = 0.004; g.beginPath(); g.arc(0.07, 0.1, 0.045, 2.0, 2.8); g.stroke();
  // la ceja, definida y arqueada
  g.fillStyle = "#3a1d10"; g.beginPath(); g.moveTo(-0.205, -0.15); g.quadraticCurveTo(-0.17, -0.185, -0.1, -0.175); g.quadraticCurveTo(-0.14, -0.168, -0.2, -0.138); g.closePath(); g.fill();
  // el ojo: almendra de perfil, sombra de ojos rosa, pestañas largas
  const cierra = risa * 0.85;
  g.fillStyle = "rgba(220,110,150,0.45)"; g.beginPath(); g.ellipse(-0.155, -0.112, 0.045, 0.022, -0.1, 0, Math.PI * 1.98); g.fill();
  g.save(); g.translate(-0.165, -0.095); g.scale(1, 1 - cierra);
  g.fillStyle = "#fbf6f2"; g.beginPath(); g.moveTo(-0.032, 0.002); g.quadraticCurveTo(-0.01, -0.018, 0.02, -0.01); g.quadraticCurveTo(0.0, 0.012, -0.032, 0.002); g.fill();
  g.fillStyle = "#4a2414"; g.beginPath(); g.ellipse(-0.016, -0.002, 0.009, 0.011, 0, 0, Math.PI * 1.98); g.fill();
  g.fillStyle = "#fff"; g.beginPath(); g.arc(-0.019, -0.006, 0.003, 0, Math.PI * 1.98); g.fill();
  g.restore();
  g.strokeStyle = "#1a0a05"; g.lineCap = "round";
  g.lineWidth = 0.007; g.beginPath(); g.moveTo(-0.198, -0.093 + cierra * 0.005); g.quadraticCurveTo(-0.17, -0.112 + cierra * 0.016, -0.143, -0.103); g.stroke(); // el párpado
  g.lineWidth = 0.004;
  for (let i = 0; i < 6; i++) { const px = -0.195 + i * 0.008, py = -0.095 + Math.abs(i - 2) * 0.002 + cierra * 0.012; g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px - 0.018, py - 0.012, px - 0.024, py - 0.03); g.stroke(); }
  // los labios: llenos; con gloss, rosas, mojados y con su brillo
  const [bx, by] = BOCA_CHICA;
  const abre = risa * 0.018;
  const lab = g.createLinearGradient(-0.25, 0.1, -0.2, 0.2);
  lab.addColorStop(0, k.mezColor ? "#c0506e" : "#c0506e"); lab.addColorStop(1, "#8e2f4c");
  g.fillStyle = gloss > 0 ? `rgb(${Math.round(192 + 63 * gloss)},${Math.round(80 + 30 * gloss)},${Math.round(110 + 50 * gloss)})` : lab;
  g.beginPath(); g.moveTo(-0.218, 0.142); g.bezierCurveTo(-0.225, 0.125, -0.24, 0.112, -0.242, 0.122); g.bezierCurveTo(-0.246, 0.132, -0.238, 0.14, -0.226, 0.142 - abre * 0.3); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(-0.218, 0.146); g.bezierCurveTo(-0.226, 0.15 + abre, -0.245, 0.16 + abre, -0.236, 0.18 + abre); g.bezierCurveTo(-0.228, 0.19 + abre, -0.215, 0.17 + abre, -0.218, 0.146); g.closePath(); g.fill();
  if (abre > 0.002) { g.fillStyle = "#4a1020"; g.beginPath(); g.ellipse(-0.228, 0.146 + abre / 2, 0.01, abre / 2, 0, 0, Math.PI * 1.98); g.fill(); }
  if (gloss > 0) {
    g.save(); g.globalCompositeOperation = "lighter";
    g.fillStyle = `rgba(255,240,248,${0.9 * gloss})`; g.beginPath(); g.ellipse(-0.235, 0.163 + abre, 0.006, 0.0035, -0.4, 0, Math.PI * 1.98); g.fill();
    g.beginPath(); g.ellipse(-0.236, 0.124, 0.004, 0.002, -0.3, 0, Math.PI * 1.98); g.fill();
    const hg = g.createRadialGradient(-0.23, 0.15, 0, -0.23, 0.15, 0.08); hg.addColorStop(0, `rgba(255,120,180,${0.45 * gloss})`); hg.addColorStop(1, "rgba(255,120,180,0)");
    g.fillStyle = hg; g.fillRect(-0.32, 0.06, 0.18, 0.18);
    g.restore();
  }
  if (capa === "todo") peloDelante(g, t, pelo);
  g.restore();
}

// la melena de delante: sale de la frente, cubre la coronilla y cae por detrás de la oreja
function peloDelante(g, t, pelo) {
  const mg = g.createLinearGradient(-0.15, -0.5, 0.4, 1.0);
  mg.addColorStop(0, "#5e2f17"); mg.addColorStop(0.4, "#3b1a0b"); mg.addColorStop(1, "#1f0c05");
  melena(g, t, pelo); g.fillStyle = mg; g.fill();
  g.save(); melena(g, t, pelo); g.clip(); g.lineCap = "round";
  for (let i = 0; i < 26; i++) {
    const a = i / 26, x0 = -0.1 + a * 0.32, sw = Math.sin(t * 2.2 + i) * 0.012 * pelo;
    g.strokeStyle = i % 3 === 0 ? "rgba(190,120,70,0.45)" : "rgba(10,4,2,0.35)"; g.lineWidth = i % 3 === 0 ? 0.006 : 0.01;
    g.beginPath(); g.moveTo(x0 - 0.05, -0.44 + a * 0.05);
    g.bezierCurveTo(x0 + 0.25, -0.3, x0 + 0.05 + sw, 0.3, x0 + 0.2 + sw, 0.6); g.bezierCurveTo(x0 + 0.3, 0.8, x0 + 0.15, 0.95, x0 + 0.22, 1.12); g.stroke();
  }
  // el brillo del pelo en la coronilla
  g.strokeStyle = "rgba(230,170,120,0.35)"; g.lineWidth = 0.03; g.beginPath(); g.arc(0.08, -0.12, 0.33, -2.4, -1.2); g.stroke();
  g.restore();
}
