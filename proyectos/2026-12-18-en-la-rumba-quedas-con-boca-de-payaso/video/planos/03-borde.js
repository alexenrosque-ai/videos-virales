// «Ya no sabes dónde termina tu labio, y el gloss se te sale sin darte cuenta.»
// Su boca de cerca, en la rumba a media luz y casi gris. Una sola cámara:
// - «termina»: el borde del labio parpadea y se borra: «¿dónde termina?».
// - «gloss»: una varita entra y pinta; «sale»: se pasa del borde y el rojo queda corrido: «se sale».
// - «cuenta»: ella sonríe, sin darse cuenta: «sin darte cuenta».
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { tapa } from "#piezas/gloss-luz.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, pista, corrido, aGris, GLOSS_ROJO } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f5 = v.frase(5);
const T0 = f5.inicio, Ttermina = f5.t("termina"), Tlabio = f5.t("labio"), Tgloss = f5.t("gloss"), Tsale = f5.t("sale"), Tcuenta = f5.t("cuenta"), Tfin = v.frase(6).inicio;
export const desde = (vv) => vv.frase(5).inicio;
export const momentos = { termina: Ttermina, gloss: Tgloss, sale: Tsale, cuenta: Tcuenta };

export function dibuja(g, t) {
  const sal = su(tr(t, Tcuenta - 0.4, Tfin - 0.3));
  const Z = mez(2.3, 1.6, sal), cx = 540, cy = mez(1290, 1200, sal);
  vista(g, Z, cx, cy);
  pista(g, t, 0.35);
  chicaFrente(g, t, { cierra: pulso(t, T0 + 0.6, 0.08), labial: GLOSS_ROJO });
  // el borde del labio: una línea de puntos que parpadea y se borra
  const borde = su(tr(t, Ttermina - 0.2, Ttermina + 0.1)) * (1 - su(tr(t, Tlabio + 0.1, Tgloss - 0.1)));
  if (borde > 0.01) {
    const parp = 0.5 + 0.5 * Math.sin(t * 22);
    g.save(); g.strokeStyle = `rgba(255,255,255,${0.85 * borde * parp})`; g.lineWidth = 5; g.setLineDash([14, 12]);
    g.beginPath(); g.ellipse(540, 1297, 118 + 6 * Math.sin(t * 9), 52 + 4 * Math.sin(t * 7), 0, 0, 7); g.stroke(); g.restore();
  }
  // la varita pinta de izquierda a derecha y se pasa del borde
  const pinta = tr(t, Tgloss - 0.15, Tsale + 0.35);
  const wx = mez(400, 765, su(pinta)), wy = 1290 - 25 * Math.sin(pinta * Math.PI * 3);
  g.save(); g.beginPath(); g.rect(380, 1180, Math.max(0, wx - 380), 260); g.clip(); corrido(g, pinta > 0 ? 1 : 0); g.restore();
  const vis = su(tr(t, Tgloss - 0.4, Tgloss - 0.1)) * (1 - su(tr(t, Tsale + 0.35, Tsale + 0.7)));
  if (vis > 0.01) tapa(g, wx + 240 * (1 - vis), wy, 0.42, 0.95, 0, t, "objeto", "negro");
  sinVista(g);
  aGris(g, 0.55, 0.25);
  const a = su(tr(t, Ttermina, Ttermina + 0.2)) * (1 - su(tr(t, Tgloss - 0.3, Tgloss - 0.05)));
  if (a > 0.01) k.pastilla(g, 540, 1640, "¿dónde termina?", "", "255,255,255", a, 64);
  const b = su(tr(t, Tsale, Tsale + 0.2)) * (1 - su(tr(t, Tcuenta - 0.3, Tcuenta - 0.05)));
  if (b > 0.01) k.pastilla(g, 540, 1640, "se sale", "", "255,120,140", b, 70);
  const c = su(tr(t, Tcuenta, Tcuenta + 0.2)) * (1 - su(tr(t, Tfin - 0.25, Tfin - 0.03)));
  if (c > 0.01) k.pastilla(g, 540, 1640, "sin darte cuenta", "", "255,255,255", c, 62);
  velo(g, 0.45);
  marca(g);
}
