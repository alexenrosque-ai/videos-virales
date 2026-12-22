// «El brillo con el que naciste.»
// El gloss de Innata abierto, con su luz encendida, flotando en el resplandor rosa de la pista; debajo, el logo de
// Innata grande. En «brillo», destello; en «naciste», nacen chispitas a su alrededor. (Sin marca de agua.)
import * as k from "#kit";
import { v } from "#voz";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, haces, pista, LOGO, REC } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, azar } = k;
const f6 = v.frase(6);
const T0 = f6.inicio, Tbrillo = f6.t("brillo"), Tnac = f6.t("naciste"), Tfin = v.frase(7).inicio;
export const desde = (vv) => vv.frase(6).inicio;
export const momentos = { logo: T0 + 0.1, brillo: Tbrillo, naciste: Tnac };
const azC = azar(909);
const CHISPAS = Array.from({ length: 50 }, () => ({ a: azC() * Math.PI * 2, r: 260 + azC() * 260, t0: azC() * 0.6, v: 30 + azC() * 50, s: 3 + azC() * 6, f: azC() * 6 }));

export function dibuja(g, t) {
  pista(g, t, 0.7);
  haces(g, t, 0.4);
  const fg = g.createRadialGradient(540, 900, 0, 540, 900, 1000);
  fg.addColorStop(0, "rgba(255,130,185,0.45)"); fg.addColorStop(0.5, "rgba(140,50,100,0.25)"); fg.addColorStop(1, "rgba(15,5,20,0)");
  g.fillStyle = fg; g.fillRect(0, 0, 1080, 1920);
  const llega = k.entra(tr(t, T0 - 0.05, T0 + 0.5));
  const y = mez(1100, 940, llega) + Math.sin((t - T0) * 1.5) * 8;
  gloss(g, 540, y, 0.95, { nombre: "innata", abierto: 0.55, luz: 0.5, t, ang: Math.sin((t - T0) * 1.2) * 0.05 });
  destello(g, 540, y + 20, pulso(t, Tbrillo + 0.1, 0.2), 260);
  // las chispitas en «naciste»
  g.save(); g.globalCompositeOperation = "lighter";
  for (const c of CHISPAS) {
    const u = Math.max(0, t - Tnac + 0.15 - c.t0); if (u <= 0) continue;
    const al = Math.min(1, u * 3) * (0.5 + 0.5 * Math.sin(t * 5 + c.f));
    k.brillo(g, 540 + Math.cos(c.a) * c.r, 900 + Math.sin(c.a) * c.r * 1.2 - u * c.v, c.s * 6, "amarilla", al);
  }
  g.restore();
  const aparece = su(tr(t, T0 + 0.1, T0 + 0.6));
  const w = 640, h = (w * REC.h) / REC.w;
  g.save(); g.globalAlpha = aparece; g.shadowColor = "rgba(255,190,210,0.6)"; g.shadowBlur = 30;
  g.drawImage(LOGO, REC.x, REC.y, REC.w, REC.h, 540 - w / 2, 1300 + (1 - aparece) * 30, w, h);
  g.restore();
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,150,200", 0.25);
}
