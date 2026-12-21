// «Mija, quedé oliendo a buñuelo y a natilla». · Nochebuena: mi mamá se olió el pelo, horrorizada.
// «Ma, para eso viene el perfume para el cabello».
// La sala de Navidad (arbolito, guirnalda, sofá). Fotograma 0: la mamá, en bata y rulos, se huele el pelo y del pelo
// salen las rayitas del olor. Una sola cámara que se aleja poco a poco:
// - «buñuelo»: sale volando un buñuelo del pelo; «natilla»: un cuadrito de natilla.
// - «Nochebuena»: «24 DIC · Nochebuena». «horrorizada»: se echa para atrás, la imagen se pone verdosa.
// - «Ma»: entra la hija por la izquierda; «perfume»: saca el perfume para el cabello, con un destello.
import * as k from "#kit";
import { v } from "#voz";
import { vista, sinVista } from "#piezas/estudio.js";
import { destello } from "#piezas/gloss-luz.js";
import { velo, marca, sala, mama, hija, perfume, olor, bunuelo, natilla } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f1 = v.frase(1), f2 = v.frase(2), f3 = v.frase(3);
const Tbunuelo = f1.t("buñuelo"), Tnatilla = f1.t("natilla"), T2 = f2.inicio, Thorror = f2.t("horrorizada"), T3 = f3.inicio, Tperfume = f3.t("perfume"), Tfin = v.frase(4).inicio;
export const desde = 0;
export const momentos = { huele: 0.05, bunuelo: Tbunuelo, natilla: Tnatilla, noche: T2, horror: Thorror, ma: T3, perfume: Tperfume };

export function dibuja(g, t) {
  const Z = mez(1.35, 1.0, su(tr(t, 0, Tperfume))), cx = mez(660, 540, su(tr(t, 0, Tperfume))), cy = mez(860, 1000, su(tr(t, 0, Tperfume)));
  vista(g, Z, cx, cy);
  sala(g, t, { luz: 0.9 });
  // la mamá: se huele el pelo (se inclina) y luego se echa para atrás
  const atras = su(tr(t, Thorror - 0.2, Thorror + 0.2)) * (1 - su(tr(t, T3 + 0.3, T3 + 0.8)));
  const inclina = 1 - atras;
  hija(g, mez(-320, 290, entra(tr(t, T3 - 0.2, T3 + 0.5))), 900, 0.62, { t, pelo: 0.6 });
  g.save(); g.translate(680, 880); g.rotate(mez(-0.12, 0.08, atras) * (t < T3 + 0.8 ? 1 : mez(1, 0, su(tr(t, T3 + 0.3, T3 + 0.8))))); g.translate(-680, -880);
  mama(g, mez(680, 720, atras), 880, 0.62, { t, risa: 0.55 * atras });
  g.restore();
  // el olor, del pelo hacia arriba
  const oAl = su(tr(t, 0, 0.3)) * (1 - su(tr(t, T3, T3 + 0.4)));
  olor(g, t, 760, 640, oAl);
  // el buñuelo y la natilla, que salen volando del pelo
  const b = entra(tr(t, Tbunuelo - 0.15, Tbunuelo + 0.45)), n = entra(tr(t, Tnatilla - 0.15, Tnatilla + 0.45));
  const sale = (u) => 1 - su(tr(t, T2 + 1.2, T2 + 1.7));
  if (b > 0.01) { g.save(); g.globalAlpha *= sale(); bunuelo(g, mez(760, 400, b), mez(640, 700 + Math.sin(t * 2) * 12, b), mez(12, 95, b)); g.restore(); }
  if (n > 0.01) { g.save(); g.globalAlpha *= sale(); natilla(g, mez(800, 380, n), mez(640, 950 + Math.sin(t * 2 + 1) * 12, n), mez(0.1, 1.5, n), Math.sin(t * 1.5) * 0.1); g.restore(); }
  // el perfume en la mano de la hija
  const sp = entra(tr(t, Tperfume - 0.3, Tperfume + 0.1));
  if (sp > 0.01) perfume(g, 420, mez(1700, 1240, sp), 0.7, 0.1);
  // lo verdoso del horror
  g.fillStyle = `rgba(150,200,90,${0.14 * su(tr(t, Thorror - 0.2, Thorror)) * (1 - su(tr(t, T3, T3 + 0.4)))})`; g.fillRect(-600, -600, 2280, 3120);
  sinVista(g);
  destello(g, 430 * 1 + 0, (1240 - 1000) * 1 + 960 - 140, pulso(t, Tperfume + 0.15, 0.3), 300);
  const p = (txt, a0, a1, c = "255,214,240", tam = 62, y = 1700) => { const a = su(tr(t, a0, a0 + 0.2)) * (1 - su(tr(t, a1 - 0.2, a1))); if (a > 0.01) k.pastilla(g, 540, y, txt, "", c, a, tam); };
  p("buñuelo y natilla", Tbunuelo, T2 + 0.3, "245,200,130", 64);
  p("24 DIC · Nochebuena", T2, Thorror, "255,255,255", 60, 760);
  p("¡horrorizada!", Thorror, T3 + 0.1, "190,230,150", 66);
  p("perfume para el cabello", Tperfume, Tfin + 0.1);
  velo(g, 0.45);
  marca(g);
}
