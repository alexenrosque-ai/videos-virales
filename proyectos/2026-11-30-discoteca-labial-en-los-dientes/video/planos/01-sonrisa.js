// «¿Tengo labial en los dientes?»
// La sonrisa enorme en la pista: el neón la barre desde el fotograma 0; la cámara se acerca; en «dientes», un círculo
// rojo marca la mancha de labial en un diente.
import * as k from "#kit";
import { v } from "#voz";
import { velo, marca, haces, sonrisa } from "../mundo.js";

export const desde = 0;
const { suave: su, tramo: tr, mez, entra } = k;
const f1 = v.frase(1);
const Tdientes = f1.t("dientes"), Tfin = v.frase(2).inicio;
export const momentos = { dientes: Tdientes };

export function dibuja(g, t) {
  const Z = mez(1.15, 1.45, entra(tr(t, 0, Tfin)));
  sonrisa(g, 540, 1060, 1000 * Z, { mancha: 1, brillo: 0, t });
  // el neón tiñe la piel a ratos
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.45; const c = Math.sin(t * 2.2) * 0.5 + 0.5;
  g.fillStyle = `rgba(${Math.round(mez(255, 160, c))},${Math.round(mez(140, 120, c))},${Math.round(mez(220, 255, c))},1)`; g.fillRect(0, 0, 1080, 1920); g.restore();
  haces(g, t, 0.9);
  // el círculo que marca la mancha
  const m = su(tr(t, Tdientes - 0.05, Tdientes + 0.45));
  if (m > 0.01) {
    const mx = 540 + (-80) * Z, my = 1060 + (-36) * Z, r = 90 * Z;
    g.save(); g.strokeStyle = "#ff2d4a"; g.lineWidth = 10; g.lineCap = "round"; g.shadowColor = "rgba(255,40,70,0.8)"; g.shadowBlur = 20;
    g.beginPath(); g.ellipse(mx, my, r, r * 0.75, -0.2, -Math.PI / 2, -Math.PI / 2 + Math.PI * 1.98 * m); g.stroke(); g.restore();
  }
  velo(g, 0.45);
  marca(g);
}
