// «Por eso cabe en la tapa: la abres, y te ilumina el aplicador y los labios.»
// Ella de frente, a oscuras (#piezas/chica-frente.js). Una sola cámara:
// - «cabe en la tapa»: el gloss de Innata sube junto a su cara.
// - «abres»: la tapa sube con la varita; la luz rosa se enciende en la base de la tapa e ilumina la varita.
// - «labios»: la luz le baña los labios y la cámara se acerca a la boca.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { velo, marca, oscuridad } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, pulso } = k;
const f6 = v.frase(6);
const T0 = f6.inicio, Tcabe = f6.t("cabe"), Tabres = f6.t("abres"), Tilumina = f6.t("ilumina"), Taplicador = f6.t("aplicador"), Tlabios = f6.t("labios"), Tfin = v.frase(7).inicio;
export const desde = (vv) => vv.frase(6).inicio;
export const momentos = { sube: Tcabe, abre: Tabres, ilumina: Tilumina, labios: Tlabios };

export function dibuja(g, t) {
  const luz = su(tr(t, Tabres + 0.1, Tilumina + 0.1)), abre = su(tr(t, Tabres - 0.1, Tabres + 0.4));
  const acerca = su(tr(t, Taplicador, Tlabios + 0.4));
  const Z = mez(1.0, 1.4, acerca), cx = mez(540, 590, acerca), cy = mez(1060, 1220, acerca);
  oscuridad(g, t, 0.1, 540, 1000);
  vista(g, Z, cx, cy);
  chicaFrente(g, t, { cierra: pulso(t, T0 + 0.3, 0.08) });
  sinVista(g);
  g.fillStyle = `rgba(6,3,10,${mez(0.55, 0.15, luz)})`; g.fillRect(0, 0, 1080, 1920);
  const P = (x, y) => [(x - cx) * Z + 540, (y - cy) * Z + 960];
  const [bx, by] = P(540, 1295);
  if (luz > 0) { g.save(); g.globalCompositeOperation = "lighter"; const lg = g.createRadialGradient(bx, by, 10, bx, by, 560 * Z); lg.addColorStop(0, `rgba(255,190,220,${0.34 * luz})`); lg.addColorStop(0.4, `rgba(255,140,190,${0.16 * luz})`); lg.addColorStop(1, "rgba(255,120,180,0)"); g.fillStyle = lg; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  const sube = entra(tr(t, Tcabe - 0.3, Tcabe + 0.4));
  const gx = mez(1300, 850, sube) + (Z - 1) * 120, gy = mez(2300, 1250, sube);
  if (sube > 0) { g.save(); g.translate(gx, gy); g.rotate(-0.16 + Math.sin(t * 1.5) * 0.03); gloss(g, 0, 0, 0.95 * Z, { nombre: "innata", cara: "marca", abierto: 0.65 * abre, luz: 0.7 * luz, t, colorTapa: "cromo" }); g.restore(); }
  destello(g, bx, by, pulso(t, Tlabios + 0.2, 0.2), 320);
  k.fogonazo(g, gx - 40, gy - 400 * Z, t - (Tabres + 0.12), 900, "255,170,215");
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,170,215", 0.12);
  marca(g);
}
