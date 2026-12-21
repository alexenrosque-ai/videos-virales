// «Pero solo brillaban bajo los reflectores del estudio.»
// Corta al estudio, plano abierto: la actriz en el escenario y dos reflectores en sus trípodes que la apuntan.
// «brillaban»: destellos en sus labios. «reflectores»: los reflectores dan un golpe de luz, «solo con reflectores».
// «estudio»: clac, se apagan, todo queda a oscuras y sus labios ya no brillan.
import * as k from "#kit";
import { v } from "#voz";
import { destello } from "#piezas/gloss-luz.js";
import { velo, actriz, escenario, haz, reflector, peliculaVieja } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f3 = v.frase(3);
const T0 = f3.inicio, Tbri = f3.t("brillaban"), Tref = f3.t("reflectores"), Test = f3.t("estudio"), Tfin = v.frase(4).inicio;
export const desde = (vv) => vv.frase(3).inicio;
export const momentos = { brillaban: Tbri, reflectores: Tref, apagan: Test + 0.1 };

const LX = 540, LY = 1170, S = 0.5;
export function dibuja(g, t) {
  // apagado: parpadea y se va
  const apaga = t < Test + 0.1 ? 0 : t < Test + 0.16 ? 0.6 : t < Test + 0.22 ? 0.1 : t < Test + 0.27 ? 0.5 : 1;
  const on = (1 - apaga) * (1 + 0.25 * pulso(t, Tref + 0.1, 0.18));
  const Z = mez(1, 1.12, su(tr(t, T0, Tfin))), cy = mez(1100, 1120, su(tr(t, T0, Tfin)));
  g.save(); g.translate(540, 960); g.scale(Z, Z); g.translate(-540, -cy);
  escenario(g, t, 0.55 * on + 0.08);
  actriz(g, t, LX, LY, S, { gloss: 1, cierra: pulso(t, T0 + 0.7, 0.12) });
  // los dos haces y los reflectores
  haz(g, 160, 1240, LX - 30, 1000, 170, on);
  haz(g, 920, 1240, LX + 30, 1000, 170, on);
  reflector(g, 160, 1780, LX, 1000, on);
  reflector(g, 920, 1780, LX, 1000, on);
  // los labios brillan mientras hay luz
  if (on > 0.05) {
    destello(g, LX - 25, LY - 8, pulso(t, Tbri + 0.15, 0.22) * on, 240);
    destello(g, LX + 30, LY + 2, pulso(t, Tref + 0.15, 0.25) * on, 300);
    destello(g, LX - 5, LY - 6, pulso(t, Tref + 0.55, 0.22) * on, 200);
  }
  g.restore();
  // a oscuras
  if (apaga > 0) { g.fillStyle = `rgba(0,0,0,${0.62 * apaga})`; g.fillRect(0, 0, 1080, 1920); }
  peliculaVieja(g, t, 1);
  const p = su(tr(t, Tref - 0.05, Tref + 0.2)) * (1 - su(tr(t, Test + 0.1, Test + 0.3)));
  if (p > 0.01) k.pastilla(g, 540, 1660, "solo con reflectores", "", "255,214,140", p, 72);
  const p2 = su(tr(t, Test + 0.3, Test + 0.5)) * (1 - su(tr(t, Tfin - 0.2, Tfin - 0.02)));
  if (p2 > 0.01) k.pastilla(g, 540, 1660, "sin luz, sin brillo", "", "200,200,210", p2, 72);
  velo(g, 0.45);
}
