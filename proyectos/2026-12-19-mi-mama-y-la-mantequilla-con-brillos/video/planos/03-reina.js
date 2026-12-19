// «Ah, pues me la echo en los brazos y quedo como una reina.»
// La mamá de perfil, con el brazo estirado delante; «brazos»: el brazo se llena de brillo; «reina»: cae una corona
// dorada sobre los rulos y un destello.
import * as k from "#kit";
import { v } from "#voz";
import { destello } from "#piezas/gloss-luz.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, mama, cocina } from "../mundo.js";
import { brazo, brillitos } from "./02-piel.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f = v.frase(6);
const T0 = f.inicio, Tbrazos = f.t("brazos"), Treina = f.t("reina"), Tfin = v.frase(7).inicio;
export const desde = (vv) => vv.frase(6).inicio;
export const momentos = { brazos: Tbrazos, reina: Treina };

function corona(g, x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const cg = g.createLinearGradient(0, -90, 0, 30); cg.addColorStop(0, "#ffe27a"); cg.addColorStop(1, "#c98a1e");
  g.fillStyle = cg; g.beginPath(); g.moveTo(-120, 30); g.lineTo(-130, -60); g.lineTo(-70, -10); g.lineTo(0, -95); g.lineTo(70, -10); g.lineTo(130, -60); g.lineTo(120, 30); g.closePath(); g.fill();
  g.strokeStyle = "#9a6410"; g.lineWidth = 5; g.stroke();
  [["#e8357a", -60], ["#5ec8f0", 0], ["#e8357a", 60]].forEach(([c, px]) => { g.fillStyle = c; g.beginPath(); g.arc(px, 8, 13, 0, 7); g.fill(); });
  g.restore();
}

export function dibuja(g, t) {
  vista(g, mez(1.05, 1.18, su(tr(t, T0, Tfin))), 560, 1000);
  cocina(g);
  const reina = su(tr(t, Treina - 0.1, Treina + 0.3));
  g.save(); g.globalCompositeOperation = "lighter";
  const rg = g.createRadialGradient(640, 900, 30, 640, 900, 800); rg.addColorStop(0, `rgba(255,210,120,${0.35 * reina})`); rg.addColorStop(1, "rgba(255,200,120,0)");
  g.fillStyle = rg; g.fillRect(-200, -200, 1480, 2320); g.restore();
  const sube = entra(tr(t, T0, T0 + 0.5));
  const br = su(tr(t, Tbrazos - 0.1, Tbrazos + 0.5));
  // el brazo sale del hombro, por delante de ella (hacia la izquierda), y sube
  g.save(); g.translate(650, 1250); g.scale(-0.85, 0.85); brazo(g, 0, 0, 1, mez(0.2, -0.45, sube) + 0.03 * Math.sin(t * 2), br, t, "#e592b4"); g.restore();
  mama(g, 700, 880, 0.72, { t, risa: 0.4 + 0.5 * reina });
  brillitos(g, t, 400, 1080, 240, 70, br, 3);
  const c = entra(tr(t, Treina - 0.3, Treina + 0.05));
  if (c > 0) corona(g, 760, mez(200, 655, c), 0.8);
  sinVista(g);
  destello(g, 640, 560, pulso(t, Treina + 0.05, 0.35), 320);
  destello(g, 420, 1100, pulso(t, Tbrazos + 0.2, 0.3), 220);
  const q = (txt, a0, a1, c = "255,214,240", tam = 62) => { const a = su(tr(t, a0, a0 + 0.2)) * (1 - su(tr(t, a1 - 0.2, a1))); if (a > 0.01) k.pastilla(g, 540, 1700, txt, "", c, a, tam); };
  q("«me la echo en los brazos»", Tbrazos - 0.2, Treina);
  q("«quedo como una reina»", Treina - 0.1, Tfin + 0.1, "255,226,180", 66);
  velo(g, 0.45);
  marca(g);
}
