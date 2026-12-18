// «Y la grasa de la comida también es aceite: se mezcla con la del labial y lo disuelve.»
// La misma lupa del labial. Una sola cámara:
// - «grasa»: arriba, la empanada gotea grasa naranja, que cae a la lupa: «aceite + aceite».
// - «mezcla»: las gotas naranjas se juntan con las doradas y crecen.
// - «disuelve»: los bloques de cera se sueltan y flotan; el color rojo se escapa de la lupa.
import * as k from "#kit";
import { v } from "#voz";
import { velo, marca, comedor, labialBarra, empanada } from "../mundo.js";
import { LX, LY, LR, CERAS, GOTAS, PIG } from "./02-ceras.js";

const { suave: su, tramo: tr, mez, pulso, azar } = k;
const f = v.frase(4);
const T0 = f.inicio, Tgrasa = f.t("grasa"), Taceite = f.t("aceite"), Tmezcla = f.t("mezcla"), Tdisuelve = f.t("disuelve"), Tfin = v.frase(5).inicio;
export const desde = (vv) => vv.frase(4).inicio;
export const momentos = { grasa: Tgrasa, aceite: Taceite, mezcla: Tmezcla, disuelve: Tdisuelve };
const r = azar(23);
const CAEN = Array.from({ length: 9 }, (_, i) => [LX - 120 + r() * 360, r() * 0.9, 22 + r() * 14]);

export function dibuja(g, t) {
  comedor(g, t);
  labialBarra(g, 540, 2080, 1.6);
  // la empanada arriba, que gotea
  const em = su(tr(t, Tgrasa - 0.4, Tgrasa)) * (1 - su(tr(t, Tmezcla, Tmezcla + 0.4)));
  if (em > 0.01) { g.save(); g.globalAlpha = em; empanada(g, mez(1200, 880, em), 560, 0.55, { mordida: 1, mancha: 1, ang: -0.35 }); g.restore(); }
  const mez1 = su(tr(t, Tmezcla - 0.1, Tmezcla + 0.6)), dis = su(tr(t, Tdisuelve - 0.1, Tfin - 0.1));
  g.save(); g.beginPath(); g.arc(LX, LY, LR, 0, 7); g.clip();
  g.fillStyle = "#2a0c12"; g.fillRect(LX - LR, LY - LR, 2 * LR, 2 * LR);
  // aceites del labial: se vuelven naranjas y crecen al mezclarse
  for (const [x, y, q] of GOTAS) {
    const s = (20 + q * 8) * (1 + 0.8 * mez1), d = 4 * Math.sin(t * 3 + q * 9);
    const gg = g.createRadialGradient(x - s * 0.3, y - s * 0.3 + d, 1, x, y + d, s);
    gg.addColorStop(0, mez1 > 0.5 ? "#ffe0a0" : "#fff2b0"); gg.addColorStop(1, `rgb(${Math.round(mez(216, 230, mez1))},${Math.round(mez(160, 110, mez1))},${Math.round(mez(32, 30, mez1))})`);
    g.fillStyle = gg; g.beginPath(); g.arc(x, y + d, s, 0, 7); g.fill();
  }
  // ceras: con «disuelve» se sueltan y flotan
  for (const [x, y, q] of CERAS) {
    const dx = dis * (q - 0.5) * 220, dy = dis * (-80 - q * 160), rot = dis * (q - 0.5) * 2;
    g.save(); g.translate(x + dx, y + dy); g.rotate(rot); g.globalAlpha = 1 - 0.6 * dis;
    g.fillStyle = "#f3e2c0"; k.redondo(g, -36, -31, 72, 62, 20); g.fill();
    g.fillStyle = "rgba(255,255,255,0.5)"; k.redondo(g, -26, -24, 32, 11, 6); g.fill();
    g.restore();
  }
  // el color rojo: se escapa hacia abajo y afuera
  for (const [x, y, q] of PIG) {
    const ang = q * 6.28, rr = dis * (250 + q * 200);
    g.fillStyle = "#c8102e"; g.beginPath(); g.arc(x + Math.cos(ang) * rr, y + Math.sin(ang) * rr + dis * 150, 12 + q * 5, 0, 7); g.fill();
  }
  // la grasa que cae
  for (const [x, f0, s] of CAEN) {
    const u = tr(t, Tgrasa + f0 * 1.4, Tgrasa + f0 * 1.4 + 0.7);
    if (u <= 0) continue;
    const y = mez(LY - LR - 40, LY - 60 + f0 * 200, su(u));
    const gg = g.createRadialGradient(x - s * 0.3, y - s * 0.3, 1, x, y, s); gg.addColorStop(0, "#ffd890"); gg.addColorStop(1, "#e07020");
    g.fillStyle = gg; g.beginPath(); g.arc(x, y, s * (1 + 0.6 * mez1), 0, 7); g.fill();
  }
  g.restore();
  g.strokeStyle = "#e3c27a"; g.lineWidth = 18; g.beginPath(); g.arc(LX, LY, LR, 0, 7); g.stroke();
  g.strokeStyle = "rgba(255,255,255,0.35)"; g.lineWidth = 6; g.beginPath(); g.arc(LX, LY, LR - 16, 3.6, 4.6); g.stroke();
  // gotas que caen de la empanada hacia la lupa (fuera del círculo)
  if (em > 0.01) for (const [x, f0, s] of CAEN.slice(0, 4)) {
    const u = (t * 1.3 + f0) % 1;
    g.fillStyle = `rgba(230,120,30,${em * 0.9})`; g.beginPath(); g.arc(mez(820, 760, u), mez(600, 700, u), s * 0.5, 0, 7); g.fill();
  }
  const a = su(tr(t, Taceite, Taceite + 0.2)) * (1 - su(tr(t, Tdisuelve - 0.3, Tdisuelve - 0.05)));
  if (a > 0.01) k.pastilla(g, 540, 1560, "aceite + aceite", "", "255,190,100", a, 62);
  const b = su(tr(t, Tdisuelve, Tdisuelve + 0.2)) * (1 - su(tr(t, Tfin - 0.3, Tfin - 0.05)));
  if (b > 0.01) k.pastilla(g, 540, 1560, "se disuelve", "", "255,90,110", b, 66);
  velo(g, 0.45);
}
