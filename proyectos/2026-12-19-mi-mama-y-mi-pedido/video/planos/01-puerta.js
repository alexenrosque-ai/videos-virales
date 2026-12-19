// «Mija, llegó un paquete… y no pagué envío». Mi mamá, en la puerta, mirando la caja con desconfianza.
//  «Es que el envío es gratis, ma. Es mi gloss con luz».
// La puerta de la casa por la tarde: la mamá, en bata y rulos, con la caja en las manos. Una sola cámara:
// - «paquete»: la caja tiembla; «envío»: «¿no pagué envío?». «mirando»: se acerca la caja a la oreja y la sacude.
// - «gratis»: cae el sello ENVÍO GRATIS. «luz»: la caja se abre y le sale una luz rosa que le alumbra la cara.
import * as k from "#kit";
import { v } from "#voz";
import { vista, sinVista } from "#piezas/estudio.js";
import { destello } from "#piezas/gloss-luz.js";
import { velo, marca, mama, entrada, caja } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f1 = v.frase(1), f2 = v.frase(2), f3 = v.frase(3);
const Tpaquete = f1.t("paquete"), Tenvio = f1.t("envio"), T2 = f2.inicio, Tmirando = f2.t("mirando"), Tdesconf = f2.t("desconfianza"),
  T3 = f3.inicio, Tgratis = f3.t("gratis"), Tgloss = f3.t("gloss"), Tluz = f3.t("luz"), Tfin = v.frase(4).inicio;
export const desde = 0;
export const momentos = { paquete: Tpaquete, envio: Tenvio, sacude: Tmirando + 0.2, gratis: Tgratis + 0.1, abre: Tluz - 0.1 };

export function dibuja(g, t) {
  const acerca = su(tr(t, T2, Tdesconf)), vuelve = su(tr(t, T3 - 0.2, T3 + 0.4));
  const Z = mez(1.0, mez(1.3, 1.15, vuelve), acerca), cy = mez(1000, mez(900, 1000, vuelve), acerca);
  vista(g, Z, 560, cy);
  entrada(g, t);
  const abre = su(tr(t, Tluz - 0.15, Tluz + 0.35));
  mama(g, 680, 820, 0.7, { t, luzAl: 0.5 * abre, risa: 0.5 * su(tr(t, Tluz + 0.2, Tluz + 0.6)) });
  // la caja: en sus manos; en «mirando» la sube a la oreja y la sacude
  const oreja = su(tr(t, Tmirando - 0.2, Tmirando + 0.2)) * (1 - su(tr(t, T3 - 0.3, T3 + 0.1)));
  const tiembla = pulso(t, Tpaquete + 0.1, 0.4) * 10 * Math.sin(t * 60) + oreja * 14 * Math.sin(t * 40) * (1 - su(tr(t, Tdesconf, Tdesconf + 0.4)));
  caja(g, mez(470, 520, oreja) + tiembla, mez(1260, 900, oreja), mez(0.9, 0.7, oreja),
    { abre, sello: entra(tr(t, Tgratis - 0.05, Tgratis + 0.2)), ang: mez(0.05, -0.2, oreja), t });
  sinVista(g);
  destello(g, 520, 1050, pulso(t, Tluz + 0.1, 0.3), 320);
  const p = (txt, a0, a1, c = "255,214,240", tam = 62) => { const a = su(tr(t, a0, a0 + 0.2)) * (1 - su(tr(t, a1 - 0.2, a1))); if (a > 0.01) k.pastilla(g, 540, 1700, txt, "", c, a, tam); };
  p("¿y no pagué envío?", Tenvio, T2 + 0.3, "255,226,180", 60);
  p("desconfiada", Tdesconf, T3, "255,226,180", 64);
  p("es mi gloss con luz", Tgloss, Tfin + 0.1);
  velo(g, 0.45);
  marca(g);
}
