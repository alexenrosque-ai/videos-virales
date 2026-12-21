// «Flash… y en la foto, todos salimos pálidos y ojerosos.» · «Todos… menos mi mamá, con los labios brillando.»
// Corta en «Flash» al visor a pantalla completa: ¡flash! y la foto queda congelada (borde blanco, un poco ladeada).
// Una sola cámara:
// - «pálidos»: todos menos la mamá pierden el color; «ojerosos»: les salen las ojeras. Las pastillas lo dicen.
// - «Todos…»: la cámara pasa por las caras pálidas. «menos»: llega a la mamá. «brillando»: el punto de luz en sus labios.
import * as k from "#kit";
import { v } from "#voz";
import { destello } from "#piezas/gloss-luz.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, fotoFamilia, visor, LABIOS, FAMILIA } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f3 = v.frase(3), f4 = v.frase(4);
const Tflash = f3.inicio, Tpalidos = f3.t("pálidos"), Tojerosos = f3.t("ojerosos"), Ttodos = f4.inicio, Tmenos = f4.t("menos"), Tmama = f4.t("mamá"), Tbrillando = f4.t("brillando"), Tfin = v.frase(5).inicio;
export const desde = (vv) => vv.frase(3).inicio;
export const momentos = { flash: Tflash + 0.08, palidos: Tpalidos, ojerosos: Tojerosos, menos: Tmenos, brillando: Tbrillando };

export function dibuja(g, t) {
  const foto = t >= Tflash + 0.08;
  // la cámara: de la foto entera a las caras pálidas (papá → abuela) y luego a la mamá
  const pasa = su(tr(t, Ttodos - 0.1, Tmenos - 0.05)), llega = su(tr(t, Tmenos - 0.1, Tmama + 0.4));
  const [, px, py] = FAMILIA[1], [, ax, ay] = FAMILIA[0];
  let Z = mez(1, 1.5, pasa), cx = mez(540, mez(px + 60, ax, 0.5), pasa), cy = mez(1100, mez(py, ay, 0.5), pasa);
  Z = mez(Z, 2.1, llega); cx = mez(cx, LABIOS.x, llega); cy = mez(cy, LABIOS.y - 140, llega);
  // la foto, un poco ladeada con su borde blanco (después del flash)
  const ladea = foto ? entra(tr(t, Tflash + 0.08, Tflash + 0.6)) : 0;
  g.fillStyle = "#1a0b08"; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 960); g.rotate(-0.035 * ladea * (1 - llega)); g.scale(mez(1, 0.9, ladea * (1 - llega)), mez(1, 0.9, ladea * (1 - llega))); g.translate(-540, -960);
  if (ladea > 0.01) { g.save(); g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 40; g.fillStyle = "#f7f3ec"; g.fillRect(-36, -36, 1152, 1992); g.restore(); }
  g.save(); g.beginPath(); g.rect(0, 0, 1080, 1920); g.clip();
  vista(g, Z, cx, cy);
  fotoFamilia(g, t, foto ? su(tr(t, Tpalidos - 0.3, Tojerosos + 0.3)) : 0);
  g.restore();
  g.restore();
  sinVista(g);
  if (!foto) visor(g, t, 1, "24 DIC · 12:00");
  const P = (x, y) => [(x - cx) * Z + 540, (y - cy) * Z + 960];
  // las pastillas
  const a = su(tr(t, Tpalidos - 0.1, Tpalidos + 0.25)) * (1 - su(tr(t, Ttodos + 0.2, Ttodos + 0.5)));
  if (a > 0.01) k.pastilla(g, 540, 1560, t < Tojerosos ? "pálidos" : "pálidos y ojerosos", "", "225,225,230", a, 70);
  const [bx, by] = P(LABIOS.x, LABIOS.y);
  destello(g, bx + 14 * Z, by, pulso(t, Tmama + 0.1, 0.3), 380);
  destello(g, bx - 20 * Z, by - 4, pulso(t, Tbrillando + 0.1, 0.35), 520);
  const b = su(tr(t, Tbrillando - 0.1, Tbrillando + 0.25)) * (1 - su(tr(t, Tfin - 0.3, Tfin - 0.05)));
  if (b > 0.01) k.pastilla(g, 540, 1640, "brillando", "", "255,170,215", b, 74);
  // ¡flash!
  k.fogonazo(g, 540, 900, t - Tflash, 2200, "255,255,255");
  const golpe = pulso(t, Tflash + 0.06, 0.18);
  if (golpe > 0.01) { g.save(); g.fillStyle = `rgba(255,255,255,${0.95 * golpe})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  velo(g, 0.45);
  marca(g);
}
