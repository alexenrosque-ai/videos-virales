// «Envíaselo a tu amiga que siempre te pide prestado el labial.»
// De vuelta a la oscuridad del principio: el gloss gira despacio, con la tapa cerrada, y la cámara se aleja; en
// «amiga» un brillo recorre la tapa (el secreto, otra vez): enlaza con el primer fotograma.
import * as k from "#kit";
import { v } from "#voz";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca, oscuridad } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f12 = v.frase(12);
const T0 = f12.inicio, Tamiga = f12.t("amiga"), Tlabial = f12.t("labial");
export const desde = (vv) => vv.frase(12).inicio;
export const momentos = { amiga: Tamiga };

export function dibuja(g, t) {
  oscuridad(g, t, 0.2, 540, 900);
  const giro = (t - T0) * 0.35, ancho = Math.cos(giro * Math.PI * 2), cara = Math.cos(giro * Math.PI) > 0 ? "marca" : "espejo";
  const esc = mez(1.9, 1.55, su(tr(t, T0, Tlabial + 0.5))), x = 540, y = 1200;
  g.save(); g.translate(x, y); g.rotate(0.06 * Math.sin(t * 1.3)); g.scale(Math.max(0.03, Math.abs(ancho)), 1);
  gloss(g, 0, 0, esc, { nombre: "innata", cara, abierto: 0, luz: 0, t, colorTapa: "cromo" });
  g.restore();
  const recorre = tr(t, Tamiga - 0.1, Tamiga + 0.7);
  if (recorre > 0 && recorre < 1) destello(g, x + mez(-70, 70, recorre) * esc * Math.abs(ancho), y - 330 * esc, Math.sin(recorre * Math.PI), 240);
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,170,215", 0.15);
  marca(g);
}
