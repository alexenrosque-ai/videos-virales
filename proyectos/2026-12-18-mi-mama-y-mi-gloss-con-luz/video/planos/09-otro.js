// «Me tocó pedir otro lip gloss de Innata: el brillo con el que naciste.»
// El fondo dorado de la marca: un gloss de Innata en el centro; «otro»: llega un segundo gloss a su lado.
// «Innata»: el logo, grande arriba. «brillo»: destellos dorados. «naciste»: un destello en los gloss.
import * as k from "#kit";
import { v } from "#voz";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, fondoDorado, LOGO, REC } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f9 = v.frase(9);
const T0 = f9.inicio, Totro = f9.t("otro"), Tinnata = f9.t("innata"), Tbrillo = f9.t("brillo"), Tnaciste = f9.t("naciste"), Tfin = v.frase(10).inicio;
export const desde = (vv) => vv.frase(9).inicio;
export const momentos = { llega: T0 + 0.1, otro: Totro, logo: Tinnata, brillo: Tbrillo, naciste: Tnaciste };

export function dibuja(g, t) {
  fondoDorado(g, t, 0.3);
  const llega = entra(tr(t, T0 - 0.05, T0 + 0.6)), otro = entra(tr(t, Totro - 0.2, Totro + 0.4));
  const x1 = mez(540, 400, otro), y = mez(1700, 1380, llega);
  g.save(); g.translate(x1, y); g.rotate(mez(0.25, -0.06, llega) + Math.sin(t * 1.4) * 0.02);
  gloss(g, 0, 0, 0.95, { nombre: "innata", cara: "marca", abierto: 0.4, luz: 0.25, t, colorTapa: "cromo" });
  g.restore();
  if (otro > 0) {
    g.save(); g.translate(mez(1300, 690, otro), 1400); g.rotate(0.08 + Math.sin(t * 1.3 + 1) * 0.02);
    gloss(g, 0, 0, 0.95, { nombre: "innata", cara: "espejo", abierto: 0, luz: 0, t, colorTapa: "cromo" });
    g.restore();
  }
  const lg = entra(tr(t, Tinnata - 0.15, Tinnata + 0.35));
  if (lg > 0) {
    const w = 640 * mez(0.85, 1, lg), h = (w * REC.h) / REC.w;
    g.save(); g.globalAlpha *= lg; g.shadowColor = "rgba(60,20,10,0.6)"; g.shadowBlur = 24; g.shadowOffsetY = 6;
    g.drawImage(LOGO, REC.x, REC.y, REC.w, REC.h, 540 - w / 2, 560 - h / 2 + (1 - lg) * 30, w, h);
    g.restore();
  }
  const a = su(tr(t, Totro, Totro + 0.2)) * (1 - su(tr(t, Tbrillo - 0.3, Tbrillo - 0.05)));
  if (a > 0.01) k.pastilla(g, 540, 1780, "pedir otro", "", "255,240,220", a, 66);
  const c = su(tr(t, Tbrillo, Tbrillo + 0.2)) * (1 - su(tr(t, Tfin - 0.25, Tfin - 0.03)));
  if (c > 0.01) k.pastilla(g, 540, 1780, "el brillo con el que naciste", "", "255,240,220", c, 60);
  for (const [dx, dy, dt] of [[-330, 700, 0], [340, 860, 0.12], [-260, 1500, 0.24], [320, 1180, 0.3]]) destello(g, 540 + dx, dy, pulso(t, Tbrillo + 0.15 + dt, 0.2), 180);
  destello(g, 560, 1300, pulso(t, Tnaciste + 0.2, 0.22), 320);
  velo(g, 0.4);
  golpeLuz(g, t, T0, "255,225,180", 0.15);
}
