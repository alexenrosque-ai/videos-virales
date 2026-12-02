// «Y esas enzimas van desgastando la piel finita de tus labios.»
// La piel del labio de cerca: un muro de ladrillos rosados con su cemento (#piezas/barrera-piel.js), de pocas filas.
// - «enzimas»: las enzimas llegan nadando desde arriba.
// - «desgastando»: muerden el muro y el cemento se va; quedan huecos entre los ladrillos.
// - «finita»: la cámara se aleja y se ve qué delgado es el muro (solo tres filas). «labios»: arriba, el borde del labio.
import * as k from "#kit";
import { v } from "#voz";
import { muro } from "#piezas/barrera-piel.js";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca, enzima } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra } = k;
const f3 = v.frase(3);
const T0 = f3.inicio, Tenzimas = f3.t("enzimas"), Tdesgastando = f3.t("desgastando"), Tfinita = f3.t("finita"), Tlabios = f3.t("labios"), Tfin = v.frase(4).inicio;
export const desde = (vv) => vv.frase(3).inicio;
const ENZ = Array.from({ length: 6 }, (_, i) => ({ x: 150 + i * 160, d: i * 0.08 }));
export const momentos = { llegan: Tenzimas, muerden: Tdesgastando };

export function dibuja(g, t) {
  const lejos = su(tr(t, Tfinita - 0.3, Tlabios + 0.3));
  const Z = mez(1.25, 0.85, lejos);
  const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#2a0f1c"); bg.addColorStop(1, "#4a1a2c"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 1150); g.scale(Z, Z); g.translate(-540, -1150);
  // lo de debajo del muro: la piel viva, rosa
  const pg = g.createLinearGradient(0, 1250, 0, 1700); pg.addColorStop(0, "#d86a8a"); pg.addColorStop(1, "#8a2a4a"); g.fillStyle = pg; g.fillRect(-200, 1250, 1480, 600);
  const cemento = mez(1, 0.12, su(tr(t, Tdesgastando - 0.1, Tfinita)));
  muro(g, 60, 1010, 6, 3, 160, 80, cemento, 0);
  // las enzimas: bajan y muerden
  for (const e of ENZ) {
    const baja = entra(tr(t, Tenzimas - 0.2 + e.d, Tenzimas + 0.4 + e.d)), y = mez(500, 980, baja) + Math.sin(t * 10 + e.x) * 6;
    enzima(g, e.x, y, 64, Math.PI / 2, 0.5 + 0.5 * Math.sin(t * 16 + e.x), baja);
  }
  // migas de cemento que saltan
  const muerde = tr(t, Tdesgastando, Tfinita + 0.3);
  if (muerde > 0 && muerde < 1) for (let i = 0; i < 18; i++) { const u = (muerde * 3 + i / 18) % 1, x = 150 + (i % 6) * 160 + (i * 37 % 40) - 20, y = 1000 - u * 160; g.fillStyle = `rgba(255,220,130,${1 - u})`; g.beginPath(); g.arc(x, y, 6, 0, Math.PI * 1.98); g.fill(); }
  // «finita»: la cota de lo delgado
  const cota = entra(tr(t, Tfinita - 0.1, Tfinita + 0.3));
  if (cota > 0) { g.save(); g.globalAlpha *= cota; g.strokeStyle = "#fff"; g.lineWidth = 6; g.beginPath(); g.moveTo(1040, 1010); g.lineTo(1040, 1250); g.moveTo(1015, 1010); g.lineTo(1065, 1010); g.moveTo(1015, 1250); g.lineTo(1065, 1250); g.stroke(); g.restore(); }
  g.restore();
  if (cota > 0) k.pastilla(g, 540, 700, "piel finita", "de tus labios", "255,150,190", cota, 70);
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,150,190", 0.15);
  marca(g);
}
