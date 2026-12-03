// «Encima, la saliva se evapora en segundos y se lleva la poca agua que tenían.»
// Los labios de cerca, mojados de saliva y brillantes. Una sola cámara:
// - «evapora»: el brillo sube en vapor; un reloj cuenta los segundos («1, 2, 3 s»).
// - «lleva la poca agua»: gotitas de agua salen del labio con el vapor.
// - «tenían»: quedan más secos y agrietados que antes; la cámara se aleja un poco.
import * as k from "#kit";
import { v } from "#voz";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca, piel, labios } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, sale, azar } = k;
const f4 = v.frase(4);
const T0 = f4.inicio, Tevapora = f4.t("evapora"), Tsegundos = f4.t("segundos"), Tlleva = f4.t("lleva"), Tagua = f4.t("agua"), Ttenian = f4.t("tenian"), Tfin = v.frase(5).inicio;
export const desde = (vv) => vv.frase(4).inicio;
export const momentos = { evapora: Tevapora, lleva: Tlleva, tenian: Ttenian };
const az = azar(33);
const VAPOR = Array.from({ length: 30 }, () => ({ x: 140 + az() * 800, d: az(), r: 40 + az() * 70 }));
const GOTAS = Array.from({ length: 10 }, (_, i) => ({ x: 220 + i * 70 + az() * 30, d: i * 0.09 }));

export function dibuja(g, t) {
  const seca = su(tr(t, Tevapora, Ttenian + 0.3));
  const Z = mez(1.35, 1.1, su(tr(t, Tagua, Ttenian + 0.4)));
  g.save(); g.translate(540, 1120); g.scale(Z, Z); g.translate(-540, -1120);
  piel(g, t);
  labios(g, 540, 1120, 900, { seco: mez(0.2, 1, seca), gloss: mez(0.9, 0, seca), t });
  // el vapor que sube
  const ev = tr(t, Tevapora - 0.2, Ttenian + 0.3);
  if (ev > 0 && ev < 1) {
    g.save(); g.globalCompositeOperation = "lighter";
    for (const p of VAPOR) { const u = tr(ev, p.d * 0.6, p.d * 0.6 + 0.4); if (u <= 0 || u >= 1) continue; const y = mez(1120, 620, sale(u)), r = p.r * (0.6 + u), a = 0.24 * Math.sin(u * Math.PI);
      const vg = g.createRadialGradient(p.x, y, 0, p.x, y, r); vg.addColorStop(0, `rgba(255,255,255,${a})`); vg.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = vg; g.fillRect(p.x - r, y - r, 2 * r, 2 * r); }
    g.restore();
  }
  // las gotitas de agua que se van
  for (const p of GOTAS) {
    const u = tr(t, Tlleva + p.d - 0.1, Tlleva + p.d + 0.9); if (u <= 0 || u >= 1) continue;
    const x = p.x, y = mez(1110, 720, sale(u)), r = 16, al = Math.sin(u * Math.PI);
    g.save(); g.globalAlpha *= al; const gg = g.createRadialGradient(x - 4, y - 4, 1, x, y, r * 1.4); gg.addColorStop(0, "rgba(255,255,255,0.95)"); gg.addColorStop(0.45, "rgba(150,210,255,0.85)"); gg.addColorStop(1, "rgba(60,140,230,0.6)");
    g.fillStyle = gg; g.beginPath(); g.moveTo(x, y - r * 2.2); g.quadraticCurveTo(x + r * 1.15, y - r * 0.2, x, y + r); g.quadraticCurveTo(x - r * 1.15, y - r * 0.2, x, y - r * 2.2); g.fill(); g.restore();
  }
  g.restore();
  // el reloj: los segundos
  const reloj = entra(tr(t, Tevapora - 0.1, Tevapora + 0.2)) * (1 - su(tr(t, Ttenian - 0.1, Ttenian + 0.3)));
  if (reloj > 0.01) { const n = Math.min(3, 1 + Math.floor(Math.max(0, t - Tevapora) / 0.6)); k.pastilla(g, 540, 1460 - 90, `${n} s`, "y se evapora", "150,210,255", reloj, 90); }
  velo(g, 0.45);
  golpeLuz(g, t, T0, "200,230,255", 0.12);
  marca(g);
}
