// «Envíaselo a tu amiga que siempre se maquilla en el taxi.»
// De vuelta en el asiento de atrás del taxi, de noche: ella, lista, con el gloss brillando; las luces pasan por la
// ventana y las farolas le cruzan la cara. La cámara se aleja entre los cabezales (al revés que al principio): enlaza
// con el primer fotograma.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { destello } from "#piezas/gloss-luz.js";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { interior, delante, farolas, noche, velo, marca } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f13 = v.frase(13);
const T0 = f13.inicio, Tamiga = f13.t("amiga"), Ttaxi = f13.t("taxi");
export const desde = (vv) => vv.frase(13).inicio;
export const momentos = { amiga: Tamiga, taxi: Ttaxi };

export function dibuja(g, t) {
  const aleja = su(tr(t, T0, Ttaxi + 0.6));
  const Z = mez(1.1, 0.68, aleja), cy = mez(1080, 1140, aleja);
  vista(g, Z, 540, cy);
  interior(g, t, 1, 1);
  chicaFrente(g, t, { gloss: 1, labial: ["#c4405e", "#93263f"], cierra: pulso(t, Tamiga + 0.2, 0.07) });
  sinVista(g);
  noche(g, 0.42);
  farolas(g, t, 1);
  destello(g, (520 - 540) * Z + 540, (1318 - cy) * Z + 960, pulso(t, Tamiga + 0.35, 0.2), 260);
  delante(g, t, 1 - aleja);
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,190,120", 0.15);
  marca(g);
}
