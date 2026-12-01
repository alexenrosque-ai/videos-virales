// La chica de frente (pieza): primer plano mirando a la cámara, al estilo ilustración de moda: melena larga con raya
// al lado, cejas definidas, ojos con delineado y sombra rosa, rubor, labios llenos, cuello, hombros y top dorado de
// lentejuelas. Ocupa la pantalla de 1080 × 1920 (la cara, de y 690 a 1425; los labios, en x 430-650, y ~1295).
//   import { chicaFrente } from "#piezas/chica-frente.js";
//   const puntaX = chicaFrente(g, t, { cierra, gloss });
// cierra (0..1): el parpadeo. labial: los dos colores de sus labios (arriba, abajo), por defecto rosa. gloss (0..1): hasta dónde le ha pasado el gloss por los labios, de la comisura izquierda
// a la derecha (los deja rosas, mojados y con brillitos). Devuelve la x de la punta del aplicador (por donde va el
// gloss), para poner ahí la varita (#piezas/gloss-luz.js, tapa) y la luz.
// El fondo (la pista, luces...) va antes, y la luz de delante, después: la pieza solo dibuja a la chica.
import * as k from "#kit";

const { mez } = k;
const PIEL = ["#f6d2b8", "#e3a888", "#b9775a"];
const CX = 540;

// la cara (óvalo), simétrica
function cara(g) {
  g.beginPath(); g.moveTo(CX, 690);
  g.bezierCurveTo(CX + 220, 690, CX + 305, 830, CX + 300, 1000);
  g.bezierCurveTo(CX + 295, 1150, CX + 220, 1300, CX + 110, 1380);
  g.bezierCurveTo(CX + 60, 1415, CX + 30, 1425, CX, 1425);
  g.bezierCurveTo(CX - 30, 1425, CX - 60, 1415, CX - 110, 1380);
  g.bezierCurveTo(CX - 220, 1300, CX - 295, 1150, CX - 300, 1000);
  g.bezierCurveTo(CX - 305, 830, CX - 220, 690, CX, 690);
  g.closePath();
}
function labios(g) {
  g.beginPath(); g.moveTo(CX - 110, 1290);
  g.bezierCurveTo(CX - 80, 1268, CX - 45, 1248, CX - 22, 1252);
  g.bezierCurveTo(CX - 10, 1254, CX - 4, 1262, CX, 1264);
  g.bezierCurveTo(CX + 4, 1262, CX + 10, 1254, CX + 22, 1252);
  g.bezierCurveTo(CX + 45, 1248, CX + 80, 1268, CX + 110, 1290);
  g.bezierCurveTo(CX + 80, 1325, CX + 40, 1345, CX, 1345);
  g.bezierCurveTo(CX - 40, 1345, CX - 80, 1325, CX - 110, 1290);
  g.closePath();
}
function ojo(g, x, lado, cierra) {
  const y = 1005;
  // la sombra de ojos rosa, difuminada
  const sg = g.createRadialGradient(x, y - 30, 0, x, y - 30, 110);
  sg.addColorStop(0, "rgba(225,110,150,0.55)"); sg.addColorStop(1, "rgba(225,110,150,0)");
  g.fillStyle = sg; g.fillRect(x - 120, y - 140, 240, 170);
  g.save(); g.translate(x, y); g.scale(lado, 1);
  const alto = 1 - cierra;
  // el blanco del ojo y el iris
  g.save(); g.beginPath(); g.moveTo(-68, 4); g.bezierCurveTo(-35, -38 * alto, 30, -40 * alto, 68, -6); g.bezierCurveTo(30, 26 * alto, -35, 26 * alto, -68, 4); g.closePath();
  g.fillStyle = "#fbf4f0"; g.fill(); g.clip();
  const ig = g.createRadialGradient(4, -4, 4, 4, -4, 30); ig.addColorStop(0, "#8a5a32"); ig.addColorStop(0.7, "#4a2614"); ig.addColorStop(1, "#24110a");
  g.fillStyle = ig; g.beginPath(); g.arc(4, -4, 30, 0, Math.PI * 1.98); g.fill();
  g.fillStyle = "#0c0503"; g.beginPath(); g.arc(4, -4, 12, 0, Math.PI * 1.98); g.fill();
  g.fillStyle = "rgba(255,255,255,0.95)"; g.beginPath(); g.arc(-6, -14, 7, 0, Math.PI * 1.98); g.fill();
  g.fillStyle = "rgba(255,170,210,0.7)"; g.beginPath(); g.arc(14, 6, 4, 0, Math.PI * 1.98); g.fill(); // el reflejo de la luz rosa
  g.restore();
  // el delineado con su colita y las pestañas
  g.strokeStyle = "#140805"; g.lineCap = "round"; g.lineWidth = 7;
  g.beginPath(); g.moveTo(-70, 4); g.bezierCurveTo(-35, -40 * alto, 30, -42 * alto, 70, -8); g.lineTo(92, -26); g.stroke();
  g.lineWidth = 3.5;
  g.lineWidth = 3;
  for (let i = 0; i < 6; i++) { const u = 0.35 + (i / 5) * 0.65, px = mez(-55, 68, u), py = -34 * alto * Math.sin(Math.PI * (0.15 + 0.75 * u)) - 2, l = 14 + u * 22; g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px + 4, py - l * 0.7, px + l * 0.8, py - l); g.stroke(); }
  g.lineWidth = 2.5; g.strokeStyle = "rgba(20,8,5,0.6)"; g.beginPath(); g.moveTo(-60, 8); g.bezierCurveTo(-30, 26 * alto, 30, 24 * alto, 66, 0); g.stroke();
  g.restore();
}
function ceja(g, x, lado) {
  g.save(); g.translate(x, 905); g.scale(lado, 1);
  g.fillStyle = "#3a1d10"; g.beginPath(); g.moveTo(-85, 18); g.bezierCurveTo(-50, -14, 20, -26, 85, -4); g.bezierCurveTo(30, -12, -40, -2, -85, 24); g.closePath(); g.fill();
  g.restore();
}
// el pelo: la melena de detrás y las dos cortinas de delante, con la raya al lado
function peloAtras(g) {
  const pg = g.createLinearGradient(0, 600, 0, 1900); pg.addColorStop(0, "#4e2612"); pg.addColorStop(1, "#1a0905");
  g.fillStyle = pg; g.beginPath(); g.moveTo(CX + 20, 560);
  g.bezierCurveTo(CX + 330, 560, CX + 400, 800, CX + 390, 1100); g.bezierCurveTo(CX + 380, 1400, CX + 470, 1650, CX + 430, 1950);
  g.lineTo(CX - 430, 1950); g.bezierCurveTo(CX - 470, 1650, CX - 380, 1400, CX - 390, 1100);
  g.bezierCurveTo(CX - 400, 800, CX - 300, 560, CX + 20, 560); g.fill();
}
function peloDelante(g, t) {
  const pg = g.createLinearGradient(CX - 300, 600, CX + 300, 1600); pg.addColorStop(0, "#6a3519"); pg.addColorStop(0.5, "#3d1c0b"); pg.addColorStop(1, "#1f0c05");
  const s = Math.sin(t * 2) * 6;
  g.fillStyle = pg; g.beginPath();
  // la cortina izquierda (la raya está a la derecha del centro: cae más pelo por la izquierda)
  g.moveTo(CX + 40, 640);
  g.bezierCurveTo(CX - 120, 640, CX - 270, 720, CX - 300, 900); g.bezierCurveTo(CX - 320, 1100, CX - 260, 1300, CX - 300 + s, 1550);
  g.bezierCurveTo(CX - 330, 1750, CX - 280, 1850, CX - 300, 1950); g.lineTo(CX - 460, 1950);
  g.bezierCurveTo(CX - 430, 1600, CX - 400, 1300, CX - 380, 1000); g.bezierCurveTo(CX - 360, 700, CX - 150, 560, CX + 40, 580); g.closePath();
  // la cortina derecha
  g.moveTo(CX + 40, 640);
  g.bezierCurveTo(CX + 180, 650, CX + 285, 760, CX + 300, 920); g.bezierCurveTo(CX + 315, 1100, CX + 270, 1320, CX + 310 - s, 1560);
  g.bezierCurveTo(CX + 340, 1760, CX + 290, 1860, CX + 310, 1950); g.lineTo(CX + 460, 1950);
  g.bezierCurveTo(CX + 430, 1600, CX + 400, 1300, CX + 385, 1000); g.bezierCurveTo(CX + 370, 720, CX + 230, 580, CX + 40, 580); g.closePath(); g.fill();
  // mechones con brillo, solo dentro del pelo
  g.save(); g.clip(); g.lineCap = "round";
  for (let i = 0; i < 18; i++) {
    const lado = i % 2 ? 1 : -1, a = i / 18, x0 = CX + 40 + lado * (40 + a * 160);
    g.strokeStyle = i % 3 === 0 ? "rgba(200,130,80,0.4)" : "rgba(10,4,2,0.35)"; g.lineWidth = i % 3 === 0 ? 4 : 7;
    g.beginPath(); g.moveTo(CX + 40 + lado * 20, 600 + a * 30);
    g.bezierCurveTo(x0 + lado * 180, 720, CX + lado * (310 + a * 60) + s * lado, 1200, CX + lado * (330 + a * 90), 1950); g.stroke();
  }
  g.strokeStyle = "rgba(240,180,130,0.35)"; g.lineWidth = 18; g.beginPath(); g.arc(CX + 40, 900, 300, -2.3, -1.3); g.stroke();
  g.restore();
}

export function chicaFrente(g, t, { cierra = 0, gloss = 0, labial = ["#c45a78", "#9c3655"] } = {}) {
  const aplica = gloss;
  peloAtras(g);
  // el cuello, los hombros y el top dorado
  const cg = g.createLinearGradient(0, 1300, 0, 1700); cg.addColorStop(0, PIEL[2]); cg.addColorStop(1, PIEL[1]);
  g.fillStyle = cg; g.beginPath(); g.moveTo(CX - 80, 1300); g.lineTo(CX + 80, 1300); g.lineTo(CX + 92, 1600); g.bezierCurveTo(CX + 260, 1640, CX + 420, 1680, CX + 480, 1800); g.lineTo(CX + 480, 1950); g.lineTo(CX - 480, 1950); g.lineTo(CX - 480, 1800); g.bezierCurveTo(CX - 420, 1680, CX - 260, 1640, CX - 92, 1600); g.closePath(); g.fill();
  const sb = g.createLinearGradient(0, 1380, 0, 1520); sb.addColorStop(0, "rgba(90,40,25,0.6)"); sb.addColorStop(1, "rgba(90,40,25,0)");
  g.fillStyle = sb; g.fillRect(CX - 95, 1380, 190, 140);
  g.strokeStyle = "rgba(150,80,55,0.35)"; g.lineWidth = 6; g.beginPath(); g.moveTo(CX - 200, 1700); g.quadraticCurveTo(CX - 100, 1670, CX - 30, 1700); g.moveTo(CX + 200, 1700); g.quadraticCurveTo(CX + 100, 1670, CX + 30, 1700); g.stroke();
  const tg = g.createLinearGradient(CX - 400, 1760, CX + 400, 1950); tg.addColorStop(0, "#f6dc93"); tg.addColorStop(0.5, "#c99a45"); tg.addColorStop(1, "#6a4a1a");
  g.fillStyle = tg; g.beginPath(); g.moveTo(CX - 480, 1790); g.quadraticCurveTo(CX, 1740, CX + 480, 1790); g.lineTo(CX + 480, 1950); g.lineTo(CX - 480, 1950); g.closePath(); g.fill();
  // la cara: la piel con su luz, el rubor y las sombras suaves
  const fg = g.createRadialGradient(CX - 60, 980, 60, CX, 1050, 420); fg.addColorStop(0, PIEL[0]); fg.addColorStop(0.7, PIEL[1]); fg.addColorStop(1, PIEL[2]);
  cara(g); g.fillStyle = fg; g.fill();
  g.save(); cara(g); g.clip();
  for (const bx of [CX - 175, CX + 175]) { const rg = g.createRadialGradient(bx, 1125, 0, bx, 1125, 120); rg.addColorStop(0, "rgba(240,110,130,0.42)"); rg.addColorStop(1, "rgba(240,110,130,0)"); g.fillStyle = rg; g.fillRect(bx - 130, 1000, 260, 260); }
  // la nariz: una sombra a un lado, la punta con su brillo y las aletas
  g.strokeStyle = "rgba(150,80,55,0.35)"; g.lineWidth = 10; g.lineCap = "round"; g.beginPath(); g.moveTo(CX - 30, 1040); g.quadraticCurveTo(CX - 42, 1120, CX - 38, 1170); g.stroke();
  g.fillStyle = "rgba(255,240,230,0.6)"; g.beginPath(); g.ellipse(CX + 2, 1168, 14, 10, 0, 0, Math.PI * 1.98); g.fill();
  g.strokeStyle = "rgba(120,55,35,0.6)"; g.lineWidth = 4;
  g.beginPath(); g.moveTo(CX - 40, 1185); g.quadraticCurveTo(CX - 28, 1200, CX - 12, 1196); g.stroke();
  g.beginPath(); g.moveTo(CX + 40, 1185); g.quadraticCurveTo(CX + 28, 1200, CX + 12, 1196); g.stroke();
  // los pómulos con brillo
  g.fillStyle = "rgba(255,240,230,0.35)"; for (const bx of [CX - 190, CX + 190]) { g.beginPath(); g.ellipse(bx, 1080, 50, 16, bx < CX ? 0.3 : -0.3, 0, Math.PI * 1.98); g.fill(); }
  g.restore();
  // las cejas y los ojos (parpadea una vez)
  ceja(g, CX - 135, -1); ceja(g, CX + 135, 1);
  ojo(g, CX - 135, -1, cierra); ojo(g, CX + 135, 1, cierra);
  // los labios: su color, y el gloss que va quedando por donde pasa la varita
  const lg = g.createLinearGradient(0, 1250, 0, 1345); lg.addColorStop(0, labial[0]); lg.addColorStop(1, labial[1]);
  labios(g); g.fillStyle = lg; g.fill();
  g.strokeStyle = "rgba(70,15,30,0.85)"; g.lineWidth = 5; g.beginPath(); g.moveTo(CX - 106, 1290); g.bezierCurveTo(CX - 50, 1300, CX - 20, 1292, CX, 1298); g.bezierCurveTo(CX + 20, 1292, CX + 50, 1300, CX + 106, 1290); g.stroke();
  const puntaX = mez(CX - 100, CX + 100, aplica);
  if (aplica > 0) {
    g.save(); labios(g); g.clip();
    g.beginPath(); g.rect(0, 1200, puntaX + 12, 200); g.clip();
    const gg = g.createLinearGradient(0, 1250, 0, 1345); gg.addColorStop(0, "#f07a96"); gg.addColorStop(0.5, "#e9577e"); gg.addColorStop(1, "#c93a62");
    g.fillStyle = gg; g.fillRect(0, 1200, 1080, 200);
    g.globalCompositeOperation = "lighter";
    g.fillStyle = "rgba(255,240,248,0.85)"; g.beginPath(); g.ellipse(CX - 30, 1318, 34, 9, -0.1, 0, Math.PI * 1.98); g.fill();
    g.beginPath(); g.ellipse(CX + 40, 1322, 18, 6, 0.1, 0, Math.PI * 1.98); g.fill();
    g.beginPath(); g.ellipse(CX - 50, 1268, 16, 4, -0.3, 0, Math.PI * 1.98); g.fill();
    for (let i = 0; i < 40; i++) { const px = CX - 100 + ((i * 53) % 200), py = 1256 + ((i * 37) % 84), tw = Math.max(0, Math.sin(t * 6 + i)); g.fillStyle = `rgba(255,230,240,${0.5 * tw})`; g.fillRect(px, py, 3, 3); }
    g.restore();
  }
  peloDelante(g, t);
  return puntaX;
}
