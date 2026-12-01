// El hombre de perfil que se queda calvo (sobre #piezas/perfil-barba.js): las entradas y la coronilla que asoman y se
// juntan, la luz del cuero, un brillo que cruza la cabeza y un tinte rojo; los pelos de la cabeza que se sueltan y caen;
// y la DHT como bola violeta con luz.
//   import { hombre, pelosQueCaen, bolaDHT, enMundo, CUERO, MENTON, PIEL_CALVO, PELOS_CALVO } from "#piezas/calvo.js";
//   const O = { x: 450, y: 1250, esc: 1.3 };        // mira: 1 a la derecha (por defecto), -1 a la izquierda
//   hombre(g, t, { o: O, dens: densAmigo(0.8), largo: 1, calva: 0.6, brilla: null, rojo: 0 });
//   pelosQueCaen(g, t, { o: O, t0: -1.4, t1: 3, vida: 1.5, n: 220 });   // sueltan de t0 a t1; vida: lo que caen
//   bolaDHT(g, x, y, r, al, luz);
// calva: 0 todo el pelo, 1 calvo (queda la corona de atrás). brilla: 0..1 (un brillo que cruza la cabeza) o null.
// enMundo(O, CUERO) / enMundo(O, MENTON): el centro de la cabeza y de la barba en el mundo (para brillos y chispas).
// Con piel y pelos se cambia la cara (por defecto PIEL_CALVO y PELOS_CALVO).
import * as k from "#kit";
import { CARA, curvaCerrada, hacerPelos, perfil } from "#piezas/perfil-barba.js";

const { azar, mez } = k;

export const PIEL_CALVO = ["#e2a97e", "#b97a52", "#673a22"];
export const PELOS_CALVO = hacerPelos(17);
export const CUERO = [-40, -440];
export const MENTON = [40, 70];
export const enMundo = (o, [lx, ly]) => [o.x + lx * o.esc * (o.mira ?? 1), o.y + ly * o.esc];

export function hombre(g, t, { o, dens, largo = 1, luz = 0, calva = 0, brilla = null, rojo = 0, piel = PIEL_CALVO, pelos = PELOS_CALVO }) {
  perfil(g, { ...o, mira: o.mira ?? 1, piel, pelos, dens, largo, luz, t });
  if (calva <= 0.001 && rojo <= 0) return;
  g.save(); g.translate(o.x, o.y); g.scale(o.esc * (o.mira ?? 1), o.esc);
  curvaCerrada(g, CARA); g.clip();
  const c = Math.min(1, calva);
  const zonas = [
    [100, -430, 150 * k.suave(Math.min(1, c * 1.6)), 120 * k.suave(Math.min(1, c * 1.6))],
    [-140, -500, 170 * k.suave(Math.min(1, c * 1.3)), 120 * k.suave(Math.min(1, c * 1.3))],
    [-30, -500, 250 * k.suave(k.tramo(c, 0.35, 1)), 190 * k.suave(k.tramo(c, 0.35, 1))],
  ];
  g.beginPath();
  for (const [x, y, rx, ry] of zonas) if (rx > 1) { g.moveTo(x + rx, y); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 1.98); g.closePath(); }
  const pg = g.createLinearGradient(190, -300, -300, 200);
  pg.addColorStop(0, piel[0]); pg.addColorStop(0.45, piel[1]); pg.addColorStop(1, piel[2]);
  g.fillStyle = pg; g.filter = "blur(14px)"; g.fill(); g.fill(); g.filter = "none";
  g.save(); g.clip();
  g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.16; g.drawImage(k.manchas, -400, -620, 800, 600);
  g.globalCompositeOperation = "screen"; g.globalAlpha = 0.5;
  const lz = g.createRadialGradient(40, -470, 10, 40, -470, 220); lz.addColorStop(0, "rgba(255,235,210,0.7)"); lz.addColorStop(1, "rgba(255,235,210,0)");
  g.fillStyle = lz; g.fillRect(-320, -560, 520, 400);
  if (rojo > 0) { g.globalCompositeOperation = "source-over"; g.globalAlpha = 0.35 * rojo; g.fillStyle = "rgb(255,70,60)"; g.fillRect(-320, -560, 520, 400); }
  if (brilla != null && brilla > 0 && brilla < 1) {
    g.globalCompositeOperation = "lighter"; g.globalAlpha = 1;
    const bx = mez(-340, 220, brilla), gr = g.createLinearGradient(bx - 70, -520, bx + 70, -380);
    gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(0.5, "rgba(255,255,240,0.75)"); gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr; g.fillRect(-340, -560, 580, 420);
  }
  g.restore();
  g.restore();
}

const azP = azar(515);
const CAEN = Array.from({ length: 220 }, () => {
  const a = azP() * 6.2832, r = Math.sqrt(azP());
  return { x: -40 + Math.cos(a) * r * 230, y: -450 + Math.sin(a) * r * 80, L: 38 + azP() * 40, giro: (azP() - 0.5) * 9, a0: azP() * 6.28, vx: (azP() - 0.5) * 260, vy: -80 - azP() * 200, tono: azP() };
});
export function pelosQueCaen(g, t, { o, t0, t1, vida = 1.6, n = 220, sem = 0 }) {
  g.save(); g.translate(o.x, o.y); g.scale(o.esc * (o.mira ?? 1), o.esc); g.lineCap = "round";
  for (let i = 0; i < n; i++) {
    const p = CAEN[(i * 7 + sem * 31) % CAEN.length], ts = mez(t0, t1, ((i * 0.618 + sem * 0.37) % 1)), d = t - ts;
    if (d < 0 || d > vida) continue;
    const x = p.x + p.vx * d, y = p.y + p.vy * d + 0.5 * 2600 * d * d;
    const al = Math.min(1, d * 8) * (1 - k.suave(k.tramo(d, vida * 0.6, vida)));
    const an = p.a0 + p.giro * d, ex = Math.cos(an) * p.L, ey = Math.sin(an) * p.L;
    const c = 22 + p.tono * 34;
    g.strokeStyle = `rgba(${c + 16},${c * 0.6 + 6},${c * 0.3},${al})`; g.lineWidth = 2.8;
    g.beginPath(); g.moveTo(x - ex / 2, y - ey / 2); g.quadraticCurveTo(x + ey * 0.12, y - ex * 0.12, x + ex / 2, y + ey / 2); g.stroke();
  }
  g.restore();
}

export function bolaDHT(g, x, y, r, al = 1, luz = 0) {
  if (al <= 0.01 || r <= 0.5) return;
  k.brillo(g, x, y, r * (6 + 3 * luz), "160,90,255", (0.55 + 0.4 * luz) * al);
  g.save(); g.globalAlpha *= al;
  const gr = g.createRadialGradient(x - r * 0.35, y - r * 0.4, 1, x, y, r);
  gr.addColorStop(0, "#f6e8ff"); gr.addColorStop(0.45, "#b27cff"); gr.addColorStop(1, "#5a22c0");
  g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.fill();
  g.globalCompositeOperation = "multiply"; g.globalAlpha *= 0.25; g.save(); g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.clip(); g.drawImage(k.manchas, x - r, y - r, r * 2, r * 2); g.restore();
  g.restore();
  k.reflejo(g, x - r * 0.55, y - r * 0.6, r * 0.22, r * 0.4, 0.4 * al);
}
