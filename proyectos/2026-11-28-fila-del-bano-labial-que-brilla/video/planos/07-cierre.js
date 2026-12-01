// «Envíaselo a tu amiga de la fila del baño.»
// La fila del principio, otra vez (enlaza con el hook): la cámara, alta, se aleja despacio por encima de la fila;
// en «amiga», la luz rosa del gloss les llega desde la pista y les enciende el borde. Reposa al final.
import * as k from "#kit";
import { v } from "#voz";
import { velo, f , marca } from "../mundo.js";
import { fila } from "./01-hook.js";
import { golpeLuz } from "#piezas/estudio.js";

export const desde = "enviaselo";

const { suave: su, tramo: tr, mez, mezV } = k;
const f14 = f(14);
const T0 = f14.inicio, Tamiga = f14.t("amiga"), Tbano = f14.t("bano"), Tfin = v.duracion;
export const momentos = { amiga: Tamiga };

const A = { pos: [0.3, 1.5, 10], mira: [-1.4, 1.2, 17] };
const B = { pos: [0.6, 3.4, 4], mira: [-0.5, 0.7, 50] };

export function dibuja(g, t) {
  const u = su(tr(t, T0, Tbano + 0.4));
  const pose = { pos: mezV(A.pos, B.pos, u), mira: mezV(A.mira, B.mira, u) };
  const rosa = su(tr(t, Tamiga - 0.2, Tamiga + 0.5));
  fila(g, t, pose, rosa);
  // la luz rosa que llega desde la pista (desde la derecha)
  if (rosa > 0) {
    g.save(); g.globalCompositeOperation = "lighter";
    const gr = g.createRadialGradient(1200, 1200, 0, 1200, 1200, 1300);
    gr.addColorStop(0, `rgba(255,130,195,${0.5 * rosa})`); gr.addColorStop(1, "rgba(255,130,195,0)");
    g.fillStyle = gr; g.fillRect(0, 0, 1080, 1920); g.restore();
  }
  velo(g, 0.45);
  golpeLuz(g, t, T0, "170,80,255", 0.25);
  marca(g);
}
