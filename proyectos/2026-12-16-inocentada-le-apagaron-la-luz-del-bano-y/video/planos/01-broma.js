// «Día de los Inocentes: le apagaron la luz del baño para hacerle la broma… y ella ni se enteró.»
// El pasillo de la fiesta, de frente a la puerta del baño, con la luz de adentro saliendo por la rendija. Una cámara:
// - «Inocentes»: arriba, «28 de diciembre».
// - «apagaron»: una mano entra por la derecha y baja el interruptor: la rendija se queda a oscuras.
// - «broma»: «jajaja» junto a la mano, que se va.
// - «ni se enteró»: por la rendija de abajo empieza a salir una luz rosa; la cámara se acerca a la puerta.
import * as k from "#kit";
import { v } from "#voz";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, pasillo, puerta, interruptor, mano, PH } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, sale, pulso } = k;
const f1 = v.frase(1);
const Tinocentes = f1.t("inocentes"), Tapagaron = f1.t("apagaron"), Tbroma = f1.t("broma"), Tella = f1.t("ella"), Tentero = f1.t("entero"), Tfin = v.frase(2).inicio;
export const desde = 0;
export const momentos = { fecha: Tinocentes, apaga: Tapagaron + 0.25, jaja: Tbroma, rosa: Tella };
export const DX = 480, DY = 1120, IX = 860, IY = 1020;
export const ROSA = "255,140,200";

export function dibuja(g, t) {
  const llega = entra(tr(t, Tapagaron - 0.5, Tapagaron + 0.1)), baja = su(tr(t, Tapagaron + 0.15, Tapagaron + 0.35)), va = sale(tr(t, Tbroma + 0.3, Tella));
  const rosa = su(tr(t, Tella - 0.1, Tentero + 0.2));
  const acerca = su(tr(t, Tella - 0.3, Tfin)), Z = mez(1, 1.5, acerca), cy = mez(1050, 1450, acerca), cx = mez(560, DX, acerca);
  vista(g, Z, cx, cy);
  pasillo(g, t, mez(1, 0.75, baja));
  const dAl = 1 - baja;
  puerta(g, DX, DY, "255,240,200", dAl);
  if (rosa > 0.01) { puerta(g, DX, DY, ROSA, rosa * (0.9 + 0.1 * Math.sin(t * 5))); g.save(); g.globalCompositeOperation = "lighter"; const rg = g.createRadialGradient(DX, DY + PH / 2, 20, DX, DY + PH / 2, 500); rg.addColorStop(0, `rgba(${ROSA},${0.35 * rosa})`); rg.addColorStop(1, `rgba(${ROSA},0)`); g.fillStyle = rg; g.fillRect(DX - 600, DY, 1200, 1100); g.restore(); }
  interruptor(g, IX, IY, 1 - baja);
  if (llega > 0 && va < 1) mano(g, mez(1300, IX + 4, llega) + 500 * va, mez(1700, IY + 40 + 55 * baja + 160, llega) + 400 * va, 0.9, -0.15);
  // la oscuridad cuando apagan
  g.fillStyle = `rgba(6,2,10,${0.35 * baja})`; g.fillRect(-600, -600, 2280, 3120);
  sinVista(g);
  const P = (x, y) => [(x - cx) * Z + 540, (y - cy) * Z + 960];
  const fe = su(tr(t, Tinocentes - 0.1, Tinocentes + 0.25)) * (1 - su(tr(t, Tapagaron, Tapagaron + 0.3)));
  if (fe > 0.01) k.pastilla(g, 540, 760, "28 de diciembre", "", "255,214,140", fe, 72);
  const j = su(tr(t, Tbroma - 0.1, Tbroma + 0.2)) * (1 - su(tr(t, Tella, Tella + 0.3)));
  if (j > 0.01) { const [x, y] = P(IX - 40, IY - 200); k.pastilla(g, x, y - 20 * Math.abs(Math.sin(t * 8)), "jajaja", "", "255,255,255", j, 64); }
  const q = su(tr(t, Tentero - 0.1, Tentero + 0.2));
  if (q > 0.01) { const [x, y] = P(DX, DY + PH / 2 - 120); k.pastilla(g, x, y, "?", "", "255,170,215", q, 80); }
  velo(g, 0.45);
  marca(g);
}
