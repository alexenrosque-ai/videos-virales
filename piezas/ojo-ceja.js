// El ojo de frente con su ceja, cada pelito por separado, y la piel de la cara alrededor.
//   import { pielCara, ojo, ceja, PELOS_CEJA } from "#piezas/ojo-ceja.js";
//   pielCara(g);                        // fondo de piel (con cámara 2D)
//   ojo(g, 540, 1300, 520, t);          // centro y ancho; parpadea solo
//   ceja(g, 540, 1080, 720, (i, u, p) => 1, "#2a160a", luz);
// largo(i, u, p): factor de largo de cada pelito (p.f, de 0 a 1, sirve para fases distintas); >1 los deja caer sobre
// el ojo. Deja la ceja por debajo de y 500 en pantalla (los subtítulos).
import * as k from "#kit";

const { mez, azar } = k;
export function pielCara(g) {
  const pg = g.createRadialGradient(540, 1000, 100, 540, 1000, 1100); pg.addColorStop(0, "#efbf98"); pg.addColorStop(1, "#b97a52");
  g.fillStyle = pg; g.fillRect(-1000, -600, 3080, 3200);
}
// el ojo de frente, centro (x, y), ancho s
export function ojo(g, x, y, s, t = 0) {
  const parp = Math.pow(Math.max(0, Math.sin(t * 0.9 + 1)), 60);
  g.save(); g.translate(x, y);
  g.fillStyle = "rgba(120,60,30,0.25)"; g.beginPath(); g.ellipse(0, -s * 0.12, s * 0.62, s * 0.34, 0, Math.PI, 0); g.fill();
  g.save(); g.beginPath(); g.moveTo(-s / 2, 0); g.quadraticCurveTo(0, -s * 0.42 * (1 - parp), s / 2, 0); g.quadraticCurveTo(0, s * 0.32 * (1 - parp), -s / 2, 0); g.closePath();
  g.fillStyle = "#fbf6f0"; g.fill(); g.clip();
  const ig = g.createRadialGradient(0, 0, s * 0.03, 0, 0, s * 0.2); ig.addColorStop(0, "#5a3a1a"); ig.addColorStop(1, "#2a1a0a");
  g.fillStyle = ig; g.beginPath(); g.arc(0, 0, s * 0.19, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#0a0604"; g.beginPath(); g.arc(0, 0, s * 0.08, 0, Math.PI * 2); g.fill();
  g.fillStyle = "rgba(255,255,255,0.85)"; g.beginPath(); g.arc(-s * 0.06, -s * 0.06, s * 0.035, 0, Math.PI * 2); g.fill();
  g.restore();
  g.strokeStyle = "#3a2214"; g.lineWidth = s * 0.03; g.lineCap = "round"; g.beginPath(); g.moveTo(-s / 2, 0); g.quadraticCurveTo(0, -s * 0.42 * (1 - parp), s / 2, 0); g.stroke();
  g.restore();
}
// la ceja: los pelitos a lo largo de un arco sobre el ojo (centro x, y; ancho s). largo(i, u) → factor de largo de cada
// pelito (1 = normal); color
const azC = azar(30);
export const PELOS_CEJA = Array.from({ length: 70 }, (_, i) => ({ u: azC(), dy: (azC() - 0.5) * 0.08, l: 0.8 + azC() * 0.4, f: azC() }));
export function ceja(g, x, y, s, largo = () => 1, color = "#2a160a", luz = 0) {
  g.save(); g.translate(x, y); g.lineCap = "round";
  if (luz > 0) k.brillo(g, 0, -s * 0.05, s * 0.7, "255,220,140", 0.6 * luz);
  PELOS_CEJA.forEach((p, i) => {
    const u = p.u, px = mez(-s * 0.55, s * 0.55, u), py = -Math.sin(u * Math.PI) * s * 0.14 + (u - 0.5) * s * 0.06 + p.dy * s;
    const L = s * 0.11 * p.l * largo(i, u, p);
    const a = mez(-0.9, -1.9, u) + (L > s * 0.2 ? 0.0 : 0);
    const caida = Math.max(0, L - s * 0.14) / s;
    g.strokeStyle = color; g.lineWidth = s * 0.012;
    g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px + Math.cos(a) * L * 0.6, py + Math.sin(a) * L * 0.6, px + Math.cos(a) * L * 0.8 + caida * s * 0.3, py + Math.sin(a) * L * 0.5 + caida * s * 1.6); g.stroke();
  });
  g.restore();
}
