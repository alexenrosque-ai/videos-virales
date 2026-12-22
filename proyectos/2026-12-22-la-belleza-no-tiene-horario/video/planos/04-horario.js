// «La belleza no tiene horario, mija».
// Primer plano: la cara de la mamá en lo oscuro, con los labios brillando por la luz del gloss. «horario»: sonríe de
// gusto (cierra el ojo) y un destello le cruza los labios.
import * as k from "#kit";
import { v } from "#voz";
import { BOCA_CHICA } from "#piezas/chica-perfil.js";
import { destello } from "#piezas/gloss-luz.js";
import { velo, marca, mama, oscuro } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f5 = v.frase(5);
const T0 = f5.inicio, Thor = f5.t("horario"), Tmija = f5.t("mija");
export const desde = (vv) => vv.frase(5).inicio;
export const momentos = { cara: T0, horario: Thor, mija: Tmija };

export function dibuja(g, t) {
  g.fillStyle = "#030205"; g.fillRect(0, 0, 1080, 1920);
  const ESC = mez(1.6, 1.75, su(tr(t, T0, T0 + 2.4))), MX = 880, MY = 760;
  const BX = MX + BOCA_CHICA[0] * 620 * ESC, BY = MY + BOCA_CHICA[1] * 620 * ESC;
  const risa = 0.55 * su(tr(t, Thor - 0.1, Thor + 0.25));
  mama(g, MX, MY, ESC, { t, pelo: 0.2, gloss: 1, risa, luz: "255,240,250", luzAl: 0.38 });
  oscuro(g, 0.9, BX + 40, BY + 90, 520, 1);
  // los labios brillan en lo oscuro
  g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, BX + 10, BY, 160, "255,170,220", 0.3 + 0.1 * Math.sin(t * 5)); g.restore();
  destello(g, BX + 20, BY - 5, pulso(t, Thor + 0.1, 0.45), 300);
  const al = su(tr(t, Thor - 0.1, Thor + 0.15));
  if (al > 0.01) k.pastilla(g, 540, 1700, "la belleza no tiene horario", "", "255,214,240", al, 58);
  velo(g, 0.45); marca(g, 0.25);
}
