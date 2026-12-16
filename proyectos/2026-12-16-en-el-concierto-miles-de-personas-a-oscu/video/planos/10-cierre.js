// «Envíaselo a tu amiga con la que vas a ese concierto.»
// De vuelta al concierto: ella y su amiga juntas entre la multitud, con un foco encima y los labios brillando. La
// cámara se aleja hasta el estadio entero, como al principio (enlaza con el primer fotograma).
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { destello } from "#piezas/gloss-luz.js";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { velo, marca, haces, escenario, multitud, filaY } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f10 = v.frase(10);
const T0 = f10.inicio, Tamiga = f10.t("amiga"), Tconcierto = f10.t("concierto");
export const desde = (vv) => vv.frase(10).inicio;
export const momentos = { amiga: Tamiga, concierto: Tconcierto };
const FILA = 4, Y = filaY(FILA);
const DOS = [[455, 0.2, {}], [625, 0.19, { labial: ["#c4405e", "#93263f"] }]];

export function dibuja(g, t) {
  const aleja = su(tr(t, T0, Tconcierto + 0.5));
  const Z = mez(3.6, 1, aleja), cy = mez(Y + 30, 1000, aleja), cx = mez(540, 540, aleja);
  vista(g, Z, cx, cy);
  escenario(g, t, 1);
  multitud(g, t, { hasta: FILA + 1, hueco: 0.5, fh: FILA, luz: 1 });
  g.save(); g.globalCompositeOperation = "lighter";
  const fg = g.createLinearGradient(0, -200, 0, Y + 200); fg.addColorStop(0, "rgba(230,200,255,0.05)"); fg.addColorStop(1, "rgba(230,200,255,0.22)");
  g.fillStyle = fg; g.beginPath(); g.moveTo(520, -200); g.lineTo(560, -200); g.lineTo(760, Y + 260); g.lineTo(320, Y + 260); g.closePath(); g.fill(); g.restore();
  for (const [x, sc, o] of DOS) { g.save(); g.translate(x, Y); g.scale(sc, sc); g.translate(-540, -1057); chicaFrente(g, t, { gloss: 1, cierra: pulso(t, Tamiga + (x > 540 ? 0.3 : 0.1), 0.08), ...o }); g.restore(); }
  multitud(g, t, { desde: FILA + 1, luz: 1 });
  sinVista(g);
  haces(g, t, 0.8);
  destello(g, (455 - cx) * Z + 540, (Y + 48 - cy) * Z + 960, pulso(t, Tamiga + 0.3, 0.2), 260);
  velo(g, 0.45);
  golpeLuz(g, t, T0, "230,170,255", 0.12);
  marca(g);
}
