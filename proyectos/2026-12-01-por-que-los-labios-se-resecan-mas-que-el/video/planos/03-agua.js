// «Y no tienen grasa propia: por eso pierden agua tres veces más rápido que tus mejillas.»
// La cara de cerca: la mejilla arriba, los labios abajo (un poco secos). Una sola cámara:
// - «grasa»: una película dorada de grasa brilla sobre la mejilla; los labios se quedan sin ella.
// - «agua»: gotitas de agua se escapan hacia arriba: de los labios salen tres por cada una de la mejilla.
// - «tres»: el contador «×3» junto a los labios. La cámara se acerca a los labios mientras tanto.
import * as k from "#kit";
import { v } from "#voz";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca, piel, labios } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, sale } = k;
const f3 = v.frase(3);
const T0 = f3.inicio, Tgrasa = f3.t("grasa"), Tagua = f3.t("agua"), Ttres = f3.t("tres"), Tmejillas = f3.t("mejillas"), Tfin = v.frase(4).inicio;
export const desde = (vv) => vv.frase(3).inicio;
// las gotas: del labio, una cada 0,22 s; de la mejilla, una cada 0,66 s
const GL = [], GM = [];
for (let t = Tagua - 0.2; t < Tfin - 0.8; t += 0.22) GL.push({ t, x: 300 + ((GL.length * 137) % 480) });
for (let t = Tagua - 0.2; t < Tfin - 0.8; t += 0.66) GM.push({ t, x: 700 + ((GM.length * 97) % 180) });
export const momentos = { grasa: Tgrasa, gotas: GL.map((g) => g.t), tres: Ttres };

function gota(g, x, y, r, al) {
  g.save(); g.globalAlpha *= al;
  const gg = g.createRadialGradient(x - r * 0.3, y - r * 0.3, 1, x, y, r * 1.4); gg.addColorStop(0, "rgba(255,255,255,0.95)"); gg.addColorStop(0.45, "rgba(150,210,255,0.85)"); gg.addColorStop(1, "rgba(60,140,230,0.6)");
  g.fillStyle = gg; g.beginPath(); g.moveTo(x, y - r * 2.2); g.quadraticCurveTo(x + r * 1.15, y - r * 0.2, x, y + r); g.quadraticCurveTo(x - r * 1.15, y - r * 0.2, x, y - r * 2.2); g.fill();
  g.restore();
}

export function dibuja(g, t) {
  const Z = mez(1.0, 1.15, su(tr(t, T0, Tfin)));
  g.save(); g.translate(540, 1100); g.scale(Z, Z); g.translate(-540, -1100);
  piel(g, t);
  labios(g, 540, 1240, 920, { seco: 0.55, t });
  // la mejilla: un rubor suave arriba a la derecha
  const rg = g.createRadialGradient(800, 760, 20, 800, 760, 260); rg.addColorStop(0, "rgba(240,130,130,0.35)"); rg.addColorStop(1, "rgba(240,130,130,0)"); g.fillStyle = rg; g.fillRect(500, 450, 600, 620);
  // «grasa»: la película dorada de la mejilla
  const gr = su(tr(t, Tgrasa - 0.1, Tgrasa + 0.4));
  if (gr > 0.01) {
    g.save(); g.globalCompositeOperation = "lighter";
    const og = g.createRadialGradient(800, 760, 30, 800, 760, 300); og.addColorStop(0, `rgba(255,220,130,${0.45 * gr})`); og.addColorStop(0.6, `rgba(255,200,110,${0.18 * gr})`); og.addColorStop(1, "rgba(255,200,110,0)");
    g.fillStyle = og; g.beginPath(); g.ellipse(800, 760, 300, 260, 0, 0, Math.PI * 1.98); g.fill();
    const d = Math.sin(t * 2) * 30; g.save(); g.translate(760 + d, 700); g.rotate(-0.4); g.scale(140, 34); const hg = g.createRadialGradient(0, 0, 0, 0, 0, 1); hg.addColorStop(0, `rgba(255,245,210,${0.4 * gr})`); hg.addColorStop(1, "rgba(255,245,210,0)"); g.fillStyle = hg; g.beginPath(); g.arc(0, 0, 1, 0, Math.PI * 1.98); g.fill(); g.restore();
    g.restore();
  }
  // las gotas que se escapan
  for (const p of GL) { const u = tr(t, p.t, p.t + 1.1); if (u > 0 && u < 1) gota(g, p.x + Math.sin(u * 6 + p.x) * 12, mez(1200, 900, sale(u)), 26, Math.sin(u * Math.PI)); }
  for (const p of GM) { const u = tr(t, p.t, p.t + 1.3); if (u > 0 && u < 1) gota(g, p.x, mez(760, 560, sale(u)), 22, Math.sin(u * Math.PI)); }
  g.restore();
  // «tres»: el contador
  const c = entra(tr(t, Ttres - 0.15, Ttres + 0.2));
  if (c > 0) { k.pastilla(g, 290, 960, "×3", "tus labios", "120,190,255", c, 110); }
  const m = entra(tr(t, Tmejillas - 0.1, Tmejillas + 0.25));
  if (m > 0) { k.pastilla(g, 800, 600, "×1", "tu mejilla", "255,210,130", m, 90); }
  velo(g, 0.45);
  golpeLuz(g, t, T0, "150,210,255", 0.15);
  marca(g);
}
