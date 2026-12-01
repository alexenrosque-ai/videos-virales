// «Pero lo mejor pasa en tus labios.»
// Ella de frente con el gloss puesto; la cámara entra a sus labios, que brillan («labios»).
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { destello } from "#piezas/gloss-luz.js";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { velo, marca, oscuridad } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f6 = v.frase(6);
const T0 = f6.inicio, Tmejor = f6.t("mejor"), Tlabios = f6.t("labios"), Tfin = v.frase(7).inicio;
export const desde = (vv) => vv.frase(6).inicio;
export const momentos = { labios: Tlabios };

export function dibuja(g, t) {
  const acerca = su(tr(t, Tmejor - 0.2, Tlabios + 0.3));
  const Z = mez(1.05, 2.6, acerca), cy = mez(1100, 1295, acerca);
  oscuridad(g, t, 0.6, 540, 1000);
  vista(g, Z, 540, cy);
  chicaFrente(g, t, { gloss: 1, cierra: pulso(t, T0 + 0.25, 0.07) });
  sinVista(g);
  g.save(); g.globalCompositeOperation = "lighter"; const by = (1295 - cy) * Z + 960; const lg = g.createRadialGradient(540, by, 10, 540, by, 260 * Z); lg.addColorStop(0, "rgba(255,200,225,0.25)"); lg.addColorStop(1, "rgba(255,200,225,0)"); g.fillStyle = lg; g.fillRect(0, 0, 1080, 1920); g.restore();
  destello(g, 520, (1318 - cy) * Z + 960, pulso(t, Tlabios + 0.3, 0.2), 320);
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,200,225", 0.15);
  marca(g);
}
