// «¿Por qué en la fiesta no se ve el color de tu labial? Te lo pusiste rojo, perfecto… y en la pista se ve casi
//  negro. La culpa no es del labial: en la oscuridad tus ojos dejan de ver los colores, y el rojo es el primero en
//  desaparecer.»
// La pista, con una sola cámara, sobre ella de frente (#piezas/chica-frente.js) con los labios rojos:
// - Fotograma 0: rojo intenso bajo un foco, con haces de colores; la cámara se acerca a la boca; en «color», el foco
//   se apaga de golpe y todo pierde el color.
// - «rojo, perfecto»: el foco vuelve y el rojo brilla; en «pista» se apaga y los labios quedan casi negros.
// - «ojos»: la cámara sube a su ojo (todo en grises); en «rojo», baja otra vez a la boca con media luz: la piel
//   conserva algo de color, pero el rojo de los labios se apaga primero, hasta casi negro en «desaparecer».
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { velo, marca, NEON, haces } from "../mundo.js";

export const desde = 0;

const { suave: su, tramo: tr, mez, entra } = k;
const f1 = v.frase(1), f2 = v.frase(2), f3 = v.frase(3);
const Tcolor = f1.t("color"), Trojo = f2.t("rojo"), Tperfecto = f2.t("perfecto"), Tpista = f2.t("pista"), Tculpa = f3.t("culpa"), Tojos = f3.t("ojos"), Trojo2 = f3.t("rojo"), Tdesap = f3.t("desaparecer"), Tfin = v.frase(4).inicio;
export const momentos = { apaga1: Tcolor, enciende: Trojo, apaga2: Tpista, ojo: Tojos, rojo: Trojo2 };

const ROJO = ["#ff1f3d", "#b0081f"];
const BOCA = [540, 1295], OJO = [401, 1001];

// la luz del foco: encendida, se apaga en «color», vuelve en «rojo», se apaga en «pista»
function luz(t) {
  if (t < Tcolor) return 1;
  if (t < Trojo - 0.1) return mez(1, 0.12, su(tr(t, Tcolor, Tcolor + 0.18)));
  if (t < Tpista) return mez(0.12, 1, su(tr(t, Trojo - 0.1, Trojo + 0.12)));
  if (t < Trojo2 - 0.3) return mez(1, 0.08, su(tr(t, Tpista, Tpista + 0.35)));
  // media luz en «rojo»: la piel aún se ve, el rojo se apaga primero; luego se va todo
  return mez(mez(0.08, 0.55, su(tr(t, Trojo2 - 0.3, Trojo2))), 0.1, su(tr(t, Tdesap + 0.3, Tfin - 0.2)));
}
// cuánto se apaga el rojo de los labios por sí solo (más que el resto)
const rojoSeVa = (t) => su(tr(t, Trojo2 + 0.1, Tdesap + 0.4));

// la cámara: (zoom, centro x, centro y) sobre el dibujo de 1080 × 1920
function camara(t) {
  const a = entra(tr(t, 0, Tcolor + 0.2));
  let Z = mez(1.05, 1.7, a), cx = 540, cy = mez(1150, BOCA[1] - 60, a);
  const sube = su(tr(t, Tculpa + 0.6, Tojos)) * (1 - su(tr(t, Trojo2 - 0.5, Trojo2 + 0.1)));
  cx = mez(cx, OJO[0], sube); cy = mez(cy, OJO[1], sube); Z = mez(Z, 2.6, sube);
  return [Z, cx, cy];
}

export function dibuja(g, t) {
  const L = luz(t);
  // la pista: oscura, con haces de colores
  g.fillStyle = "#0a0410"; g.fillRect(0, 0, 1080, 1920);
  const [Z, cx, cy] = camara(t);
  g.save(); g.translate(540, 960); g.scale(Z, Z); g.translate(-cx, -cy);
  chicaFrente(g, t, { labial: ROJO, cierra: k.pulso(t, Tperfecto + 0.4, 0.06) });
  // sin luz, el rojo es el primero en oscurecerse: los labios se van casi a negro
  const LL = Math.min(L, 1 - 0.9 * rojoSeVa(t));
  if (LL < 1) { const og = g.createRadialGradient(BOCA[0], BOCA[1], 10, BOCA[0], BOCA[1], 115); og.addColorStop(0, `rgba(10,4,8,${0.8 * (1 - LL)})`); og.addColorStop(0.75, `rgba(10,4,8,${0.6 * (1 - LL)})`); og.addColorStop(1, "rgba(10,4,8,0)"); g.fillStyle = og; g.save(); g.translate(BOCA[0], BOCA[1]); g.scale(1, 0.45); g.translate(-BOCA[0], -BOCA[1]); g.fillRect(BOCA[0] - 120, BOCA[1] - 120, 240, 240); g.restore(); }
  // el foco blanco sobre ella, desde arriba
  g.save(); g.globalCompositeOperation = "lighter";
  const fg = g.createRadialGradient(540, 1050, 0, 540, 1050, 700);
  fg.addColorStop(0, `rgba(255,250,245,${0.1 * L})`); fg.addColorStop(1, "rgba(255,250,245,0)");
  g.fillStyle = fg; g.fillRect(-200, 300, 1500, 1700);
  g.restore();
  g.restore();
  haces(g, t, 0.35 + 0.35 * L);
  // sin luz: el color se va (todo a grises) y se oscurece; el rojo, más que nada
  const osc = 1 - L;
  if (osc > 0) {
    g.save(); g.globalAlpha = Math.min(1, osc * 1.1); g.globalCompositeOperation = "saturation";
    g.fillStyle = "rgb(128,128,128)"; g.fillRect(0, 0, 1080, 1920); g.restore();
    g.fillStyle = `rgba(4,3,8,${0.72 * osc})`; g.fillRect(0, 0, 1080, 1920);
  }
  velo(g, 0.4);
  marca(g);
}
