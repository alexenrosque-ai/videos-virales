// «Mija, ese pelo huele a fritanga y a rumba». Llegué de madrugada, y mi mamá me olió con cara de asco.
//  «Ma, para eso viene el perfume para el cabello».
// La puerta de la casa de madrugada: la hija llega por la izquierda; la mamá, en bata y rulos, en la puerta.
// - «huele»: la mamá se le acerca a olerle el pelo; salen rayitas verdes. «asco»: se echa para atrás.
// - «perfume»: la hija saca el perfume para el cabello, con un destello.
import * as k from "#kit";
import { v } from "#voz";
import { vista, sinVista } from "#piezas/estudio.js";
import { destello } from "#piezas/gloss-luz.js";
import { velo, marca, mama, hija, madrugada, perfume, olor } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f1 = v.frase(1), f2 = v.frase(2), f3 = v.frase(3);
const Thuele = f1.t("huele"), Tfritanga = f1.t("fritanga"), Trumba = f1.t("rumba"), T2 = f2.inicio, Tasco = f2.t("asco"), T3 = f3.inicio, Tperfume = f3.t("perfume"), Tfin = v.frase(4).inicio;
export const desde = 0;
export const momentos = { huele: Thuele, fritanga: Tfritanga, asco: Tasco, perfume: Tperfume };

export function dibuja(g, t) {
  const Z = mez(1.0, 1.12, su(tr(t, 0, Tfin)));
  vista(g, Z, 540, 1000);
  madrugada(g, t);
  const huele = su(tr(t, Thuele - 0.3, Thuele + 0.2)) * (1 - su(tr(t, Tasco - 0.2, Tasco + 0.1)));
  hija(g, mez(-300, 300, entra(tr(t, -0.2, 0.5))), 900, 0.62, { t, pelo: 0.6 });
  olor(g, t, 280, 650, su(tr(t, Thuele, Thuele + 0.3)) * (1 - su(tr(t, T3 - 0.3, T3))));
  mama(g, mez(800, 640, huele), 880, 0.62, { t, risa: 0.5 * su(tr(t, Tasco - 0.1, Tasco + 0.2)) * (1 - su(tr(t, T3, T3 + 0.4))) });
  // el perfume en la mano de la hija
  const sale = entra(tr(t, Tperfume - 0.3, Tperfume + 0.1));
  if (sale > 0.01) perfume(g, 420, mez(1700, 1240, sale), 0.7, 0.1);
  g.fillStyle = `rgba(150,200,90,${0.12 * su(tr(t, Tasco - 0.2, Tasco)) * (1 - su(tr(t, T3, T3 + 0.4)))})`; g.fillRect(-600, -600, 2280, 3120);
  sinVista(g);
  destello(g, 430, 1100, pulso(t, Tperfume + 0.15, 0.3), 300);
  const p = (txt, a0, a1, c = "255,214,240", tam = 62) => { const a = su(tr(t, a0, a0 + 0.2)) * (1 - su(tr(t, a1 - 0.2, a1))); if (a > 0.01) k.pastilla(g, 540, 1700, txt, "", c, a, tam); };
  p("fritanga y rumba", Tfritanga, T2 + 0.2, "190,230,150", 62);
  p("cara de asco", Tasco, T3, "190,230,150", 64);
  p("perfume para el cabello", Tperfume, Tfin + 0.1);
  velo(g, 0.45);
  marca(g);
}
