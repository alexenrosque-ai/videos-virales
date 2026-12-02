// «Después vinieron los de metal pulido, de cobre y de bronce.»
// Sobre una tela oscura, a la luz de una lámpara de aceite. Una sola cámara:
// - «Después»: entra un espejo redondo de cobre, con la cara reflejada; «metal pulido»: un brillo lo recorre; «cobre»: su nombre;
//   «bronce»: entra a su lado uno de bronce, con mango. La cámara se aleja para ver los dos.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca, cueva, espejoMetal } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra } = k;
const f3 = v.frase(3);
const T0 = f3.inicio, Tmetal = f3.t("metal"), Tcobre = f3.t("cobre"), Tbronce = f3.t("bronce"), Tfin = v.frase(4).inicio;
export const desde = (vv) => vv.frase(3).inicio;
export const momentos = { metal: Tmetal, cobre: Tcobre, bronce: Tbronce };
const cara = (t) => (g) => { g.save(); g.scale(0.5, 0.5); g.translate(-540, -1050); chicaFrente(g, t, {}); g.restore(); };

export function dibuja(g, t) {
  cueva(g, t, 0.7);
  const lejos = su(tr(t, Tbronce - 0.4, Tbronce + 0.4)), Z = mez(1.45, 1.0, lejos), cxx = mez(330, 540, lejos);
  g.save(); g.translate(540, 1100); g.scale(Z, Z); g.translate(-cxx, -1100);
  const c = entra(tr(t, T0 - 0.05, T0 + 0.6)), b = entra(tr(t, Tbronce - 0.45, Tbronce + 0.2));
  if (c > 0) espejoMetal(g, mez(-400, 300, c), 1000, 1.15, { tono: "cobre", t, dentro: cara(t), ang: mez(-0.5, -0.12, c) });
  if (b > 0) espejoMetal(g, mez(1500, 800, b), 1060, 1.0, { tono: "bronce", t: t + 1.3, dentro: cara(t), ang: mez(0.5, 0.1, b) });
  g.restore();
  // «metal pulido»: un brillo que cruza
  const pasa = tr(t, Tmetal - 0.1, Tmetal + 0.6);
  if (pasa > 0 && pasa < 1) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,230,180,${0.12 * Math.sin(pasa * Math.PI)})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  if (c > 0) k.pastilla(g, mez(540, 280, lejos), 1360, "cobre", "", "255,160,100", su(tr(t, Tcobre, Tcobre + 0.3)), 64);
  if (b > 0) k.pastilla(g, 800, 1360, "bronce", "", "240,200,110", su(tr(t, Tbronce, Tbronce + 0.3)), 64);
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,200,140", 0.15);
  marca(g);
}
