// «El labial está hecho de ceras y aceites, con el color atrapado adentro.»
// La barra de labial; una lupa sale de su punta: «ceras» (bloques color crema), «aceites» (gotas doradas entre ellos),
// «color» (puntos rojos), «atrapado»: la red de cera se cierra alrededor del color.
import * as k from "#kit";
import { v } from "#voz";
import { velo, marca, comedor, labialBarra, ROJO } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, azar } = k;
const f = v.frase(3);
const T0 = f.inicio, Tceras = f.t("ceras"), Tace = f.t("aceites"), Tcolor = f.t("color"), Tatra = f.t("atrapado"), Tfin = v.frase(4).inicio;
export const desde = (vv) => vv.frase(3).inicio;
export const momentos = { labial: T0, ceras: Tceras, aceites: Tace, color: Tcolor, atrapado: Tatra };
export const LX = 540, LY = 1010, LR = 400; // la lupa
const r = azar(11);
export const CERAS = [], GOTAS = [], PIG = [];
for (let fy = -3; fy <= 3; fy++) for (let fx = -3; fx <= 3; fx++) {
  const x = LX + fx * 108 + (fy % 2 ? 54 : 0), y = LY + fy * 96;
  if (Math.hypot(x - LX, y - LY) < LR + 60) CERAS.push([x, y, r()]);
}
for (const [x, y] of CERAS) { GOTAS.push([x + 54, y + 48, r()]); PIG.push([x + 54 + (r() - 0.5) * 20, y + 48 + (r() - 0.5) * 20, r()]); }

export function dibuja(g, t) {
  comedor(g, t);
  const ent = su(tr(t, T0, T0 + 0.35));
  const lu = su(tr(t, Tceras - 0.45, Tceras - 0.05));
  // la barra de labial: grande al entrar; baja cuando sale la lupa
  const ls = mez(2.1, 1.6, lu), ly = mez(mez(2600, 1820, ent), 2080, lu);
  labialBarra(g, 540, ly, ls);
  const pX = 540, pY = ly - ls * 440;
  if (lu > 0) {
    const R = LR * lu;
    g.save(); g.fillStyle = "rgba(255,230,200,0.08)"; g.beginPath(); g.moveTo(pX - 30, pY); g.lineTo(LX - R * 0.7, LY + R * 0.7); g.lineTo(LX + R * 0.7, LY + R * 0.7); g.lineTo(pX + 30, pY); g.closePath(); g.fill(); g.restore();
    g.save(); g.beginPath(); g.arc(LX, LY, R, 0, 7); g.clip();
    g.fillStyle = "#2a0c12"; g.fillRect(LX - R, LY - R, 2 * R, 2 * R);
    // aceites: gotas doradas entre los bloques
    const ac = su(tr(t, Tace - 0.1, Tace + 0.3));
    for (const [x, y, q] of GOTAS) if (ac > 0) {
      const s = ac * (20 + q * 8), d = 4 * Math.sin(t * 3 + q * 9);
      const gg = g.createRadialGradient(x - s * 0.3, y - s * 0.3 + d, 1, x, y + d, s); gg.addColorStop(0, "#fff2b0"); gg.addColorStop(1, "#d8a020");
      g.fillStyle = gg; g.beginPath(); g.arc(x, y + d, s, 0, 7); g.fill();
    }
    // ceras: bloques crema redondeados
    const ce = su(tr(t, Tceras - 0.05, Tceras + 0.35));
    for (const [x, y, q] of CERAS) {
      const s = ce;
      if (s <= 0) continue;
      g.save(); g.translate(x, y + (1 - s) * 40); g.globalAlpha = s;
      g.fillStyle = "#f3e2c0"; k.redondo(g, -36, -31, 72, 62, 20); g.fill();
      g.fillStyle = "rgba(255,255,255,0.5)"; k.redondo(g, -26, -24, 32, 11, 6); g.fill();
      g.restore();
    }
    // el color: puntos rojos entre las ceras
    const co = su(tr(t, Tcolor - 0.1, Tcolor + 0.25));
    for (const [x, y, q] of PIG) if (co > 0) { g.fillStyle = ROJO[0]; g.beginPath(); g.arc(x, y, co * (12 + q * 5), 0, 7); g.fill(); }
    // atrapado: la red de cera se cierra (hilos crema alrededor de cada punto)
    const at = su(tr(t, Tatra - 0.05, Tatra + 0.35));
    if (at > 0) {
      g.strokeStyle = `rgba(243,226,192,${0.9 * at})`; g.lineWidth = 7;
      for (const [x, y] of PIG) { g.beginPath(); g.arc(x, y, mez(48, 24, at), 0, 7); g.stroke(); }
    }
    g.restore();
    g.strokeStyle = "#e3c27a"; g.lineWidth = 18; g.beginPath(); g.arc(LX, LY, R, 0, 7); g.stroke();
    g.strokeStyle = "rgba(255,255,255,0.35)"; g.lineWidth = 6; g.beginPath(); g.arc(LX, LY, R - 16, 3.6, 4.6); g.stroke();
  }
  const a1 = su(tr(t, Tceras, Tceras + 0.2)), a2 = su(tr(t, Tace, Tace + 0.2)), a3 = su(tr(t, Tcolor, Tcolor + 0.2));
  const sale = 1 - su(tr(t, Tfin - 0.3, Tfin - 0.05));
  if (a1 > 0.01) k.pastilla(g, 250, 1560, "ceras", "", "243,226,192", a1 * sale, 58);
  if (a2 > 0.01) k.pastilla(g, 540, 1560, "aceites", "", "255,214,90", a2 * sale, 58);
  if (a3 > 0.01) k.pastilla(g, 830, 1560, "color", "", "255,90,110", a3 * sale, 58);
  velo(g, 0.45);
}
