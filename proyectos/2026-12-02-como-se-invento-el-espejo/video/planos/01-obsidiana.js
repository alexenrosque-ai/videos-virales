// «¿Cómo se inventó el espejo? Los primeros espejos fueron piedras: obsidiana volcánica pulida, hace unos ocho mil años.»
// En una cueva, a la luz de una fogata. Una sola cámara:
// - Fotograma 0: una piedra negra y brillante, enorme, gira; en «espejo» en su superficie aparece, de golpe, una cara.
// - «piedras»: la cámara se aleja: es una piedra tallada, aún mate por los bordes.
// - «volcánica»: detrás, el resplandor rojo de un volcán. «pulida»: un brillo la recorre y queda lisa, con la cara dentro.
// - «ocho mil años»: el contador «hace ~8.000 años».
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { velo, marca, cueva, obsidiana } from "../mundo.js";

export const desde = 0;
const { suave: su, tramo: tr, mez, entra, pulso } = k;
const f1 = v.frase(1), f2 = v.frase(2);
const Tespejo = f1.t("espejo"), Tpiedras = f2.t("piedras"), Tvolcanica = f2.t("volcanica"), Tpulida = f2.t("pulida"), Tocho = f2.t("ocho"), Tanos = f2.t("anos"), Tfin = v.frase(3).inicio;
export const momentos = { cara: Tespejo, volcan: Tvolcanica, pulida: Tpulida, anos: Tocho };

const cara = (t) => (g) => { g.save(); g.translate(0, 0); g.scale(0.62, 0.62); g.translate(-540, -1050); chicaFrente(g, t, {}); g.restore(); };

export function dibuja(g, t) {
  cueva(g, t);
  // «volcánica»: el resplandor del volcán al fondo
  const volcan = su(tr(t, Tvolcanica - 0.2, Tvolcanica + 0.4)) * (1 - su(tr(t, Tpulida + 0.3, Tocho)));
  if (volcan > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; const rg = g.createRadialGradient(540, 700, 30, 540, 700, 900); rg.addColorStop(0, `rgba(255,70,20,${0.5 * volcan})`); rg.addColorStop(1, "rgba(255,40,10,0)"); g.fillStyle = rg; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  const gira = 1 - entra(tr(t, 0, Tespejo + 0.2)), ang = gira * 0.9 + Math.sin(t * 0.8) * 0.04;
  const lejos = su(tr(t, Tpiedras - 0.4, Tpiedras + 0.3));
  const s = mez(1.7, 1.05, lejos) * mez(1, 1.12, su(tr(t, Tpulida - 0.1, Tanos)));
  const pulida = mez(1, 0.25, lejos) + (1 - mez(1, 0.25, lejos)) * su(tr(t, Tpulida - 0.15, Tpulida + 0.6));
  const muestra = su(tr(t, Tespejo - 0.1, Tespejo + 0.25));
  obsidiana(g, 540, 1080, s, { pulida: Math.min(pulida, 0.3 + 0.7 * muestra) , t, ang, dentro: cara(t) });
  // «pulida»: un brillo la recorre
  const pasa = tr(t, Tpulida - 0.1, Tpulida + 0.6);
  if (pasa > 0 && pasa < 1) { g.save(); g.globalCompositeOperation = "lighter"; g.translate(mez(160, 920, pasa), 1080); g.rotate(0.3); const lg = g.createLinearGradient(-60, 0, 60, 0); lg.addColorStop(0, "rgba(255,255,255,0)"); lg.addColorStop(0.5, `rgba(255,250,230,${0.6 * Math.sin(pasa * Math.PI)})`); lg.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = lg; g.fillRect(-60, -500, 120, 1000); g.restore(); }
  const c = entra(tr(t, Tocho - 0.15, Tocho + 0.25));
  if (c > 0) k.pastilla(g, 540, 1560 - 160, "hace ~8.000", "años", "255,200,120", c, 80);
  velo(g, 0.45);
  marca(g);
}
