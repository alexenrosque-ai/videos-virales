// La barrera de la piel como un muro de ladrillos con su cemento (las ceramidas), y la gota de agua.
//   import { muro, gota } from "#piezas/barrera-piel.js";
//   muro(g, x, y, cols, filas, bw, bh, cemento, luz);   // cemento 0..1 (0: huecos; 1: lleno y dorado)
//   gota(g, x, y, s, al);
import * as k from "#kit";

const { mez } = k;
// el muro de la barrera: esquina (x, y), cols × filas ladrillos de bw × bh; cemento 0..1; luz del cemento
export function muro(g, x, y, cols, filas, bw, bh, cemento = 1, luz = 0) {
  const j = 14 * cemento + 4;
  g.save();
  // el cemento detrás
  if (cemento > 0) { const cg = g.createLinearGradient(0, y, 0, y + filas * bh); cg.addColorStop(0, "#ffe9a0"); cg.addColorStop(1, "#e8c255"); g.globalAlpha = Math.min(1, cemento * 1.5); g.fillStyle = cg; g.fillRect(x - 6, y - 6, cols * bw + 12, filas * bh + 12); g.globalAlpha = 1; }
  if (luz > 0) k.brillo(g, x + cols * bw / 2, y + filas * bh / 2, cols * bw * 0.6, "255,230,140", 0.6 * luz);
  for (let f = 0; f < filas; f++) for (let c = -1; c < cols; c++) {
    const bx = x + c * bw + (f % 2 ? bw / 2 : 0), by = y + f * bh;
    const x0 = Math.max(x, bx + j / 2), x1 = Math.min(x + cols * bw, bx + bw - j / 2); if (x1 <= x0) continue;
    const lg = g.createLinearGradient(0, by, 0, by + bh); lg.addColorStop(0, "#e9a58e"); lg.addColorStop(1, "#c4705c");
    g.fillStyle = lg; k.redondo(g, x0, by + j / 2, x1 - x0, bh - j, 10); g.fill();
    g.fillStyle = "rgba(255,255,255,0.2)"; g.fillRect(x0 + 6, by + j / 2 + 5, x1 - x0 - 12, 6);
  }
  g.restore();
}
export function gota(g, x, y, s, al = 1) {
  if (al <= 0) return;
  g.save(); g.globalAlpha *= al;
  const gg = g.createRadialGradient(x - s * 0.3, y, s * 0.1, x, y + s * 0.2, s); gg.addColorStop(0, "#d8f4ff"); gg.addColorStop(1, "#2a8ad8");
  g.fillStyle = gg; g.beginPath(); g.moveTo(x, y - s * 1.3); g.bezierCurveTo(x + s * 0.4, y - s * 0.6, x + s, y, x + s, y + s * 0.3); g.arc(x, y + s * 0.3, s, 0, Math.PI); g.bezierCurveTo(x - s, y, x - s * 0.4, y - s * 0.6, x, y - s * 1.3); g.fill();
  g.restore();
}
