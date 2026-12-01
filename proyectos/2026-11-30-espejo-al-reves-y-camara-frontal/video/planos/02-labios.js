// «Una luz que te ilumina los labios, para que veas cada detalle aunque estés a oscuras.»
// Ella a oscuras (#piezas/chica-frente.js). Una sola cámara:
// - «luz»: entra la varita con su luz rosa desde la derecha y le alumbra los labios («labios»).
// - «detalle»: la cámara entra a los labios; se ven las líneas y el brillo.
// - «oscuras»: todo lo demás se queda a oscuras; solo sus labios, con la luz.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { tapa } from "#piezas/gloss-luz.js";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { velo, marca, oscuridad } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, pulso } = k;
const f3 = v.frase(3);
const T0 = f3.inicio, Tluz = f3.t("luz"), Tlabios = f3.t("labios"), Tdetalle = f3.t("detalle"), Toscuras = f3.t("oscuras"), Tfin = v.frase(4).inicio;
export const desde = (vv) => vv.frase(3).inicio;
export const momentos = { varita: Tluz, labios: Tlabios, detalle: Tdetalle, oscuras: Toscuras };
const BOCA = [540, 1295];

export function dibuja(g, t) {
  const llega = entra(tr(t, Tluz - 0.2, Tlabios));
  const acerca = su(tr(t, Tdetalle - 0.5, Tdetalle + 0.4));
  const Z = mez(1.0, 2.5, acerca), cx = 540, cy = mez(1080, BOCA[1], acerca);
  oscuridad(g, t, 0.15);
  vista(g, Z, cx, cy);
  chicaFrente(g, t, { cierra: pulso(t, T0 + 0.3, 0.07) });
  // la varita con su luz: entra desde la derecha y se queda junto a los labios
  const vx = mez(1300, 665, llega), vy = mez(1500, 1312, llega);
  tapa(g, vx, vy, 0.5, 0.9, 0.95 * llega, t, "todo", "cromo");
  sinVista(g);
  // la oscuridad alrededor; en «oscuras», más
  const P = (x, y) => [(x - cx) * Z + 540, (y - cy) * Z + 960];
  const [bx, by] = P(BOCA[0], BOCA[1]);
  const negro = mez(0.55, 0.82, su(tr(t, Toscuras - 0.3, Toscuras + 0.3)));
  const ng = g.createRadialGradient(bx, by, 110 * Z, bx, by, mez(700, 330, su(tr(t, Toscuras - 0.3, Toscuras + 0.3))) * Z);
  ng.addColorStop(0, "rgba(6,2,10,0)"); ng.addColorStop(1, `rgba(6,2,10,${negro})`);
  g.fillStyle = ng; g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = `rgba(6,2,10,${0.45 * (1 - llega)})`; g.fillRect(0, 0, 1080, 1920);
  // la luz rosa sobre los labios
  if (llega > 0) { g.save(); g.globalCompositeOperation = "lighter"; const lg = g.createRadialGradient(bx, by, 10, bx, by, 260 * Z); lg.addColorStop(0, `rgba(255,190,220,${0.28 * llega})`); lg.addColorStop(1, "rgba(255,150,200,0)"); g.fillStyle = lg; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,170,215", 0.18);
  marca(g);
}
