// «Además hidrata, dura y da volumen: el brillo con el que naciste.»
// El gloss de Innata, abierto y encendido, con su espejo, sobre el fondo dorado; el logo de Innata grande arriba.
// - «hidrata», «dura», «volumen»: una pastilla por palabra. «brillo»: destellos dorados. «naciste»: un destello en el gloss.
import * as k from "#kit";
import { v } from "#voz";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, fondoDorado, LOGO, REC } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f9 = v.frase(9);
const T0 = f9.inicio, Thidrata = f9.t("hidrata"), Tdura = f9.t("dura"), Tvolumen = f9.t("volumen"), Tbrillo = f9.t("brillo"), Tnaciste = f9.t("naciste"), Tfin = v.frase(10).inicio;
export const desde = (vv) => vv.frase(9).inicio;
export const momentos = { llega: T0 + 0.1, hidrata: Thidrata, dura: Tdura, volumen: Tvolumen, brillo: Tbrillo, naciste: Tnaciste };

export function dibuja(g, t) {
  fondoDorado(g, t, 0.3);
  const llega = entra(tr(t, T0 - 0.05, T0 + 0.7));
  const x = 540, y = mez(1700, 1380, llega), esc = mez(1.0, 1.1, su(tr(t, T0, Tfin)));
  g.save(); g.translate(x, y); g.rotate(mez(0.25, -0.04, llega) + Math.sin(t * 1.4) * 0.02);
  gloss(g, 0, 0, esc, { nombre: "innata", cara: "espejo", abierto: 0.45, luz: 0.25, t, colorTapa: "cromo" });
  g.restore();
  const lg = entra(tr(t, T0 + 0.05, T0 + 0.5));
  if (lg > 0) {
    const w = 640 * mez(0.85, 1, lg), h = (w * REC.h) / REC.w;
    g.save(); g.globalAlpha *= lg; g.shadowColor = "rgba(60,20,10,0.6)"; g.shadowBlur = 24; g.shadowOffsetY = 6;
    g.drawImage(LOGO, REC.x, REC.y, REC.w, REC.h, 540 - w / 2, 560 - h / 2 + (1 - lg) * 30, w, h);
    g.restore();
  }
  const fin = 1 - su(tr(t, Tbrillo - 0.3, Tbrillo - 0.05));
  for (const [pal, T, py] of [["hidrata", Thidrata, 1060], ["dura", Tdura, 1200], ["volumen", Tvolumen, 1340]]) {
    const a = su(tr(t, T, T + 0.2)) * fin;
    if (a > 0.01) k.pastilla(g, 840, py, pal, "", "255,240,220", a, 66);
  }
  const c = su(tr(t, Tbrillo, Tbrillo + 0.2)) * (1 - su(tr(t, Tfin - 0.25, Tfin - 0.03)));
  if (c > 0.01) k.pastilla(g, 540, 1760, "el brillo con el que naciste", "", "255,240,220", c, 60);
  for (const [dx, dy, dt] of [[-330, 700, 0], [340, 860, 0.12], [-260, 1500, 0.24], [320, 1380, 0.3]]) destello(g, 540 + dx, dy, pulso(t, Tbrillo + 0.15 + dt, 0.2), 180);
  destello(g, x + 30, y - 40, pulso(t, Tnaciste + 0.2, 0.22), 320);
  velo(g, 0.4);
  golpeLuz(g, t, T0, "255,225,180", 0.15);
}
