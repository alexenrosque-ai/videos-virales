// «Envíaselo a tu amiga que siempre se está lamiendo los labios.»
// Los labios del principio, enormes, ahora rosas y brillantes; la cámara se acerca despacio. En «amiga», destellos;
// en «lamiendo», un reflejo cruza la piel. El último fotograma enlaza con el primero del video.
import * as k from "#kit";
import { v } from "#voz";
import { destello } from "#piezas/gloss-luz.js";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca, piel, labios } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, pulso } = k;
const f9 = v.frase(9);
const T0 = f9.inicio, Tamiga = f9.t("amiga"), Tlamiendo = f9.t("lamiendo");
export const desde = (vv) => vv.frase(9).inicio;
export const momentos = { amiga: Tamiga, lamiendo: Tlamiendo };

export function dibuja(g, t) {
  const Z = mez(1.15, 1.5, su(tr(t, T0, f9.fin + 0.6)));
  piel(g, t, su(tr(t, Tlamiendo - 0.2, Tlamiendo + 0.7)), su(tr(t, Tlamiendo - 0.4, Tlamiendo)) * (1 - su(tr(t, Tlamiendo + 0.6, Tlamiendo + 0.8))));
  labios(g, 540, 1060, 1000 * Z, { seco: 0, gloss: 0.5 + 0.3 * su(tr(t, Tamiga - 0.2, Tamiga + 0.3)), t });
  destello(g, 540 - 160 * Z, 1060 + 110 * Z, pulso(t, Tamiga + 0.1, 0.2), 320);
  destello(g, 540 + 200 * Z, 1060 - 90 * Z, pulso(t, Tamiga + 0.25, 0.18), 260);
  velo(g, 0.4);
  golpeLuz(g, t, T0, "255,180,210", 0.12);
  marca(g);
}
