// El estudio verde y la cámara 2D (pieza compartida).
//   import { vista, sinVista, camino2D, fondo, vineta, velo, golpeLuz } from "#piezas/estudio.js";
//   const cam = camino2D([[t0, [Z, cx, cy]], [t1, [Z, cx, cy]], ...]);   // Z: zoom; cx, cy: el centro del mundo en pantalla
//   const [Z, cx, cy] = cam(t); vista(g, Z, cx, cy);  ...dibuja el mundo...  sinVista(g); velo(g, 0.45); vineta(g, 0.55);
// fondo(g, luces): el estudio verde con sus luces. velo: la sombra suave detrás del subtítulo. golpeLuz(g, t, t0, "r,g,b"):
// un golpe de luz que se apaga en 0,35 s (para que un corte entre dos sitios oscuros se note).
import * as k from "#kit";

const { mez } = k;

export function vista(g, Z, cx, cy) { g.setTransform(Z, 0, 0, Z, 540 - cx * Z, 960 - cy * Z); }
export const sinVista = (g) => g.setTransform(1, 0, 0, 1, 0, 0);
export function camino2D(claves) {
  const Zs = k.claves(claves.map(([t, c]) => [t, Math.log(c[0])])), X = k.claves(claves.map(([t, c]) => [t, c[1]])), Y = k.claves(claves.map(([t, c]) => [t, c[2]]));
  return (t) => [Math.exp(Zs(t)), X(t), Y(t)];
}
export function fondo(g, luces = [[420, 860], [860, 1000]]) {
  g.save(); sinVista(g);
  const bg = g.createLinearGradient(0, 0, 0, 1920);
  bg.addColorStop(0, "#03241a"); bg.addColorStop(0.55, "#06362a"); bg.addColorStop(1, "#010c08");
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  for (const [x, y] of luces) {
    const r = g.createRadialGradient(x, y, 40, x, y, 780);
    r.addColorStop(0, "rgba(80,200,150,0.30)"); r.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = r; g.fillRect(0, 0, 1080, 1920);
  }
  g.globalCompositeOperation = "screen"; g.globalAlpha = 0.07; g.drawImage(k.manchas, -200, -200, 1500, 2400);
  g.restore();
}
export function vineta(g, al = 0.55) {
  g.save(); sinVista(g);
  const vg = g.createRadialGradient(540, 960, 480, 540, 960, 1250);
  vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, `rgba(0,0,0,${al})`);
  g.fillStyle = vg; g.fillRect(0, 0, 1080, 1920); g.restore();
}
export function velo(g, al = 0.45) {
  if (al <= 0.01) return;
  g.save(); sinVista(g);
  const vg = g.createLinearGradient(0, 200, 0, 680);
  vg.addColorStop(0, `rgba(2,14,10,${al})`); vg.addColorStop(0.6, `rgba(2,14,10,${al * 0.7})`); vg.addColorStop(1, "rgba(2,14,10,0)");
  g.fillStyle = vg; g.fillRect(0, 0, 1080, 680); g.restore();
}

export function golpeLuz(g, t, t0, color = "90,230,170", al = 0.3) {
  const fl = 1 - k.suave(k.tramo(t, t0, t0 + 0.35));
  if (fl <= 0 || t < t0) return;
  g.save(); sinVista(g); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(${color},${al * fl})`; g.fillRect(0, 0, 1080, 1920); g.restore();
}
