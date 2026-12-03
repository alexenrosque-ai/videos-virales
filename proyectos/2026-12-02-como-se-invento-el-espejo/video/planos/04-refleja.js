// «Detrás del vidrio, esa capa de metal devuelve casi toda la luz: por eso te ves.»
// El espejo de canto, a la izquierda (el vidrio azulado y detrás la capa de plata); ella de perfil, a la derecha, lo mira.
// - «Detrás del vidrio»: se marca la capa de plata detrás. «devuelve casi toda la luz»: rayos de luz salen de su cara,
//   cruzan el vidrio, rebotan en la plata y vuelven a sus ojos (uno, más tenue, se pierde: «casi»).
// - «te ves»: el espejo gira de frente y dentro aparece ella, reflejada.
import * as k from "#kit";
import { v } from "#voz";
import { chica } from "#piezas/chica-perfil.js";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra } = k;
const f5 = v.frase(5);
const T0 = f5.inicio, Tdetras = f5.t("detras"), Tmetal = f5.t("metal"), Tdevuelve = f5.t("devuelve"), Tluz = f5.t("luz"), Tpor = f5.t("por"), Tves = f5.t("ves"), Tfin = v.frase(6).inicio;
export const desde = (vv) => vv.frase(5).inicio;
export const momentos = { plata: Tmetal, rayos: Tdevuelve, gira: Tpor };
const MX = 260; // dónde está el espejo

export function dibuja(g, t) {
  const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#14101c"); bg.addColorStop(1, "#2a1a2a"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  const gira = su(tr(t, Tpor - 0.15, Tves + 0.25));
  // la cámara se acerca al espejo mientras rebota la luz, y vuelve al girar
  const Z = mez(1, 1.3, su(tr(t, Tdetras, Tluz + 0.2))) * mez(1, 1 / 1.3, gira), cx = mez(540, 420, su(tr(t, Tdetras, Tluz + 0.2)) * (1 - gira));
  g.save(); g.translate(540, 1050); g.scale(Z, Z); g.translate(-cx, -1050);
  // ella, de perfil, mirando al espejo
  chica(g, 720, 1080, 0.95, { t, pelo: 0.5, luz: "255,240,220", luzAl: 0.25 + 0.3 * gira });
  // el espejo: de canto (vidrio + plata) a de frente (con su reflejo)
  const w = mez(70, 470, gira), x0 = MX - w / 2, y0 = 640, h = 900;
  g.save();
  if (gira < 0.98) {
    g.fillStyle = "rgba(160,215,230,0.45)"; g.fillRect(x0 + w * 0.25, y0, w * 0.75, h);
    const pl = su(tr(t, Tmetal - 0.2, Tmetal + 0.3));
    const sg = g.createLinearGradient(x0, 0, x0 + w * 0.25, 0); sg.addColorStop(0, "#9aa0ab"); sg.addColorStop(0.5, "#ffffff"); sg.addColorStop(1, "#b9bec8");
    g.fillStyle = sg; g.fillRect(x0, y0, w * 0.25, h);
    if (pl > 0.01 && gira < 0.3) { g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = pl * (1 - gira / 0.3); k.brillo(g, x0 + w * 0.12, y0 + h / 2, 120, "255,255,255", 0.6); g.restore(); }
  }
  if (gira > 0.02) {
    g.globalAlpha = gira; const mg = g.createLinearGradient(x0, y0, x0 + w, y0 + h); mg.addColorStop(0, "#cfd6de"); mg.addColorStop(0.5, "#f4f6f9"); mg.addColorStop(1, "#aab2bd"); g.fillStyle = mg; g.fillRect(x0, y0, w, h);
    g.save(); g.beginPath(); g.rect(x0 + 14, y0 + 14, w - 28, h - 28); g.clip(); g.translate(MX, 0); g.scale(-1, 1); g.globalAlpha = gira * 0.9; chica(g, -110, 1080, 0.9, { t, pelo: 0.5 }); g.restore();
    g.strokeStyle = "#c9a24b"; g.lineWidth = 14; g.strokeRect(x0, y0, w, h);
  }
  g.restore();
  // los rayos: de su cara al espejo y de vuelta a sus ojos
  const ray = su(tr(t, Tdevuelve - 0.2, Tdevuelve + 0.3)) * (1 - gira);
  if (ray > 0.01) {
    g.save(); g.globalCompositeOperation = "lighter"; g.lineCap = "round";
    const ojo = [575, 1005], cara = [[565, 1130], [552, 1185], [570, 1060], [556, 1235]];
    cara.forEach((c, i) => {
      const plata = [x0 + 10, mez(c[1], ojo[1], 0.5)], pierde = i === 3;
      g.setLineDash([26, 18]); g.lineDashOffset = -t * 160;
      g.strokeStyle = `rgba(255,230,140,${0.9 * ray})`; g.lineWidth = 7; g.beginPath(); g.moveTo(...c); g.lineTo(...plata); g.stroke();
      g.strokeStyle = `rgba(255,230,140,${(pierde ? 0.18 : 0.9) * ray})`; g.beginPath(); g.moveTo(...plata); g.lineTo(...(pierde ? [x0 + 140, plata[1] + 260] : ojo)); g.stroke();
    });
    g.setLineDash([]); g.restore();
  }
  g.restore();
  const casi = entra(tr(t, Tluz - 0.3, Tluz + 0.1)) * (1 - gira);
  if (casi > 0.01) k.pastilla(g, 560, 620, "casi toda", "la luz vuelve", "255,230,140", casi, 70);
  velo(g, 0.45);
  golpeLuz(g, t, T0, "200,220,255", 0.15);
  marca(g);
}
