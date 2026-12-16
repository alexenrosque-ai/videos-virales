// «Y la linterna del celular la encandila a ella y a todos los de atrás.»
// Su cara de cerca, a oscuras. Una sola cámara:
// - «linterna»: el celular sube por abajo a la derecha y se enciende su linterna: luz blanca y dura.
// - «encandila»: fogonazo; ella cierra los ojos, la cara quemada de blanco.
// - «todos los de atrás»: la cámara se aleja: detrás de ella, la gente se tapa los ojos, iluminada de blanco.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca, escenario, persona, GENTE } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra } = k;
const f3 = v.frase(3);
const T0 = f3.inicio, Tlinterna = f3.t("linterna"), Tencandila = f3.t("encandila"), Ttodos = f3.t("todos"), Tatras = f3.t("atras"), Tfin = v.frase(4).inicio;
export const desde = (vv) => vv.frase(3).inicio;
export const momentos = { linterna: Tlinterna, encandila: Tencandila, atras: Ttodos };

export function dibuja(g, t) {
  const aleja = su(tr(t, Ttodos - 0.4, Tatras + 0.3)), Z = mez(1, 0.5, aleja);
  const on = su(tr(t, Tlinterna - 0.05, Tlinterna + 0.15)), cega = su(tr(t, Tencandila - 0.1, Tencandila + 0.2));
  escenario(g, t, 0.35, 200);
  g.save(); g.translate(540, 1050); g.scale(Z, Z); g.translate(-540, -1050);
  // los de atrás: dos filas, con la mano arriba tapándose los ojos, blancas por la linterna
  for (const [f, y, s] of [[2, 560, 1.1], [3, 700, 1.3]]) for (const [i, p] of GENTE[f].entries()) {
    const x = -700 + p.x * 2480;
    persona(g, x, y, s, t, { ...p, brazo: true, cel: false }, 0, "#0a070e");
    if (on > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = 0.35 * on * aleja; persona(g, x, y, s, t, { ...p, brazo: true, cel: false }, 0, "#8a8a90"); g.restore(); }
  }
  // ella
  chicaFrente(g, t, { cierra: Math.max(cega, k.pulso(t, 13.0, 0.1)) });
  g.fillStyle = `rgba(6,3,12,${0.8 * (1 - on)})`; g.fillRect(-1200, -400, 3480, 3000);
  if (on > 0.01) { g.save(); g.globalCompositeOperation = "screen"; const wg = g.createRadialGradient(760, 1250, 60, 760, 1250, 1100); wg.addColorStop(0, `rgba(255,255,250,${0.55 * on})`); wg.addColorStop(1, "rgba(255,255,250,0)"); g.fillStyle = wg; g.fillRect(-1200, -400, 3480, 3000); g.restore(); }
  // el celular con la linterna
  const sube = entra(tr(t, T0, Tlinterna + 0.1));
  const px = 860, py = mez(2300, 1500, sube);
  g.save(); g.translate(px, py); g.rotate(-0.25); g.fillStyle = "#1b1c22"; k.redondo(g, -110, -220, 220, 440, 34); g.fill();
  g.fillStyle = "#2c2e36"; k.redondo(g, -80, -190, 110, 110, 26); g.fill();
  g.fillStyle = `rgba(255,255,245,${0.4 + 0.6 * on})`; g.beginPath(); g.arc(-40, -60, 16, 0, Math.PI * 1.98); g.fill();
  g.restore();
  g.restore();
  // la gente de delante, abajo, tapa el corte del cuerpo al alejarse
  if (aleja > 0.01) { g.save(); g.globalAlpha = aleja; for (const p of GENTE[5]) persona(g, -160 + p.x * 1400, 1640 + 200 * (1 - aleja), 1.6, t, { ...p, brazo: false }, 0); g.restore(); }
  k.brillo(g, 540 + (px - 540 - 20) * Z, 1050 + (py - 1050 - 60) * Z, 900, "255,255,250", on);
  k.fogonazo(g, 760, 1100, t - Tencandila, 1600, "255,255,250");
  const a = su(tr(t, Tatras - 0.1, Tatras + 0.2));
  if (a > 0.01) { k.pastilla(g, 230, 760, "¡ey!", "", "255,255,255", a, 80); k.pastilla(g, 860, 700, "¡la luz!", "", "255,255,255", a, 70); }
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,255,255", 0.1);
  marca(g);
}
