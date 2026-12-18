// «La solución es simple: luz blanca justo en la boca.»
// Ella de frente, en la rumba apagada y gris. Una sola cámara:
// - «luz»: un foco blanco se enciende desde arriba y cae en su cara: dentro del foco vuelve el color.
// - «boca»: la cámara baja a la boca, ya con su rojo y el corrido a la vista: «justo en la boca».
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, pista, corrido, GLOSS_ROJO } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f6 = v.frase(6);
const T0 = f6.inicio, Tsolucion = f6.t("solucion"), Tluz = f6.t("luz"), Tblanca = f6.t("blanca"), Tboca = f6.t("boca"), Tfin = v.frase(7).inicio;
export const desde = (vv) => vv.frase(6).inicio;
export const momentos = { solucion: Tsolucion, luz: Tluz, blanca: Tblanca, boca: Tboca };

export function dibuja(g, t) {
  const baja = su(tr(t, Tboca - 0.6, Tboca + 0.2));
  const Z = mez(1.15, 2.0, baja), cx = 540, cy = mez(1060, 1280, baja);
  vista(g, Z, cx, cy);
  pista(g, t, 0.3);
  chicaFrente(g, t, { cierra: pulso(t, T0 + 0.3, 0.08), labial: GLOSS_ROJO });
  corrido(g, 1);
  sinVista(g);
  const P = (x, y) => [(x - cx) * Z + 540, (y - cy) * Z + 960];
  const [bx, by] = P(540, 1295);
  const on = su(tr(t, Tluz - 0.1, Tluz + 0.25)), r = (270 + 60 * on) * Z * mez(1, 0.8, baja);
  // fuera del foco: gris y oscuro; dentro: su color
  g.save(); g.beginPath(); g.rect(0, 0, 1080, 1920); g.ellipse(bx, by, r * on + 1, r * 0.9 * on + 1, 0, 0, 7);
  g.clip("evenodd");
  g.globalCompositeOperation = "saturation"; g.fillStyle = "rgba(128,128,128,1)"; g.fillRect(0, 0, 1080, 1920);
  g.globalCompositeOperation = "source-over"; g.fillStyle = `rgba(4,2,8,${0.45 + 0.15 * on})`; g.fillRect(0, 0, 1080, 1920);
  g.restore();
  if (on > 0.01) {
    g.save(); g.globalCompositeOperation = "lighter";
    const cg = g.createLinearGradient(0, 0, 0, by); cg.addColorStop(0, `rgba(255,255,255,${0.35 * on})`); cg.addColorStop(1, `rgba(255,255,255,${0.08 * on})`);
    g.fillStyle = cg; g.beginPath(); g.moveTo(bx - 70, -10); g.lineTo(bx + 70, -10); g.lineTo(bx + r, by); g.lineTo(bx - r, by); g.closePath(); g.fill();
    const lg = g.createRadialGradient(bx, by, 0, bx, by, r); lg.addColorStop(0, `rgba(255,255,255,${0.16 * on})`); lg.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = lg; g.fillRect(0, 0, 1080, 1920); g.restore();
  }
  const golpe = pulso(t, Tluz + 0.05, 0.12);
  if (golpe > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,255,255,${0.25 * golpe})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  const a = su(tr(t, Tsolucion, Tsolucion + 0.2)) * (1 - su(tr(t, Tluz - 0.25, Tluz - 0.05)));
  if (a > 0.01) k.pastilla(g, 540, 1640, "la solución", "", "255,255,255", a, 66);
  const b = su(tr(t, Tblanca, Tblanca + 0.2)) * (1 - su(tr(t, Tboca - 0.3, Tboca - 0.05)));
  if (b > 0.01) k.pastilla(g, 540, 1640, "luz blanca", "", "255,255,255", b, 70);
  const c = su(tr(t, Tboca, Tboca + 0.2)) * (1 - su(tr(t, Tfin - 0.25, Tfin - 0.03)));
  if (c > 0.01) k.pastilla(g, 540, 1640, "justo en la boca", "", "255,255,255", c, 62);
  velo(g, 0.45);
  marca(g);
}
