// «La inocentada se les devolvió.»
// Ella de cerca, en el umbral, con la luz rosa detrás y los labios brillando. Una sola cámara:
// - «inocentada»: una flecha curva sale de ella y vuelve hacia las amigas (fuera de cuadro, a la derecha).
// - «devolvió»: ella guiña un ojo; destello en sus labios: «¡inocentes!».
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { destello } from "#piezas/gloss-luz.js";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { velo, marca } from "../mundo.js";
import { ROSA } from "./01-broma.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f8 = v.frase(8);
const T0 = f8.inicio, Tinocentada = f8.t("inocentada"), Tdevolvio = f8.t("devolvio"), Tfin = v.frase(9).inicio;
export const desde = (vv) => vv.frase(8).inicio;
export const momentos = { flecha: Tinocentada, guino: Tdevolvio };

export function dibuja(g, t) {
  const bg = g.createRadialGradient(540, 900, 60, 540, 900, 1300); bg.addColorStop(0, "#ffb3d9"); bg.addColorStop(0.6, "#b04d8c"); bg.addColorStop(1, "#3a1530");
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  const Z = mez(1, 1.08, su(tr(t, T0, Tfin)));
  vista(g, Z, 540, 1100);
  chicaFrente(g, t, { gloss: 1, cierra: pulso(t, Tdevolvio + 0.15, 0.35) });
  sinVista(g);
  // la flecha curva que vuelve
  const u = su(tr(t, Tinocentada - 0.1, Tdevolvio));
  if (u > 0.01) {
    g.save(); g.strokeStyle = "rgba(255,255,255,0.9)"; g.lineWidth = 10; g.lineCap = "round"; g.setLineDash([24, 18]);
    const N = 40; g.beginPath();
    let ex = 0, ey = 0, px = 0, py = 0;
    for (let i = 0; i <= N * u; i++) { const s = i / N, a = Math.PI * 1.1 * s - 0.2; const x = 760 + 220 * Math.cos(a) , y = 760 - 260 * Math.sin(a) * (1 - 0.3 * s); if (i === 0) g.moveTo(x, y); else g.lineTo(x, y); px = ex; py = ey; ex = x; ey = y; }
    g.stroke(); g.setLineDash([]);
    if (u > 0.95) { const a = Math.atan2(ey - py, ex - px); g.beginPath(); g.moveTo(ex, ey); g.lineTo(ex - 36 * Math.cos(a - 0.5), ey - 36 * Math.sin(a - 0.5)); g.moveTo(ex, ey); g.lineTo(ex - 36 * Math.cos(a + 0.5), ey - 36 * Math.sin(a + 0.5)); g.stroke(); }
    g.restore();
  }
  destello(g, (520 - 540) * Z + 540, (1310 - 1100) * Z + 960, pulso(t, Tdevolvio + 0.3, 0.22), 340);
  const p = su(tr(t, Tdevolvio - 0.1, Tdevolvio + 0.2));
  if (p > 0.01) k.pastilla(g, 540, 1620, "¡inocentes!", "", "255,214,140", p, 84);
  velo(g, 0.45);
  golpeLuz(g, t, T0, `${ROSA}`, 0.12);
  marca(g);
}
