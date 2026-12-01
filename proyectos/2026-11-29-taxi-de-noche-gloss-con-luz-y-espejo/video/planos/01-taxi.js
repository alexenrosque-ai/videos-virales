// «¿Cómo te retocas el labial en un taxi, de noche, sin luz y sin espejo? Prendes la linterna del celular… y te
//  encandilas.»
// El asiento de atrás del taxi. Una sola cámara, desde el asiento de delante:
// - Fotograma 0: la cámara entra disparada entre los cabezales; ella atrás, las luces de la ciudad pasan por la
//   ventana y las farolas le cruzan la cara.
// - «sin luz»: las farolas se acaban y todo se oscurece. «sin espejo»: parpadea, sin nada con qué mirarse.
// - «linterna»: sube el celular al lado de su cara. «celular»: se enciende la linterna.
// - «encandilas»: la linterna le da de lleno: fogonazo blanco y ella cierra los ojos.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { interior, delante, farolas, celularAtras, noche, velo, marca } from "../mundo.js";

export const desde = 0;
const { suave: su, tramo: tr, mez, entra, pulso } = k;
const f1 = v.frase(1), f2 = v.frase(2);
const Ttaxi = f1.t("taxi"), Tluz = f1.t("luz"), Tespejo = f1.t("espejo"), Tlinterna = f2.t("linterna"), Tcelular = f2.t("celular"), Tenc = f2.t("encandilas"), Tfin = v.frase(3).inicio;
export const momentos = { entra: 0, taxi: Ttaxi, apaga: Tluz, linterna: Tlinterna, flash: Tcelular + 0.1, encandila: Tenc };

const ROJO = ["#c4405e", "#93263f"];

export function dibuja(g, t) {
  const llega = entra(tr(t, 0, 1.1));
  const Z = mez(0.62, 0.95, llega) * mez(1, 1.12, su(tr(t, 1.1, Tfin))), cx = 540, cy = mez(1150, 1080, llega);
  const apaga = su(tr(t, Tluz - 0.2, Tluz + 0.5));
  const flash = su(tr(t, Tcelular - 0.05, Tcelular + 0.2)), ciega = su(tr(t, Tenc - 0.15, Tenc + 0.1));
  vista(g, Z, cx, cy);
  interior(g, t, 1, mez(1, 0.5, apaga));
  chicaFrente(g, t, { labial: ROJO, cierra: Math.max(pulso(t, Tespejo + 0.2, 0.08), ciega * (1 - su(tr(t, Tenc + 0.6, Tfin - 0.1)) * 0.5)) });
  sinVista(g);
  // la noche dentro del taxi; las farolas le cruzan la cara hasta «sin luz»
  noche(g, mez(0.45, 0.68, apaga) * (1 - 0.7 * flash));
  farolas(g, t, 1 - apaga);
  // la luz de la linterna sobre su cara
  if (flash > 0) {
    g.save(); g.globalCompositeOperation = "lighter";
    const lg = g.createRadialGradient(560, 1000, 30, 560, 1000, mez(500, 900, ciega)); lg.addColorStop(0, `rgba(255,252,240,${0.35 * flash + 0.5 * ciega})`); lg.addColorStop(1, "rgba(255,252,240,0)");
    g.fillStyle = lg; g.fillRect(0, 0, 1080, 1920); g.restore();
  }
  // el celular sube por la derecha, con la linterna hacia ella
  const sube = entra(tr(t, Tlinterna - 0.3, Tlinterna + 0.4));
  if (sube > 0) celularAtras(g, 860, mez(2300, 1230, sube), 0.95, -0.25, flash * (0.6 + 0.4 * ciega));
  // «encandilas»: el fogonazo
  k.fogonazo(g, 760, 980, t - Tenc + 0.05, 1500, "255,250,230");
  const blanco = pulso(t, Tenc + 0.05, 0.22);
  if (blanco > 0.01) { g.fillStyle = `rgba(255,253,245,${0.85 * blanco})`; g.fillRect(0, 0, 1080, 1920); }
  // los cabezales de delante se abren al entrar
  delante(g, t, llega);
  velo(g, 0.45);
  marca(g);
}
