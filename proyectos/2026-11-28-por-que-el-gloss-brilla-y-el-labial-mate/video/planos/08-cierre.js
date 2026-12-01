// «Envíaselo a tu amiga que todavía no suelta el mate.»
// Los labios gigantes partidos, como al principio (gloss a la izquierda, mate a la derecha).
// - «mate»: pasa la franja de luz y el lado mate se vuelve gloss: brilla entero. Enlaza con el primer fotograma.
import * as k from "#kit";
import { v } from "#voz";
import { destello } from "#piezas/gloss-luz.js";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { labios, piel, franja, velo, marca, CX, CY } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f11 = v.frase(11);
const T0 = f11.inicio, Tamiga = f11.t("amiga"), Tsuelta = f11.t("suelta"), Tmate = f11.t("mate"), Tfin = v.fin("mate");
export const desde = (vv) => vv.frase(11).inicio;
export const momentos = { amiga: Tamiga, mate: Tmate };

export function dibuja(g, t) {
  const Z = mez(1.3, 1.12, su(tr(t, T0, Tmate))), cx = CX, cy = mez(CY - 30, CY - 60, su(tr(t, T0, Tmate)));
  const pasa = tr(t, Tsuelta - 0.1, Tmate + 0.6);
  const bx = pasa > 0 && pasa < 1 ? mez(-200, 1300, pasa) : null;
  const glDer = su(tr(t, Tmate - 0.15, Tmate + 0.35));
  vista(g, Z, cx, cy);
  piel(g, t);
  labios(g, t, { glIzq: 1, glDer, barre: bx, foco: 0.3 });
  g.save(); g.globalCompositeOperation = "lighter";
  const lg = g.createLinearGradient(0, CY - 420, 0, CY + 420); lg.addColorStop(0, "rgba(255,240,245,0)"); lg.addColorStop(0.5, `rgba(255,240,245,${0.55 * (1 - glDer)})`); lg.addColorStop(1, "rgba(255,240,245,0)");
  g.fillStyle = lg; g.fillRect(CX - 2, CY - 420, 4, 840); g.restore();
  sinVista(g);
  if (bx != null) franja(g, (bx - cx) * Z + 540, 1);
  const P = (x, y) => [(x - cx) * Z + 540, (y - cy) * Z + 960];
  const [dx, dy] = P(CX + 250, CY + 116);
  destello(g, dx, dy, pulso(t, Tmate + 0.2, 0.25), 320);
  // los nombres, como al principio; «MATE» se va cuando el lado mate se vuelve gloss
  k.etiqueta(g, 270 - 110, 640, "GLOSS", "255,225,150", entra(tr(t, T0, T0 + 0.4)), 50);
  k.etiqueta(g, 810 - 95, 640, "MATE", "235,210,215", entra(tr(t, T0, T0 + 0.4)) * (1 - glDer), 50);
  velo(g, 0.35);
  golpeLuz(g, t, T0, "255,220,235", 0.25);
  marca(g);
}
