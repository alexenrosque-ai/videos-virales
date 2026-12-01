// «¿Por qué tus labios se resecan más que el resto de tu cara?»
// Fotograma 0: unos labios enormes, rosas y brillantes, llenan la pantalla; la cámara se aleja. En «resecan» se
// agrietan de golpe: se apagan, salen grietas y pielecitas. En «resto de tu cara» un reflejo de luz cruza la piel de
// alrededor, lisa y brillante; los labios siguen secos.
import * as k from "#kit";
import { v } from "#voz";
import { velo, marca, piel, labios } from "../mundo.js";

export const desde = 0;
const { suave: su, tramo: tr, mez, entra } = k;
const f1 = v.frase(1);
const Tresecan = f1.t("resecan"), Tresto = f1.t("resto"), Tcara = f1.t("cara"), Tfin = v.frase(2).inicio;
export const momentos = { resecan: Tresecan, brillo: Tresto };

export function dibuja(g, t) {
  const Z = mez(2.3, 1.15, entra(tr(t, 0, Tresecan + 0.6)));
  const seco = su(tr(t, Tresecan - 0.1, Tresecan + 0.45));
  piel(g, t, su(tr(t, Tresto - 0.15, Tcara + 0.4)), su(tr(t, Tresto - 0.3, Tresto)) * (1 - su(tr(t, Tcara + 0.3, Tcara + 0.5))));
  // un poco de temblor al agrietarse
  const tiembla = Math.sin(t * 70) * 4 * k.pulso(t, Tresecan + 0.1, 0.15);
  labios(g, 540 + tiembla, 1060, 1000 * Z, { seco, gloss: 0.5 * (1 - seco), t });
  velo(g, 0.4);
  marca(g);
}
