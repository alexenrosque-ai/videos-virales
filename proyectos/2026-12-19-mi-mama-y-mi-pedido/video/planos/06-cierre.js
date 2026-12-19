// «El lip gloss de Innata, con envío gratis a toda Colombia. Envíaselo a tu mamá, o etiquétala aquí.»
// La caja abierta con la luz rosa y el gloss saliendo; «gratis»: cae el sello ENVÍO GRATIS; «Colombia»: «a toda Colombia».
// «mamá»: corazón; «etiquétala»: la etiqueta «@mamá».
import * as k from "#kit";
import { v } from "#voz";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, caja } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f8 = v.frase(8), f9 = v.frase(9);
const T0 = f8.inicio, Tinnata = f8.t("innata"), Tgratis = f8.t("gratis"), Tcol = f8.t("colombia"), T9 = f9.inicio, Tmama = f9.t("mama"), Tetiq = f9.t("etiquetala");
export const desde = (vv) => vv.frase(8).inicio;
export const momentos = { gratis: Tgratis, colombia: Tcol, mama: Tmama, etiqueta: Tetiq };

function corazon(g, x, y, s, al) {
  g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha *= al; g.fillStyle = "#ff5c8a";
  g.beginPath(); g.moveTo(0, 30); g.bezierCurveTo(-60, -10, -40, -60, 0, -30); g.bezierCurveTo(40, -60, 60, -10, 0, 30); g.fill(); g.restore();
}

export function dibuja(g, t) {
  const bg = g.createRadialGradient(540, 1000, 50, 540, 1000, 1300); bg.addColorStop(0, "#5a2340"); bg.addColorStop(1, "#1a0a14");
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  vista(g, mez(1, 1.14, su(tr(t, Tinnata, v.duracion))), 540, 1050);
  const sube = entra(tr(t, T0, Tinnata + 0.2));
  gloss(g, 540, mez(1250, 860, sube), 0.6, { nombre: "innata", cara: "marca", abierto: 0, luz: 0.9, t, colorTapa: "cromo" });
  caja(g, 540, 1330, 1.25, { abre: 1, sello: su(tr(t, Tgratis - 0.15, Tgratis + 0.2)), t });
  sinVista(g);
  destello(g, 640, 640, pulso(t, Tinnata + 0.1, 0.3), 220);
  const p = (txt, a0, a1, c, tam, y = 1700) => { const a = su(tr(t, a0, a0 + 0.2)) * (1 - su(tr(t, a1 - 0.2, a1))); if (a > 0.01) k.pastilla(g, 540, y, txt, "", c, a, tam); };
  p("el lip gloss de Innata", Tinnata - 0.2, Tcol, "255,214,240", 60);
  p("a toda Colombia", Tcol - 0.1, T9 + 0.1, "255,226,180", 74);
  const h = entra(tr(t, Tmama - 0.1, Tmama + 0.3));
  if (h > 0) corazon(g, 830, mez(640, 560, h), mez(0.6, 1.3, h), 1);
  const tg = entra(tr(t, Tetiq - 0.1, Tetiq + 0.3));
  if (tg > 0) {
    g.save(); g.globalAlpha *= tg; g.translate(270, 580);
    g.fillStyle = "rgba(20,10,14,0.85)"; k.redondo(g, -130, -40, 260, 80, 40); g.fill();
    g.fillStyle = "#fff"; g.font = "bold 46px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("@mamá", 0, 2);
    g.restore();
  }
  p("envíaselo a tu mamá", Tmama - 0.1, 99, "255,214,240", 64);
  velo(g, 0.4);
  marca(g);
}
