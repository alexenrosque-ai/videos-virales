// «Después, para ver si el arroz ya tenía pega.»
// La cocina: la olla de arroz; la mamá se asoma y alumbra adentro con el gloss. «pega»: en el fondo, la pega dorada.
import * as k from "#kit";
import { v } from "#voz";
import { gloss } from "#piezas/gloss-luz.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, mama, cocina, olla, haz } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f = v.frase(4);
const T0 = f.inicio, Tarroz = f.t("arroz"), Tpega = f.t("pega"), Tfin = v.frase(5).inicio;
export const desde = (vv) => vv.frase(4).inicio;
export const momentos = { arroz: Tarroz, pega: Tpega };

export function dibuja(g, t) {
  const Z = mez(1.0, 1.25, su(tr(t, Tarroz - 0.3, Tpega))), cx = mez(540, 500, su(tr(t, T0, Tpega))), cy = mez(1150, 1280, su(tr(t, Tarroz - 0.3, Tpega)));
  vista(g, Z, cx, cy);
  cocina(g);
  olla(g, 420, 1360, 1.0, su(tr(t, Tpega - 0.1, Tpega + 0.3)));
  const al = su(tr(t, T0, T0 + 0.4));
  haz(g, 555, 1240, 440, 1365, 300, al);
  mama(g, 830, 1000, 0.55, { t, luzAl: 0.25 });
  g.save(); g.translate(585, 1215); g.rotate(-2.2);
  gloss(g, 0, 0, 0.34, { nombre: "innata", cara: "marca", abierto: 0.5, luz: al, t, colorTapa: "cromo" });
  g.restore();
  sinVista(g);
  const a = su(tr(t, Tpega, Tpega + 0.2)) * (1 - su(tr(t, Tfin - 0.15, Tfin)));
  if (a > 0.01) k.pastilla(g, 540, 1700, "¿ya tiene pega?", "", "255,220,160", a, 64);
  velo(g, 0.45);
  marca(g);
}
