// «Y si hace falta, lo retocas en la mesa: luz en la tapa y espejo en el envase.»
// En el comedor, sus labios con gloss. Una sola cámara:
// - «retocas»: el gloss entra a su lado. «luz»: la tapa se abre y se enciende; luz rosa en su boca.
// - «espejo»: el gloss pasa delante, gira, y en su espejo, su boca.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, comedor, ROJO } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f = v.frase(7);
const T0 = f.inicio, Tretocas = f.t("retocas"), Tmesa = f.t("mesa"), Tluz = f.t("luz"), Ttapa = f.t("tapa"), Tespejo = f.t("espejo"), Tenvase = f.t("envase"), Tfin = v.frase(8).inicio;
export const desde = (vv) => vv.frase(7).inicio;
export const momentos = { retocas: Tretocas, luz: Tluz, espejo: Tespejo };

export function dibuja(g, t) {
  const Z = mez(1.2, 1.4, su(tr(t, T0, Tfin))), cx = 540, cy = 1170;
  vista(g, Z, cx, cy);
  comedor(g, t);
  chicaFrente(g, t, { cierra: pulso(t, T0 + 0.4, 0.08), labial: ROJO, gloss: 1 });
  const luz = su(tr(t, Tluz - 0.15, Tluz + 0.2)), abre = su(tr(t, Tluz - 0.4, Tluz));
  const ent = su(tr(t, Tretocas - 0.3, Tretocas + 0.3)), delante = su(tr(t, Tespejo - 0.6, Tespejo - 0.25));
  const giro = tr(t, Tespejo - 0.35, Tespejo), ancho = Math.abs(Math.cos(giro * Math.PI)), carita = giro < 0.5 ? "marca" : "espejo";
  const gx = mez(mez(-200, 200, ent), 540, delante), gy = mez(1400, 1230, delante), esc = mez(0.75, 1.15, delante);
  g.save(); g.translate(gx, gy); g.rotate(mez(0.18, 0, delante) + Math.sin(t * 1.6) * 0.03); g.scale(Math.max(0.03, ancho), 1);
  gloss(g, 0, 0, esc, { nombre: "innata", cara: carita, abierto: 0.5 * abre * (1 - 0.4 * delante), luz: 0.8 * luz * (1 - 0.75 * delante), t, colorTapa: "cromo" });
  g.restore();
  const mira = su(tr(t, Tespejo, Tespejo + 0.3));
  if (mira > 0 && carita === "espejo") {
    const mx = gx - 50 * esc, my = gy - 152 * esc, mw = 100 * esc, mh = 328 * esc;
    g.save(); g.beginPath(); g.rect(mx, my, mw, mh); g.clip(); g.globalAlpha *= mira;
    g.translate(gx, my + mh * 0.5); g.scale(mw / 230, mw / 230); g.translate(-540, -1295); chicaFrente(g, t, { labial: ROJO, gloss: 1 }); g.restore();
    g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,200,225,${0.15 * mira})`; g.fillRect(mx, my, mw, mh); g.restore();
    destello(g, gx + 10, my + mh * 0.35, pulso(t, Tespejo + 0.35, 0.15), 200);
  }
  sinVista(g);
  const P = (x, y) => [(x - cx) * Z + 540, (y - cy) * Z + 960];
  const [lx, ly] = P(540, 1295);
  if (luz > 0) { g.save(); g.globalCompositeOperation = "lighter"; const lg = g.createRadialGradient(lx, ly, 10, lx, ly, 260 * Z); lg.addColorStop(0, `rgba(255,190,220,${0.22 * luz})`); lg.addColorStop(1, "rgba(255,150,200,0)"); g.fillStyle = lg; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  const a = su(tr(t, Tmesa, Tmesa + 0.2)) * (1 - su(tr(t, Tluz - 0.2, Tluz)));
  if (a > 0.01) k.pastilla(g, 540, 1660, "en la mesa", "", "255,220,160", a, 66);
  const b = su(tr(t, Ttapa, Ttapa + 0.2)) * (1 - su(tr(t, Tfin - 0.25, Tfin - 0.03)));
  if (b > 0.01) k.pastilla(g, 300, 1660, "luz en la tapa", "", "255,214,240", b, 54);
  const c = su(tr(t, Tenvase, Tenvase + 0.2)) * (1 - su(tr(t, Tfin - 0.25, Tfin - 0.03)));
  if (c > 0.01) k.pastilla(g, 790, 1660, "espejo", "", "255,214,240", c, 54);
  velo(g, 0.45);
  marca(g);
}
