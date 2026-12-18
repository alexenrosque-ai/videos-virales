// «y con su espejo me retoco a oscuras.»
// Primer plano de ella, a oscuras, alumbrada solo por la luz rosa del gloss. Abajo a la izquierda, el tubo con su espejo.
// «retoco»: la varita encendida le recorre los labios; «oscuras»: un destello en sus labios.
import * as k from "#kit";
import { v } from "#voz";
import { tapa, gloss, destello } from "#piezas/gloss-luz.js";
import { chicaFrente } from "#piezas/chica-frente.js";
import { velo, marca } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f = v.frase(7);
const Tespejo = f.t("espejo"), Tretoco = f.t("retoco"), Toscuras = f.t("oscuras"), Tfin = v.frase(8).inicio;
export const desde = (vv) => vv.frase(7).t("espejo") - 0.15;
export const momentos = { espejo: Tespejo, retoco: Tretoco, brilla: Toscuras + 0.3 };

export function dibuja(g, t) {
  const T0 = Tespejo - 0.15, ap = su(tr(t, Tretoco, Toscuras + 0.4));
  g.fillStyle = "#07040b"; g.fillRect(0, 0, 1080, 1920);
  const z = mez(1.0, 1.06, su(tr(t, T0, Tfin)));
  g.save(); g.translate(540, 1250); g.scale(z, z); g.translate(-540, -1250);
  const puntaX = chicaFrente(g, t, { cierra: pulso(t, Tretoco - 0.2, 0.06), gloss: ap });
  g.fillStyle = "rgba(10,4,16,0.55)"; g.fillRect(-200, -200, 1480, 2320);
  g.save(); g.globalCompositeOperation = "lighter";
  const lx = ap > 0 ? puntaX : 520, hg = g.createRadialGradient(lx, 1320, 0, lx, 1320, 650); hg.addColorStop(0, "rgba(255,140,200,0.4)"); hg.addColorStop(1, "rgba(255,120,180,0)");
  g.fillStyle = hg; g.fillRect(-200, 400, 1480, 1700); g.restore();
  const ll = entra(tr(t, T0, Tretoco)), sale = su(tr(t, Toscuras + 0.4, Tfin));
  const bx = ap > 0 ? puntaX : mez(950, 440, ll), by = ap > 0 ? 1300 : mez(1750, 1300, ll);
  tapa(g, mez(bx, 1150, sale), mez(by, 1900, sale), 0.8, 2.35, 0.35, t);
  destello(g, 560, 1300, pulso(t, Toscuras + 0.3, 0.25), 260);
  g.restore();
  // el tubo con su espejo, en su otra mano
  const tu = entra(tr(t, T0, T0 + 0.35));
  g.save(); g.translate(mez(-200, 250, tu), 1520); g.rotate(0.15);
  gloss(g, 0, 0, 0.72, { nombre: "innata", cara: "espejo", conTapa: false, t });
  g.restore();
  const a = su(tr(t, Tespejo, Tespejo + 0.2)) * (1 - su(tr(t, Tretoco - 0.1, Tretoco + 0.1)));
  if (a > 0.01) k.pastilla(g, 540, 1720, "con su espejo", "", "255,214,240", a, 62);
  const b = su(tr(t, Tretoco + 0.1, Tretoco + 0.3)) * (1 - su(tr(t, Tfin - 0.2, Tfin)));
  if (b > 0.01) k.pastilla(g, 540, 1720, "a oscuras", "", "255,214,240", b, 62);
  velo(g, 0.4);
  marca(g);
}
