// «Sus amigas esperaban un grito al otro lado de la puerta.»
// La puerta a oscuras a la izquierda, y a la derecha sus dos amigas, de perfil, con la oreja pegada a la puerta. Una cámara:
// - «amigas»: se asoman, aguantándose la risa.
// - «grito»: una nube con «¡AAAH!»… que se queda vacía, a rayas: no se oye nada.
// - «puerta»: la luz rosa sigue saliendo por la rendija.
import * as k from "#kit";
import { v } from "#voz";
import { chica } from "#piezas/chica-perfil.js";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { velo, marca, pasillo, puerta, interruptor, PH } from "../mundo.js";
import { ROSA } from "./01-broma.js";

const { suave: su, tramo: tr, mez, entra, pulso } = k;
const f2 = v.frase(2);
const T0 = f2.inicio, Tamigas = f2.t("amigas"), Tesperaban = f2.t("esperaban"), Tgrito = f2.t("grito"), Tpuerta = f2.t("puerta"), Tfin = v.frase(3).inicio;
export const desde = (vv) => vv.frase(2).inicio;
export const momentos = { amigas: Tamigas, grito: Tgrito };
const DX = 200, DY = 1120;

function cuerpo(g, x, y, s, color) {
  // el torso: del cuello a los hombros redondeados, y hacia abajo (de perfil, mirando a la izquierda)
  const cx = x + 40 * s, cy = y + 420 * s;
  const tg = g.createLinearGradient(cx - 260 * s, 0, cx + 260 * s, 0); tg.addColorStop(0, color); tg.addColorStop(1, "rgba(10,5,15,0.9)");
  g.fillStyle = tg; g.beginPath();
  g.moveTo(cx - 70 * s, cy);
  g.bezierCurveTo(cx - 120 * s, cy + 60 * s, cx - 230 * s, cy + 90 * s, cx - 250 * s, cy + 260 * s);
  g.lineTo(cx - 270 * s, cy + 1400 * s); g.lineTo(cx + 290 * s, cy + 1400 * s); g.lineTo(cx + 270 * s, cy + 260 * s);
  g.bezierCurveTo(cx + 250 * s, cy + 90 * s, cx + 150 * s, cy + 50 * s, cx + 90 * s, cy);
  g.closePath(); g.fill();
}

export function dibuja(g, t) {
  const Z = mez(1, 1.08, su(tr(t, T0, Tfin)));
  vista(g, Z, 540, 1000);
  pasillo(g, t, 0.75);
  puerta(g, DX, DY, ROSA, 0.6 + 0.15 * Math.sin(t * 5));
  interruptor(g, 520, 1020, 0);
  g.fillStyle = "rgba(6,2,10,0.3)"; g.fillRect(-600, -600, 2280, 3120);
  // las amigas, de perfil mirando a la puerta (a la izquierda), con la luz rosa de abajo
  const asoma = entra(tr(t, T0 - 0.1, Tamigas + 0.4));
  for (const [x, y, s, c, ph] of [[860, 1020, 0.62, "#2f6f8f", 0], [620, 900, 0.58, "#b0782a", 1.3]]) {
    const xx = x + mez(300, 0, asoma), yy = y + 8 * Math.sin(t * 7 + ph) * pulso(t, Tesperaban + 0.3, 1.2);
    cuerpo(g, xx, yy, s, c);
    chica(g, xx, yy, s, { t, risa: 0.25 + 0.2 * Math.sin(t * 6 + ph), luz: ROSA, luzAl: 0.25, pelo: 0.2 });
  }
  sinVista(g);
  // la nube del grito que nunca llega
  const n = su(tr(t, Tgrito - 0.15, Tgrito + 0.25));
  if (n > 0.01) {
    g.save(); g.globalAlpha = n; g.setLineDash([16, 12]); g.strokeStyle = "rgba(255,255,255,0.85)"; g.lineWidth = 6; g.fillStyle = "rgba(255,255,255,0.08)";
    g.beginPath(); g.ellipse(330, 720, 240, 115, 0, 0, Math.PI * 2); g.fill(); g.stroke(); g.setLineDash([]);
    g.font = "900 78px Figtree"; g.textAlign = "center"; g.fillStyle = `rgba(255,255,255,${0.35 + 0.15 * Math.sin(t * 9)})`; g.fillText("¡AAAH!", 330, 746);
    g.restore();
  }
  const s = su(tr(t, Tpuerta - 0.1, Tpuerta + 0.25));
  if (s > 0.01) k.pastilla(g, 330, 880, "…silencio", "", "255,214,240", s, 56);
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,140,200", 0.1);
  marca(g);
}
