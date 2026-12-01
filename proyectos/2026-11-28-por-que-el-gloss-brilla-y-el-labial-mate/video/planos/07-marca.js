// «El lip gloss de Innata: el brillo con el que naciste.»
// El gloss de Innata, abierto y encendido, con su espejo, sobre el fondo dorado; el logo de Innata grande arriba.
// - «Innata»: el logo llega y se queda. «brillo»: destellos dorados. «naciste»: un destello en el gloss.
import * as k from "#kit";
import { v } from "#voz";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, fondoDorado, LOGO, REC } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f10 = v.frase(10);
const T0 = f10.inicio, Tinnata = f10.t("innata"), Tbrillo = f10.t("brillo"), Tnaciste = f10.t("naciste"), Tfin = v.frase(11).inicio;
export const desde = (vv) => vv.frase(10).inicio;
export const momentos = { logo: Tinnata, brillo: Tbrillo, naciste: Tnaciste };

export function dibuja(g, t) {
  fondoDorado(g, t, 0.3);
  // el gloss: entra girando un poco, abierto y con la luz encendida
  const llega = entra(tr(t, T0 - 0.05, T0 + 0.7));
  const x = 540, y = mez(1700, 1420, llega), esc = mez(1.05, 1.15, su(tr(t, T0, Tfin)));
  g.save(); g.translate(x, y); g.rotate(mez(0.25, -0.04, llega) + Math.sin(t * 1.4) * 0.02);
  gloss(g, 0, 0, esc, { nombre: "innata", cara: "espejo", abierto: 0.45, luz: 0.25, t, colorTapa: "cromo" });
  g.restore();
  // el logo de Innata, grande, arriba (debajo del subtítulo)
  const lg = entra(tr(t, Tinnata - 0.15, Tinnata + 0.35));
  if (lg > 0) {
    const w = 640 * mez(0.85, 1, lg), h = (w * REC.h) / REC.w;
    g.save(); g.globalAlpha *= lg;
    const sg = g.createRadialGradient(540, 560, 20, 540, 560, 420); sg.addColorStop(0, "rgba(45,16,12,0.6)"); sg.addColorStop(1, "rgba(45,16,12,0)");
    g.save(); g.translate(540, 560); g.scale(1, 0.45); g.translate(-540, -560); g.fillStyle = sg; g.fillRect(100, 100, 880, 920); g.restore();
    g.shadowColor = "rgba(60,20,10,0.6)"; g.shadowBlur = 24; g.shadowOffsetY = 6;
    g.drawImage(LOGO, REC.x, REC.y, REC.w, REC.h, 540 - w / 2, 560 - h / 2 + (1 - lg) * 30, w, h);
    g.restore();
  }
  // destellos dorados en «brillo» y uno en el gloss en «naciste»
  for (const [dx, dy, dt] of [[-330, 700, 0], [340, 860, 0.12], [-260, 1500, 0.24], [320, 1380, 0.3]]) destello(g, 540 + dx, dy, pulso(t, Tbrillo + 0.15 + dt, 0.2), 180);
  destello(g, x + 30, y - 40, pulso(t, Tnaciste + 0.2, 0.22), 320);
  velo(g, 0.4);
  golpeLuz(g, t, T0, "255,225,180", 0.15);
}
