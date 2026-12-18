// «¿Por qué en la rumba quedas con boca de payaso? No es que seas torpe: es la luz.»
// Fotograma 0: la rumba de neón; ella sonríe de frente con el gloss corrido fuera del labio. Una sola cámara:
// - «payaso»: la cámara entra a la boca: «boca de payaso».
// - «torpe»: «no eres torpe»; «luz»: la cámara sale y los haces de neón barren: «es la luz».
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, pista, haces, corrido, GLOSS_ROJO } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, claves } = k;
const f1 = v.frase(1), f2 = v.frase(2);
const Trumba = f1.t("rumba"), Tpayaso = f1.t("payaso"), Ttorpe = f2.t("torpe"), Tluz = f2.t("luz"), Tfin = v.frase(3).inicio;
export const desde = 0;
export const momentos = { rumba: Trumba, payaso: Tpayaso, torpe: Ttorpe, luz: Tluz };
const zoom = claves([[0, 1.5], [Tpayaso - 0.4, 1.5], [Tpayaso + 0.1, 2.5], [Tluz - 0.4, 2.5], [Tluz + 0.2, 1.15]]);

export function dibuja(g, t) {
  const Z = zoom(t), u = tr(Z, 1.5, 2.5), cx = 540, cy = Z > 1.5 ? mez(1180, 1300, u) : mez(1080, 1180, tr(Z, 1.15, 1.5));
  vista(g, Z, cx, cy);
  pista(g, t, 1);
  chicaFrente(g, t, { cierra: pulso(t, 2.3, 0.08), labial: GLOSS_ROJO });
  corrido(g, 1);
  sinVista(g);
  haces(g, t, 0.25 + 0.4 * su(tr(t, Tluz - 0.2, Tluz + 0.3)));
  // luces de colores que le pasan por la cara
  g.save(); g.globalCompositeOperation = "lighter";
  const c = ["255,60,170", "60,200,255", "170,80,255"][Math.floor(t * 2.5) % 3];
  g.fillStyle = `rgba(${c},0.10)`; g.fillRect(0, 0, 1080, 1920); g.restore();
  const a = su(tr(t, Tpayaso, Tpayaso + 0.2)) * (1 - su(tr(t, Ttorpe - 0.3, Ttorpe - 0.05)));
  if (a > 0.01) k.pastilla(g, 540, 1640, "boca de payaso", "", "255,90,140", a, 68);
  const b = su(tr(t, Ttorpe, Ttorpe + 0.2)) * (1 - su(tr(t, Tluz - 0.25, Tluz - 0.05)));
  if (b > 0.01) k.pastilla(g, 540, 1640, "no eres torpe", "", "255,255,255", b, 66);
  const l = su(tr(t, Tluz, Tluz + 0.2)) * (1 - su(tr(t, Tfin - 0.2, Tfin)));
  if (l > 0.01) k.pastilla(g, 540, 1640, "es la luz", "", "120,220,255", l, 70);
  velo(g, 0.45);
  marca(g);
}
