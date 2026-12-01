// El reloj de arena dorado (pieza compartida; para la urgencia de un video de venta, «mientras lo piensas…»): tapas y
// postes de oro, el vidrio con su brillo, la arena que baja arriba y crece en montaña abajo, y el chorro que cae.
// Centro en (x, y), 760 de alto a escala s. gira: radianes (para que se dé vuelta al entrar: de Math.PI a 0).
// arena: lo que ya cayó, de 0 a 1. t: el segundo (mueve los granos del chorro).
//   import { relojArena } from "#piezas/reloj-arena.js";
//   relojArena(g, 540, 1060, 1.15, Math.PI * (1 - k.entra(k.tramo(t, t0, t0 + 0.5))), k.tramo(t, t0 + 0.3, t1) * 0.85, t);
import * as k from "#kit";

export function relojArena(g, x, y, s, gira, arena, t) {
  g.save(); g.translate(x, y); g.rotate(gira); g.scale(s, s);
  k.brillo(g, 0, 0, 1100, "255,190,80", 0.3);
  const vidrio = () => {
    g.beginPath(); g.moveTo(-165, -330); g.bezierCurveTo(-170, -120, -14, -70, -14, 0); g.bezierCurveTo(-14, 70, -170, 120, -165, 330);
    g.lineTo(165, 330); g.bezierCurveTo(170, 120, 14, 70, 14, 0); g.bezierCurveTo(14, -70, 170, -120, 165, -330); g.closePath();
  };
  // los postes de atrás
  g.fillStyle = "#8a6200"; for (const px of [-120, 120]) { k.redondo(g, px - 9, -340, 18, 680, 9); g.fill(); }
  // el vidrio
  vidrio(); g.fillStyle = "rgba(170,205,255,0.10)"; g.fill();
  // la arena: arriba baja, abajo crece en montaña
  const am = g.createLinearGradient(0, -330, 0, 330); am.addColorStop(0, "#ffd86a"); am.addColorStop(1, "#e8a024");
  g.save(); vidrio(); g.clip(); g.fillStyle = am;
  const yArriba = k.mez(-250, -16, arena);
  if (arena < 1) { g.beginPath(); g.moveTo(-200, yArriba); g.quadraticCurveTo(0, yArriba + 40 * (1 - arena), 200, yArriba); g.lineTo(200, 0); g.lineTo(-200, 0); g.closePath(); g.fill(); }
  const yAbajo = k.mez(330, 110, arena);
  g.beginPath(); g.moveTo(-200, 340); g.lineTo(-200, yAbajo + 90); g.quadraticCurveTo(0, yAbajo - 70, 200, yAbajo + 90); g.lineTo(200, 340); g.closePath(); g.fill();
  // el chorro que cae, con sus granos que bajan
  if (arena > 0 && arena < 1) {
    g.fillStyle = "#ffcc4a"; g.fillRect(-3.5, 0, 7, yAbajo + 5);
    for (let i = 0; i < 6; i++) { const u = (t * 2.2 + i / 6) % 1; g.beginPath(); g.arc(Math.sin(i * 3) * 2, u * yAbajo, 4, 0, Math.PI * 2); g.fill(); }
  }
  g.restore();
  // el brillo del vidrio
  vidrio(); g.strokeStyle = "rgba(225,238,255,0.55)"; g.lineWidth = 5; g.stroke();
  g.strokeStyle = "rgba(255,255,255,0.45)"; g.lineWidth = 9; g.lineCap = "round";
  g.beginPath(); g.moveTo(-128, -290); g.bezierCurveTo(-132, -170, -70, -110, -40, -70); g.stroke();
  g.beginPath(); g.moveTo(-128, 290); g.bezierCurveTo(-132, 200, -90, 150, -66, 120); g.stroke();
  // los postes de adelante y las tapas
  const oro = g.createLinearGradient(-220, 0, 220, 0); oro.addColorStop(0, "#b88a00"); oro.addColorStop(0.35, "#ffe27a"); oro.addColorStop(0.7, "#ffd000"); oro.addColorStop(1, "#9a7000");
  g.fillStyle = oro; for (const px of [-190, 190]) { k.redondo(g, px - 13, -345, 26, 690, 13); g.fill(); }
  for (const py of [-372, 330]) { k.redondo(g, -225, py, 450, 42, 18); g.fill(); g.fillStyle = "rgba(255,255,255,0.35)"; k.redondo(g, -205, py + 6, 410, 10, 5); g.fill(); g.fillStyle = oro; }
  g.restore();
}
