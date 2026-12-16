// «Envíaselo a tu amiga que tiene una cita este fin de semana.»
// La mesa del principio, a la luz de la vela: ella, lista y brillando, y él de espaldas en primer plano. La cámara se
// acerca despacio, como al principio (enlaza con el primer fotograma).
import * as k from "#kit";
import { v } from "#voz";
import { destello } from "#piezas/gloss-luz.js";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { velo, marca, restaurante, mesa, vela, luzVela, elEspalda } from "../mundo.js";
import { ella, VELA } from "./01-mesa.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f10 = v.frase(10);
const T0 = f10.inicio, Tamiga = f10.t("amiga"), Tcita = f10.t("cita");
export const desde = (vv) => vv.frase(10).inicio;
export const momentos = { amiga: Tamiga, cita: Tcita };

export function dibuja(g, t) {
  const Z = mez(0.95, 1.05, su(tr(t, T0, Tcita + 1))), cy = mez(1220, 1250, su(tr(t, T0, Tcita + 1)));
  vista(g, Z, 540, cy);
  restaurante(g, t);
  ella(g, t, 0.62, { gloss: 1, cierra: pulso(t, Tamiga + 0.2, 0.08) });
  mesa(g, 1560);
  vela(g, ...VELA, t, 2);
  luzVela(g, VELA[0], VELA[1] - 300, t, 1, 1000);
  elEspalda(g, 230, 1380, 1.35);
  sinVista(g);
  destello(g, (540 - 540) * Z + 540 - 10, (1300 - cy) * Z + 960, pulso(t, Tamiga + 0.35, 0.22), 300);
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,170,90", 0.12);
  marca(g);
}
