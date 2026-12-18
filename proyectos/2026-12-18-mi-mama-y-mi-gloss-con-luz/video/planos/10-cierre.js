// «Envíaselo a tu mamá, o etiquétala aquí.»
// La sala: la mamá de perfil, feliz, con sus labios brillantes y el gloss en la mano. «mamá»: un corazón sobre ella;
// «etiquétala»: aparece la etiqueta «@mamá» junto a ella.
import * as k from "#kit";
import { v } from "#voz";
import { gloss } from "#piezas/gloss-luz.js";
import { velo, marca, mama, sala } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f = v.frase(10);
const T0 = f.inicio, Tmama = f.t("mama"), Tetiq = f.t("etiquetala"), Taqui = f.t("aqui");
export const desde = (vv) => vv.frase(10).inicio;
export const momentos = { mama: Tmama, etiqueta: Tetiq };

function corazon(g, x, y, s, al) {
  g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha *= al; g.fillStyle = "#ff5c8a";
  g.beginPath(); g.moveTo(0, 30); g.bezierCurveTo(-60, -10, -40, -60, 0, -30); g.bezierCurveTo(40, -60, 60, -10, 0, 30); g.fill(); g.restore();
}

export function dibuja(g, t) {
  sala(g, t, 0.9);
  const e = entra(tr(t, T0 - 0.05, T0 + 0.5));
  mama(g, 640, mez(1000, 920, e), 0.7, { t, gloss: 1, risa: 0.6 + 0.3 * pulso(t, Tmama + 0.3, 0.3) });
  g.save(); g.translate(560, 1320); g.rotate(-0.15 + Math.sin(t * 1.6) * 0.03);
  gloss(g, 0, 0, 0.4, { nombre: "innata", cara: "marca", abierto: 0, luz: 0, t, colorTapa: "cromo" });
  g.restore();
  const h = entra(tr(t, Tmama - 0.1, Tmama + 0.3));
  if (h > 0) corazon(g, 760, mez(560, 470, h), mez(0.6, 1.2, h), 1);
  const tg = entra(tr(t, Tetiq - 0.1, Tetiq + 0.3));
  if (tg > 0) {
    g.save(); g.globalAlpha *= tg; g.translate(330, 760);
    g.fillStyle = "rgba(20,10,14,0.85)"; k.redondo(g, -130, -40, 260, 80, 40); g.fill();
    g.fillStyle = "#fff"; g.font = "bold 46px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("@mamá", 0, 2);
    g.beginPath(); g.moveTo(60, 40); g.lineTo(100, 40); g.lineTo(120, 80); g.closePath(); g.fillStyle = "rgba(20,10,14,0.85)"; g.fill();
    g.restore();
  }
  const a = su(tr(t, Tmama, Tmama + 0.2));
  if (a > 0.01) k.pastilla(g, 540, 1700, "envíaselo a tu mamá", "", "255,214,240", a, 60);
  velo(g, 0.45);
  marca(g);
}
