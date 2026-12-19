// «Cinco minutos después, ya lo tenía puesto, mirándose en el espejo de la tapa.»
// «Cinco minutos después»: el letrero, sobre la sala. Luego la mamá, de perfil y grande, con los labios ya rosas y
// brillantes; «espejo»: se mira en el espejo del gloss encendido y se le ilumina la cara.
import * as k from "#kit";
import { v } from "#voz";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, mama, sala } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f = v.frase(4);
const T0 = f.inicio, Tdespues = f.t("despues"), Tpuesto = f.t("puesto"), Tmirandose = f.t("mirandose"), Tespejo = f.t("espejo"), Tfin = v.frase(5).inicio;
export const desde = (vv) => vv.frase(4).inicio;
export const momentos = { letrero: T0, puesto: Tpuesto, espejo: Tespejo };

export function dibuja(g, t) {
  const Z = mez(1.15, 1.3, su(tr(t, T0, Tfin)));
  vista(g, Z, 560, 960);
  sala(g, t, 0.8);
  const mira = su(tr(t, Tmirandose - 0.2, Tespejo + 0.1));
  mama(g, 680, 900, 0.75, { t, gloss: 1, luzAl: 0.6 * mira, risa: 0.3 * su(tr(t, Tespejo + 0.3, Tfin)) });
  const gx = mez(470, 330, mira), gy = mez(1150, 900, mira), ang = mez(-0.6, 0, mira);
  g.save(); g.translate(gx, gy); g.rotate(ang + Math.sin(t * 1.6) * 0.03);
  gloss(g, 0, 0, 0.42, { nombre: "innata", cara: mira > 0.5 ? "espejo" : "marca", abierto: 0.45, luz: 0.8 * mira, t, colorTapa: "cromo" });
  g.restore();
  sinVista(g);
  destello(g, 380, 1060, pulso(t, Tpuesto + 0.1, 0.25), 260);
  // el letrero «cinco minutos después»
  const le = entra(tr(t, T0 - 0.05, T0 + 0.25)) * (1 - su(tr(t, Tdespues + 0.4, Tdespues + 0.7)));
  if (le > 0.01) {
    g.fillStyle = `rgba(10,4,8,${0.55 * le})`; g.fillRect(0, 0, 1080, 1920);
    k.pastilla(g, 540, 1000, "5 minutos después…", "", "255,226,180", le, 84);
  }
  const p = (txt, a0, a1, c = "255,214,240", tam = 62) => { const a = su(tr(t, a0, a0 + 0.2)) * (1 - su(tr(t, a1 - 0.2, a1))); if (a > 0.01) k.pastilla(g, 540, 1700, txt, "", c, a, tam); };
  p("ya lo tenía puesto", Tpuesto, Tespejo);
  p("el espejo de la tapa", Tespejo, Tfin + 0.1);
  velo(g, 0.45);
  marca(g);
}
