// «Con su espejo, quedas perfecta en dos segundos.»
// Primer plano de ella, alumbrada de rosa por el gloss. «espejo»: el tubo con su espejo, en su otra mano.
// «quedas»: la varita encendida le recorre los labios; «perfecta»: un destello; «segundos»: «2 segundos».
import * as k from "#kit";
import { v } from "#voz";
import { tapa, gloss, destello } from "#piezas/gloss-luz.js";
import { chicaFrente } from "#piezas/chica-frente.js";
import { velo, marca, banoReal } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f = v.frase(7);
const T0 = f.inicio, Tespejo = f.t("espejo"), Tquedas = f.t("quedas"), Tperfecta = f.t("perfecta"), Tsegundos = f.t("segundos"), Tfin = v.frase(8).inicio;
export const desde = (vv) => vv.frase(7).inicio;
export const momentos = { espejo: Tespejo, quedas: Tquedas, perfecta: Tperfecta + 0.1 };

export function dibuja(g, t) {
  const ap = su(tr(t, Tquedas, Tperfecta + 0.1));
  const z = mez(1.05, 1.12, su(tr(t, T0, Tfin)));
  g.save(); g.translate(540, 1250); g.scale(z, z); g.translate(-540, -1250);
  banoReal(g, t, 1);
  const puntaX = chicaFrente(g, t, { cierra: pulso(t, Tsegundos, 0.06), gloss: ap });
  g.fillStyle = "rgba(10,4,16,0.4)"; g.fillRect(-200, -200, 1480, 2320);
  g.save(); g.globalCompositeOperation = "lighter";
  const ll0 = entra(tr(t, T0, Tquedas)), lx = ap > 0 ? puntaX : mez(950, 440, ll0), hg = g.createRadialGradient(lx, 1320, 0, lx, 1320, 700); hg.addColorStop(0, "rgba(255,140,200,0.42)"); hg.addColorStop(1, "rgba(255,120,180,0)");
  g.fillStyle = hg; g.fillRect(-200, 400, 1480, 1700); g.restore();
  const ll = entra(tr(t, T0, Tquedas)), sale = su(tr(t, Tperfecta + 0.3, Tfin));
  const bx = ap > 0 ? puntaX : mez(950, 440, ll), by = ap > 0 ? 1300 : mez(1750, 1300, ll);
  tapa(g, mez(bx, 1150, sale), mez(by, 1900, sale), 0.8, 2.35, 0.35, t);
  destello(g, 560, 1300, pulso(t, Tperfecta + 0.1, 0.3), 280);
  g.restore();
  const tu = entra(tr(t, Tespejo - 0.3, Tespejo + 0.1));
  g.save(); g.translate(mez(-200, 250, tu), 1520); g.rotate(0.15);
  gloss(g, 0, 0, 0.72, { nombre: "innata", cara: "espejo", conTapa: false, t });
  g.restore();
  const p = (txt, a0, a1, c = "255,214,240", tam = 62) => { const a = su(tr(t, a0, a0 + 0.2)) * (1 - su(tr(t, a1 - 0.2, a1))); if (a > 0.01) k.pastilla(g, 540, 1720, txt, "", c, a, tam); };
  p("con su espejo", Tespejo, Tperfecta);
  p("perfecta en 2 segundos", Tperfecta + 0.1, Tfin + 0.1, "255,226,180", 60);
  velo(g, 0.4);
  marca(g);
}
