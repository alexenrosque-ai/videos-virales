// «Envíaselo a tu amiga que siempre te hace las bromas.»
// El pasillo de la fiesta: ella en el umbral, brillando, y sus amigas riéndose con ella. La cámara se aleja hasta ver la
// puerta y la guirnalda, como al principio (enlaza con el primer fotograma).
import * as k from "#kit";
import { v } from "#voz";
import { chica } from "#piezas/chica-perfil.js";
import { destello } from "#piezas/gloss-luz.js";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { velo, marca, pasillo, interruptor } from "../mundo.js";
import { ROSA } from "./01-broma.js";
import { umbral, cuerpo, AMIGAS, DX, DY } from "./07-sale.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f10 = v.frase(10);
const T0 = f10.inicio, Tamiga = f10.t("amiga"), Tbromas = f10.t("bromas");
export const desde = (vv) => vv.frase(10).inicio;
export const momentos = { amiga: Tamiga, bromas: Tbromas };

export function dibuja(g, t) {
  const aleja = su(tr(t, T0, Tbromas + 0.6)), Z = mez(1.15, 0.92, aleja), cx = mez(420, 560, aleja), cy = mez(1050, 1060, aleja);
  vista(g, Z, cx, cy);
  pasillo(g, t, 1);
  umbral(g, t, 1, DX, DY, 0.42, { cierra: pulso(t, Tamiga + 0.2, 0.08) });
  interruptor(g, 560, 1020, 0);
  for (const [x, y, s, c, ph] of AMIGAS) {
    cuerpo(g, x, y, s, c);
    chica(g, x, y, s, { t, risa: 0.6 + 0.3 * Math.sin(t * 7 + ph), luz: ROSA, luzAl: 0.5, pelo: 0.3 });
  }
  sinVista(g);
  const [ex, ey] = [(DX - cx) * Z + 540, (DY + 100 + 0.42 * 238 - cy) * Z + 960];
  destello(g, ex, ey, pulso(t, Tamiga + 0.35, 0.22), 280);
  const j = su(tr(t, Tbromas - 0.1, Tbromas + 0.2));
  if (j > 0.01) k.pastilla(g, 740, 700, "jajaja", "", "255,255,255", j, 64);
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,140,200", 0.12);
  marca(g);
}
