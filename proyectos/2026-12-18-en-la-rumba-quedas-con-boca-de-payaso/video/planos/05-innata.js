// «Por eso el lip gloss de Innata trae una luz en la tapa y un espejo en el envase.»
// La rumba de neón, de fondo; el gloss de Innata, grande en el centro. Una sola cámara:
// - «Innata»: el gloss entra desde abajo. «luz… tapa»: la tapa sube y su luz se enciende: «luz en la tapa».
// - «espejo»: el gloss gira y enseña su espejo, con su boca dentro: «espejo en el envase».
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { velo, marca, pista, haces, GLOSS_ROJO } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f7 = v.frase(7);
const T0 = f7.inicio, Tinnata = f7.t("innata"), Tluz = f7.t("luz"), Ttapa = f7.t("tapa"), Tespejo = f7.t("espejo"), Tenvase = f7.t("envase"), Tfin = v.frase(8).inicio;
export const desde = (vv) => vv.frase(7).inicio;
export const momentos = { innata: Tinnata, luz: Tluz, tapa: Ttapa, espejo: Tespejo, envase: Tenvase };

export function dibuja(g, t) {
  pista(g, t, 0.8);
  haces(g, t, 0.3);
  g.fillStyle = "rgba(6,2,10,0.35)"; g.fillRect(0, 0, 1080, 1920);
  const sube = entra(tr(t, T0 - 0.05, Tinnata + 0.1)), abre = su(tr(t, Tinnata + 0.1, Tluz)), luz = su(tr(t, Tluz - 0.05, Tluz + 0.25));
  const giro = tr(t, Tespejo - 0.22, Tespejo + 0.12), ancho = Math.abs(Math.cos(giro * Math.PI)), cara = giro < 0.5 ? "marca" : "espejo";
  const esc = 1.2, gx = 540, gy = mez(2300, 1120, sube);
  g.save(); g.translate(gx, gy); g.rotate(Math.sin(t * 1.6) * 0.03); g.scale(Math.max(0.03, ancho), 1);
  gloss(g, 0, 0, esc, { nombre: "innata", cara, abierto: 0.45 * abre, luz: 0.9 * luz, t, colorTapa: "cromo" });
  g.restore();
  const mira = su(tr(t, Tespejo - 0.1, Tespejo + 0.3));
  if (mira > 0 && cara === "espejo") {
    const mx = gx - 50 * esc, my = gy - 152 * esc, mw = 100 * esc, mh = 328 * esc;
    g.save(); g.beginPath(); g.rect(mx, my, mw, mh); g.clip(); g.globalAlpha *= mira;
    g.translate(gx, my + mh * 0.5); g.scale(mw / 230, mw / 230); g.translate(-540, -1295); chicaFrente(g, t, { labial: GLOSS_ROJO }); g.restore();
    g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,200,225,${0.15 * mira})`; g.fillRect(mx, my, mw, mh); g.restore();
    destello(g, gx + 10, my + mh * 0.35, pulso(t, Tespejo + 0.3, 0.15), 200);
  }
  const golpe = pulso(t, Tluz + 0.05, 0.14);
  if (golpe > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,170,210,${0.2 * golpe})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  const a = su(tr(t, Tinnata, Tinnata + 0.2)) * (1 - su(tr(t, Tluz - 0.25, Tluz - 0.05)));
  if (a > 0.01) k.pastilla(g, 540, 1680, "el lip gloss de Innata", "", "255,214,240", a, 58);
  const b = su(tr(t, Tluz, Tluz + 0.2)) * (1 - su(tr(t, Tespejo - 0.25, Tespejo - 0.05)));
  if (b > 0.01) k.pastilla(g, 540, 1680, "luz en la tapa", "", "255,214,240", b, 64);
  const c = su(tr(t, Tespejo, Tespejo + 0.2)) * (1 - su(tr(t, Tfin - 0.25, Tfin - 0.03)));
  if (c > 0.01) k.pastilla(g, 540, 1680, "espejo en el envase", "", "255,214,240", c, 60);
  velo(g, 0.45);
  marca(g);
}
