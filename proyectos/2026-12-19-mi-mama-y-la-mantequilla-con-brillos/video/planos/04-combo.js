// «Se llama Combo Glow y viene con el gloss con luz. Muy pronto en preventa.»
// Fondo de noche rosa: el frasco a la izquierda; «Combo» / «Glow»: el título letra a letra; «gloss»: entra el gloss
// a la derecha y en «luz» se enciende; «preventa»: la etiqueta «MUY PRONTO · PREVENTA» cae colgada.
import * as k from "#kit";
import { v } from "#voz";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { etiquetaColgada, balanceo } from "#piezas/etiqueta-colgada.js";
import { velo, marca, mantequilla } from "../mundo.js";
import { brillitos } from "./02-piel.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f = v.frase(7);
const T0 = f.inicio, Tcombo = f.t("combo"), Tglow = f.t("glow"), Tgloss = f.t("gloss"), Tluz = f.t("luz"), Tpre = f.t("preventa"), Tfin = v.frase(8).inicio;
export const desde = (vv) => vv.frase(7).inicio;
export const momentos = { combo: Tcombo, glow: Tglow, gloss: Tgloss, luz: Tluz, preventa: Tpre };

export function dibuja(g, t) {
  const bg = g.createRadialGradient(540, 1100, 50, 540, 1100, 1300); bg.addColorStop(0, "#6a2a50"); bg.addColorStop(1, "#1a0812");
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  const luz = su(tr(t, Tluz - 0.1, Tluz + 0.3));
  g.save(); g.globalCompositeOperation = "lighter";
  const rg = g.createRadialGradient(540, 1150, 30, 540, 1150, 700); rg.addColorStop(0, `rgba(255,140,200,${0.15 + 0.35 * luz})`); rg.addColorStop(1, "rgba(255,120,190,0)");
  g.fillStyle = rg; g.fillRect(0, 0, 1080, 1920); g.restore();
  // el título
  const c1 = entra(tr(t, Tcombo - 0.1, Tcombo + 0.25)), c2 = entra(tr(t, Tglow - 0.1, Tglow + 0.25));
  g.save(); g.textAlign = "center"; g.textBaseline = "middle";
  if (c1 > 0) { g.save(); g.globalAlpha = Math.min(1, c1 * 1.5); g.translate(540, 660); g.scale(mez(1.6, 1, c1), mez(1.6, 1, c1)); g.font = "900 150px Figtree"; g.fillStyle = "#fff"; g.fillText("COMBO", 0, 0); g.restore(); }
  if (c2 > 0) { g.save(); g.globalAlpha = Math.min(1, c2 * 1.5); g.translate(540, 800); g.scale(mez(1.6, 1, c2), mez(1.6, 1, c2)); g.font = "900 170px Figtree"; g.shadowColor = "rgba(255,150,210,0.9)"; g.shadowBlur = 40; g.fillStyle = "#ffb3d6"; g.fillText("GLOW", 0, 0); g.restore(); }
  g.restore();
  const m = entra(tr(t, T0 - 0.1, T0 + 0.4));
  mantequilla(g, mez(-200, 330, m), 1260, 1.0, { t, abierto: 1 });
  brillitos(g, t, 360, 1120, 200, 50, 0.6, 2);
  const gl = entra(tr(t, Tgloss - 0.3, Tgloss + 0.15));
  if (gl > 0) {
    g.save(); g.translate(mez(1300, 790, gl), 1180); g.rotate(0.12 + Math.sin(t * 1.5) * 0.03);
    gloss(g, 0, 0, 0.8, { nombre: "innata", cara: "marca", abierto: 0, luz: luz, t, colorTapa: "cromo" });
    g.restore();
  }
  destello(g, 800, 1000, pulso(t, Tluz + 0.05, 0.3), 280);
  destello(g, 640, 690, pulso(t, Tglow + 0.1, 0.3), 260);
  const e = entra(tr(t, Tpre - 0.3, Tpre + 0.05));
  if (e > 0) etiquetaColgada(g, 560, 1330 - 900 * (1 - e), { escala: 0.75, giro: balanceo(t - Tpre), fondo: "blanca", lineas: [
    { texto: "MUY PRONTO", y: 190, tam: 80 }, { texto: "en preventa", y: 270, tam: 52, peso: 700 }] });
  velo(g, 0.4);
  marca(g);
}
