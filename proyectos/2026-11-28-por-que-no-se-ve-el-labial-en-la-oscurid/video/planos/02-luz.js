// «Así que a tu labial no le falta color: le falta brillo.»
// Sus labios de cerca, en grises y a oscuras (el color sigue ahí). En «color», un destello de gloss los recorre de una
// comisura a la otra: donde pasa, quedan mojados y brillando, y vuelve el rojo. En «brillo», brillan enteros.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { destello } from "#piezas/gloss-luz.js";
import { velo, marca } from "../mundo.js";
import { golpeLuz } from "#piezas/estudio.js";

export const desde = (vv) => vv.frase(4).inicio;

const { suave: su, tramo: tr, mez, pulso } = k;
const f4 = v.frase(4);
const T0 = f4.inicio, Tcolor = f4.t("color"), Tluz = f4.t("brillo"), Tfin = v.frase(5).inicio;
export const momentos = { luz: Tluz };
const ROJO = ["#ff1f3d", "#b0081f"], BOCA = [540, 1295];

function escena(g, t, Z, gl = 0) {
  g.fillStyle = "#0a0410"; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 1000); g.scale(Z, Z); g.translate(-BOCA[0], -BOCA[1]);
  chicaFrente(g, t, { labial: ROJO, gloss: gl });
  g.restore();
}

export function dibuja(g, t) {
  const Z = mez(2.6, 2.9, su(tr(t, T0, Tfin)));
  // a oscuras: todo en grises y oscuro
  escena(g, t, Z);
  g.save(); g.globalCompositeOperation = "saturation"; g.fillStyle = "rgb(128,128,128)"; g.fillRect(0, 0, 1080, 1920); g.restore();
  g.fillStyle = "rgba(4,3,8,0.7)"; g.fillRect(0, 0, 1080, 1920);
  // la luz: llega en «color» a la comisura izquierda y recorre los labios hasta la derecha en «luz»; donde toca, vuelve el rojo
  const llega = su(tr(t, Tcolor - 0.1, Tcolor + 0.4)), recorre = su(tr(t, Tcolor + 0.3, Tluz + 0.5));
  if (llega > 0) {
    const x = mez(540 - 330, 540 + 330, recorre), y = 1000 + Math.sin(recorre * Math.PI) * -20, r = 260 * llega;
    const ancho = mez(0, 1, su(tr(t, Tluz - 0.2, Tluz + 0.5)));    // en «luz», la luz se abre y el rojo vuelve entero
    g.save(); g.beginPath(); g.ellipse(x, y, r + 900 * ancho, r * 0.8 + 400 * ancho, 0, 0, Math.PI * 1.98); g.clip();
    escena(g, t, Z, recorre);
    g.restore();
    g.save(); g.globalCompositeOperation = "lighter";
    const lg = g.createRadialGradient(x, y, 0, x, y, r * 1.2); lg.addColorStop(0, `rgba(255,240,245,${0.35 * llega * (1 - ancho)})`); lg.addColorStop(1, "rgba(255,200,220,0)");
    g.fillStyle = lg; g.fillRect(x - 400, y - 400, 800, 800);
    k.brillo(g, x, y - r * 0.9, 90, "blanca", llega * (1 - ancho));
    g.restore();
    destello(g, x, y - 20, llega * (1 - ancho) * (0.7 + 0.3 * Math.sin(t * 9)), 200);
    destello(g, 470, 980, pulso(t, Tluz + 0.35, 0.14), 240);
    g.save();
    g.restore();
  }
  velo(g, 0.4);
  golpeLuz(g, t, T0, "255,90,110", 0.2);
  marca(g);
}
