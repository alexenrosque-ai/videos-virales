// «En el concierto: miles de personas a oscuras… y ella quiere retocarse sin perderse su canción.»
// Fotograma 0: el estadio a oscuras desde atrás de la multitud: miles de siluetas, celulares arriba, el escenario
// violeta al fondo y los haces que barren. Una sola cámara que se mete entre la gente hasta ella:
// - «miles»: la cámara arranca alto y ancho; «oscuras»: las luces bajan.
// - «ella»: un foco cae sobre ella, en medio de la multitud, y la cámara se acerca hasta su cara.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, haces, escenario, multitud, persona, GENTE, filaY, filaS } from "../mundo.js";

const { suave: su, tramo: tr, mez } = k;
const f1 = v.frase(1);
const Tmiles = f1.t("miles"), Toscuras = f1.t("oscuras"), Tella = f1.t("ella"), Tcancion = f1.t("cancion"), Tfin = v.frase(2).inicio;
export const desde = 0;
export const momentos = { miles: Tmiles, oscuras: Toscuras, ella: Tella };
export const FILA = 4, ELLA = [540, filaY(4)];

// ella entre la gente: su cara en (x, y), a escala sc (la pieza mide 600 px de ancho de cara)
export function ella(g, t, x, y, sc, luz = 0, o = {}) {
  g.save(); g.translate(x, y); g.scale(sc, sc); g.translate(-540, -1057);
  chicaFrente(g, t, o);
  g.fillStyle = `rgba(6,3,12,${0.82 * (1 - luz)})`; g.fillRect(-300, 300, 1680, 1800);
  if (luz > 0.01) { g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(150,90,200,${0.18 * luz})`; g.fillRect(-300, 300, 1680, 1800); }
  g.restore();
}

export function dibuja(g, t) {
  const acerca = su(tr(t, Tella - 0.4, Tfin));
  const Z = mez(1, 4.2, acerca * acerca), cy = mez(1000, ELLA[1] + 40, acerca);
  const baja = su(tr(t, Toscuras - 0.2, Toscuras + 0.4));
  vista(g, Z, 540, cy);
  escenario(g, t, mez(1, 0.6, baja));
  multitud(g, t, { hasta: FILA + 1, hueco: 0.5, fh: FILA, luz: mez(1, 0.6, baja) });
  const foco = su(tr(t, Tella - 0.2, Tella + 0.3));
  // el foco que cae sobre ella
  if (foco > 0.01) {
    g.save(); g.globalCompositeOperation = "lighter";
    const fg = g.createLinearGradient(0, -200, 0, ELLA[1] + 200); fg.addColorStop(0, `rgba(230,200,255,${0.05 * foco})`); fg.addColorStop(1, `rgba(230,200,255,${0.22 * foco})`);
    g.fillStyle = fg; g.beginPath(); g.moveTo(520, -200); g.lineTo(560, -200); g.lineTo(ELLA[0] + 190, ELLA[1] + 260); g.lineTo(ELLA[0] - 190, ELLA[1] + 260); g.closePath(); g.fill(); g.restore();
  }
  ella(g, t, ELLA[0], ELLA[1], 0.2, foco, { gloss: 0, cierra: k.pulso(t, 5.3, 0.1) });
  multitud(g, t, { desde: FILA + 1, luz: mez(1, 0.6, baja) });
  sinVista(g);
  haces(g, t, mez(0.8, 0.35, baja) * (1 - 0.6 * acerca));
  velo(g, 0.45);
  marca(g);
}
