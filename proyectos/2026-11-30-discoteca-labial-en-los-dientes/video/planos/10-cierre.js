// «Envíaselo a tu amiga que siempre pregunta si tiene labial en los dientes.»
// De vuelta a la sonrisa del principio, bajo el neón: ahora limpia y con brillo. La cámara se acerca despacio (como
// en el hook); en «amiga» brillan los labios; en «dientes», un círculo verde marca el diente, limpio. El último
// fotograma enlaza con el primero.
import * as k from "#kit";
import { v } from "#voz";
import { destello } from "#piezas/gloss-luz.js";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca, haces, sonrisa } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, pulso } = k;
const f13 = v.frase(13);
const T0 = f13.inicio, Tamiga = f13.t("amiga"), Tdientes = f13.t("dientes");
export const desde = (vv) => vv.frase(13).inicio;
export const momentos = { amiga: Tamiga, dientes: Tdientes };

export function dibuja(g, t) {
  const Z = mez(1.15, 1.4, entra(tr(t, T0, Tdientes + 0.6)));
  sonrisa(g, 540, 1060, 1000 * Z, { mancha: 0, brillo: 1, t });
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.4; const c = Math.sin(t * 2.2) * 0.5 + 0.5;
  g.fillStyle = `rgb(${Math.round(mez(255, 160, c))},${Math.round(mez(140, 120, c))},${Math.round(mez(220, 255, c))})`; g.fillRect(0, 0, 1080, 1920); g.restore();
  haces(g, t, 0.85);
  destello(g, 540 - 140 * Z, 1060 + 205 * Z, pulso(t, Tamiga + 0.1, 0.2), 300);
  destello(g, 540 + 190 * Z, 1060 - 150 * Z, pulso(t, Tamiga + 0.25, 0.18), 240);
  // el círculo verde: el diente, limpio
  const m = su(tr(t, Tdientes - 0.05, Tdientes + 0.45));
  if (m > 0.01) {
    const mx = 540 + (-80) * Z, my = 1060 + (-36) * Z, r = 90 * Z;
    g.save(); g.strokeStyle = "#3ee08a"; g.lineWidth = 10; g.lineCap = "round"; g.shadowColor = "rgba(60,230,140,0.8)"; g.shadowBlur = 20;
    g.beginPath(); g.ellipse(mx, my, r, r * 0.75, -0.2, -Math.PI / 2, -Math.PI / 2 + Math.PI * 1.98 * m); g.stroke(); g.restore();
    destello(g, mx, my, pulso(t, Tdientes + 0.5, 0.2), 220);
  }
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,120,200", 0.15);
  marca(g);
}
