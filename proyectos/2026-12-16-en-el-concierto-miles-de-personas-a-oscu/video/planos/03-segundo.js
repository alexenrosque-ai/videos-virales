// «…y las luces del escenario la alumbran solo un segundo.»
// Su cara de cerca, a oscuras, con la multitud por delante abajo. Una sola cámara:
// - «luces»: un haz del escenario entra barriendo desde la izquierda.
// - «alumbran»: pasa por su cara y la ilumina (solo lo que toca el haz).
// - «un segundo»: «1 s» y el haz se va; ella vuelve a la oscuridad.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { velo, marca, haces, escenario, persona, GENTE } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, sale } = k;
const f2 = v.frase(2);
const T0 = f2.t("y"), Tluces = f2.t("luces"), Talumbran = f2.t("alumbran"), Tsolo = f2.t("solo"), Tsegundo = f2.t("segundo"), Tfin = v.frase(3).inicio;
export const desde = (vv) => vv.frase(2).t("y") - 0.05;
export const momentos = { luces: Tluces, alumbran: Talumbran, segundo: Tsegundo };

function cara(g, t) { g.save(); g.translate(540, 1000); g.scale(0.95, 0.95); g.translate(-540, -1000); chicaFrente(g, t, { cierra: k.pulso(t, 10.3, 0.1) }); g.restore(); }

export function dibuja(g, t) {
  escenario(g, t, 0.4, 300);
  // el haz: entra, se queda en su cara un segundo, y se va
  const x = t < Talumbran ? mez(-500, 540, entra(tr(t, Tluces - 0.3, Talumbran))) : t < Tsegundo + 0.2 ? 540 + 30 * Math.sin((t - Talumbran) * 3) : mez(540, 1700, sale(tr(t, Tsegundo + 0.2, Tfin - 0.1)));
  const W = 330;
  // ella a oscuras
  cara(g, t);
  g.fillStyle = "rgba(6,3,12,0.84)"; g.fillRect(0, 0, 1080, 1920);
  // lo que toca el haz, iluminado
  g.save(); g.beginPath(); g.moveTo(x - 120, -100); g.lineTo(x + 120, -100); g.lineTo(x + W, 2000); g.lineTo(x - W, 2000); g.closePath(); g.clip();
  escenario(g, t, 0.4, 300); cara(g, t);
  g.globalCompositeOperation = "lighter"; g.fillStyle = "rgba(170,110,230,0.22)"; g.fillRect(0, 0, 1080, 1920);
  g.restore();
  g.save(); g.globalCompositeOperation = "lighter";
  const hg = g.createLinearGradient(x - W, 0, x + W, 0); hg.addColorStop(0, "rgba(220,180,255,0)"); hg.addColorStop(0.5, "rgba(220,180,255,0.16)"); hg.addColorStop(1, "rgba(220,180,255,0)");
  g.fillStyle = hg; g.beginPath(); g.moveTo(x - 120, -100); g.lineTo(x + 120, -100); g.lineTo(x + W, 2000); g.lineTo(x - W, 2000); g.closePath(); g.fill(); g.restore();
  // la multitud delante, abajo, en contraluz
  for (const p of GENTE[6]) persona(g, -120 + p.x * 1320, 1800, 1.15, t, { ...p, brazo: false }, 0.4);
  const s1 = su(tr(t, Tsegundo - 0.1, Tsegundo + 0.2)) * (1 - su(tr(t, Tfin - 0.4, Tfin - 0.1)));
  if (s1 > 0.01) k.pastilla(g, 860, 760, "1 s", "", "220,180,255", s1, 96);
  velo(g, 0.45);
  marca(g);
}
