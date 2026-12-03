// «Pero en la mesa solo hay una vela, y el baño está al otro lado del restaurante.»
// Su mesa, desde arriba y detrás, con su vela; el restaurante a oscuras por delante. Una sola cámara:
// - «vela»: la vela de la mesa se aviva; todo lo demás se queda en penumbra.
// - «baño»: al fondo se enciende la puerta del baño con su letrero; la cámara sube por el salón hacia ella.
// - «otro lado»: un camino de puntos va de su mesa a la puerta, esquivando las mesas; queda lejísimos.
import * as k from "#kit";
import { v } from "#voz";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { velo, marca, vela, luzVela } from "../mundo.js";
import { reloj } from "./01-mesa.js";

const { suave: su, tramo: tr, mez, entra } = k;
const f2 = v.frase(2);
const T0 = f2.inicio, Tvela = f2.t("vela"), Tbano = f2.t("bano"), Totro = f2.t("otro"), Trest = f2.t("restaurante"), Tfin = v.frase(3).inicio;
export const desde = (vv) => vv.frase(2).inicio;
export const momentos = { vela: Tvela, bano: Tbano, camino: Totro };

const PUERTA = [800, -1250];
const MESAS = [];
for (let fila = 0; fila < 6; fila++) for (let c = 0; c < 4; c++) {
  const y = 1000 - fila * 430, x = 140 + c * 270 + (fila % 2) * 130;
  if (fila === 0 && c === 1) continue;
  MESAS.push([x, y, fila * 4 + c]);
}
const CAMINO = [[420, 1350], [320, 820], [520, 470], [430, 0], [620, -420], [560, -820], [800, -1080]];
function punto(u) {
  const n = CAMINO.length - 1, i = Math.min(n - 1, Math.floor(u * n)), f = u * n - i;
  return [mez(CAMINO[i][0], CAMINO[i + 1][0], f), mez(CAMINO[i][1], CAMINO[i + 1][1], f)];
}

function mesita(g, x, y, t, s, i, luz) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = "rgba(0,0,0,0.5)"; g.beginPath(); g.ellipse(10, 20, 120, 70, 0, 0, Math.PI * 1.98); g.fill();
  for (const [cx, cy] of [[-150, 0], [150, 0]]) { g.fillStyle = "#1c0f0c"; g.beginPath(); g.ellipse(cx, cy, 40, 34, 0, 0, Math.PI * 1.98); g.fill(); }
  const mg = g.createRadialGradient(-20, -15, 5, 0, 0, 120); mg.addColorStop(0, "#5a2e26"); mg.addColorStop(1, "#2a1310");
  g.fillStyle = mg; g.beginPath(); g.ellipse(0, 0, 115, 66, 0, 0, Math.PI * 1.98); g.fill();
  g.save(); g.globalCompositeOperation = "lighter"; const a = (0.35 + 0.1 * Math.sin(t * 7 + i)) * luz;
  const rg = g.createRadialGradient(0, -6, 0, 0, -6, 90); rg.addColorStop(0, `rgba(255,190,100,${a})`); rg.addColorStop(1, "rgba(255,140,50,0)"); g.fillStyle = rg; g.fillRect(-90, -96, 180, 180);
  g.fillStyle = `rgba(255,230,170,${0.9 * luz})`; g.beginPath(); g.ellipse(0, -8, 5, 9, 0, 0, Math.PI * 1.98); g.fill(); g.restore();
  g.restore();
}

export function dibuja(g, t) {
  const subir = su(tr(t, Tbano - 0.3, Trest + 0.3));
  const Z = mez(1, 0.62, subir), cy = mez(1250, -80, subir);
  vista(g, Z, 540, cy);
  // el suelo de madera oscura
  g.fillStyle = "#120806"; g.fillRect(-1200, -2400, 3480, 5200);
  g.strokeStyle = "rgba(90,45,30,0.25)"; g.lineWidth = 4;
  for (let x = -1200; x < 2300; x += 120) { g.beginPath(); g.moveTo(x, -2400); g.lineTo(x, 2800); g.stroke(); }
  // la pared del fondo y la puerta del baño
  g.fillStyle = "#1d0d0b"; g.fillRect(-1200, -2400, 3480, 1080);
  const enc = su(tr(t, Tbano - 0.15, Tbano + 0.35));
  const [px, py] = PUERTA;
  g.fillStyle = "#2a1712"; g.fillRect(px - 120, py - 380, 240, 380);
  g.save(); g.globalCompositeOperation = "lighter";
  const dg = g.createRadialGradient(px, py - 190, 20, px, py - 190, 520); dg.addColorStop(0, `rgba(255,236,190,${0.55 * enc})`); dg.addColorStop(1, "rgba(255,220,160,0)");
  g.fillStyle = dg; g.fillRect(px - 520, py - 710, 1040, 1040);
  g.fillStyle = `rgba(255,240,210,${0.75 * enc})`; g.fillRect(px - 100, py - 360, 200, 360); g.restore();
  // las otras mesas, con sus velitas en penumbra
  const otras = mez(1, 0.45, su(tr(t, Tvela - 0.1, Tvela + 0.4)));
  for (const [x, y, i] of MESAS) mesita(g, x, y, t, 1.25, i, otras);
  // «otro lado»: el camino de puntos de su mesa a la puerta
  const anda = entra(tr(t, Totro - 0.2, Trest + 0.6));
  if (anda > 0) {
    g.save(); g.fillStyle = "rgba(255,214,140,0.9)"; g.shadowColor = "rgba(255,190,100,0.8)"; g.shadowBlur = 12;
    for (let u = 0; u <= anda; u += 0.018) { const [x, y] = punto(u); g.beginPath(); g.arc(x, y, 11, 0, Math.PI * 1.98); g.fill(); }
    g.restore();
  }
  // su mesa, en primer plano, con su vela
  const aviva = 1 + 0.5 * su(tr(t, Tvela - 0.1, Tvela + 0.3));
  g.save(); g.fillStyle = "#3a1c18"; g.beginPath(); g.ellipse(430, 1560, 380, 200, 0, 0, Math.PI * 1.98); g.fill();
  g.strokeStyle = "rgba(255,190,140,0.2)"; g.lineWidth = 4; g.stroke(); g.restore();
  vela(g, 430, 1600, 0.95, t, 2, aviva);
  luzVela(g, 430, 1340, t, 0.9 * Math.min(1, aviva), 1100);
  sinVista(g);
  // el letrero del baño, siempre legible
  if (enc > 0.01) {
    const sx = 540 + (px - 540) * Z, sy = 960 + (py - 470 - cy) * Z;
    k.pastilla(g, sx, Math.max(700, sy), "BAÑO", "", "255,240,210", enc, 84);
  }
  reloj(g, t, 860, 660, 1 - su(tr(t, Tbano - 0.3, Tbano)));
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,170,90", 0.12);
  marca(g);
}
