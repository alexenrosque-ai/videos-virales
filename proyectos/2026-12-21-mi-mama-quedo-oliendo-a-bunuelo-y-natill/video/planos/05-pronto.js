// «El perfume para el cabello, muy pronto en Innata.» «Envíaselo a tu mamá, o etiquétala aquí.» (como en «Mi mamá y el perfume para el pelo»)
// El frasco grande, de noche rosa, con su nube; «pronto»: cae la etiqueta MUY PRONTO; «mamá»: corazón; «etiquétala»: @mamá.
import * as k from "#kit";
import { v } from "#voz";
import { destello } from "#piezas/gloss-luz.js";
import { etiquetaColgada, balanceo } from "#piezas/etiqueta-colgada.js";
import { velo, marca, perfume } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f6 = v.frase(7), f7 = v.frase(8);
const T0 = f6.inicio, Tpronto = f6.t("pronto"), Tinnata = f6.t("innata"), T7 = f7.inicio, Tmama = f7.t("mama"), Tetiq = f7.t("etiquetala"), Taqui = f7.t("aqui");
export const desde = (vv) => vv.frase(7).inicio;
export const momentos = { perfume: T0 + 0.15, pronto: Tpronto, mama: Tmama, etiqueta: Tetiq };

function corazon(g, x, y, s, al) {
  g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha *= al; g.fillStyle = "#ff5c8a";
  g.beginPath(); g.moveTo(0, 30); g.bezierCurveTo(-60, -10, -40, -60, 0, -30); g.bezierCurveTo(40, -60, 60, -10, 0, 30); g.fill(); g.restore();
}

export function dibuja(g, t) {
  const bg = g.createRadialGradient(540, 1000, 50, 540, 1000, 1300); bg.addColorStop(0, "#6a2a50"); bg.addColorStop(1, "#1a0812");
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  const e = entra(tr(t, T0 - 0.05, T0 + 0.4));
  const ro = su(tr(t, T0 + 0.1, T0 + 0.6)) * (1 - su(tr(t, Tpronto, Tpronto + 0.6)));
  perfume(g, 360, mez(1500, 1200, e), 1.7 + 0.08 * su(tr(t, T0, v.duracion)), -0.05, ro);
  destello(g, 470, 880, pulso(t, T0 + 0.3, 0.3), 300);
  const et = entra(tr(t, Tpronto - 0.3, Tpronto + 0.05));
  if (et > 0) etiquetaColgada(g, 790, 820 - 900 * (1 - et), { escala: 0.8, giro: balanceo(t - Tpronto), fondo: "blanca", lineas: [
    { texto: "MUY PRONTO", y: 190, tam: 80 }, { texto: "en Innata", y: 270, tam: 56, peso: 700 }] });
  const h = entra(tr(t, Tmama - 0.1, Tmama + 0.3));
  if (h > 0) corazon(g, 860, mez(640, 560, h), mez(0.6, 1.3, h) * (1 + 0.3 * pulso(t, Taqui + 0.1, 0.2) + 0.08 * Math.sin(t * 7)), 1);
  destello(g, 470, 880, pulso(t, Taqui + 0.15, 0.3), 320);
  const tg = entra(tr(t, Tetiq - 0.1, Tetiq + 0.3));
  if (tg > 0) {
    g.save(); g.globalAlpha *= tg; g.translate(330, 600); { const b = 1.7 + 0.25 * pulso(t, Taqui + 0.1, 0.18); g.scale(b, b); }
    g.fillStyle = "rgba(20,10,14,0.85)"; k.redondo(g, -130, -40, 260, 80, 40); g.fill();
    g.fillStyle = "#fff"; g.font = "bold 46px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("@mamá", 0, 2);
    g.restore();
  }
  const p = (txt, a0, a1, c, tam) => { const a = su(tr(t, a0, a0 + 0.2)) * (1 - su(tr(t, a1 - 0.2, a1))); if (a > 0.01) k.pastilla(g, 540, 1700, txt, "", c, a, tam); };
  p("perfume para el cabello", T0, T7, "255,214,240", 60);
  p("envíaselo a tu mamá", Tmama - 0.1, 99, "255,226,180", 64);
  velo(g, 0.4);
  marca(g);
}
