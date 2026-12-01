// «¿Ir al baño? Hay una fila de veinte.»
// El pasillo del baño: la puerta con su letrero BAÑO al fondo a la derecha y una fila de siluetas de mujeres que llega
// hasta aquí. La cámara recorre la fila hacia la puerta; un contador sube hasta 20 en «veinte».
import * as k from "#kit";
import { v } from "#voz";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, azar } = k;
const f4 = v.frase(4);
const T0 = f4.inicio, Tbano = f4.t("bano"), Tfila = f4.t("fila"), Tveinte = f4.t("veinte"), Tfin = v.frase(5).inicio;
export const desde = (vv) => vv.frase(4).inicio;
export const momentos = { bano: Tbano, fila: Tfila, veinte: Tveinte };
const az = azar(12);
const GENTE = Array.from({ length: 20 }, (_, i) => ({ x: 220 + i * 250, h: 0.9 + az() * 0.2, pelo: az(), mueve: az() * 6, color: ["255,60,170", "170,80,255", "60,200,255"][i % 3] }));

function silueta(g, x, y, s, p, t) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const sway = Math.sin(t * 2 + p.mueve) * 4;
  g.fillStyle = "#2c1a3a";
  g.beginPath(); g.ellipse(sway, -330, 52, 62, 0, 0, Math.PI * 1.98); g.fill();                  // la cabeza
  g.beginPath(); g.moveTo(-60 + sway, -330); g.quadraticCurveTo(-90, -200 + p.pelo * 40, -70, -150); g.lineTo(70, -150); g.quadraticCurveTo(90, -200, 60 + sway, -330); g.fill(); // el pelo
  g.beginPath(); g.moveTo(-70, -260); g.quadraticCurveTo(0, -280, 70, -260); g.lineTo(95, 0); g.lineTo(-95, 0); g.closePath(); g.fill(); // el cuerpo
  g.fillRect(-55, 0, 35, 260); g.fillRect(20, 0, 35, 260);                                     // las piernas
  g.strokeStyle = `rgba(${p.color},0.8)`; g.lineWidth = 6; g.beginPath(); g.ellipse(sway, -330, 54, 64, 0, -2.2, 0.3); g.stroke(); g.beginPath(); g.moveTo(-70, -258); g.quadraticCurveTo(0, -278, 70, -258); g.stroke(); // el borde de luz
  g.restore();
}

export function dibuja(g, t) {
  const pan = su(tr(t, T0 + 0.2, Tveinte + 0.3));
  const off = mez(0, 4500, pan);
  // el pasillo
  const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#160a1e"); bg.addColorStop(1, "#05030a"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = "#0c0612"; g.fillRect(0, 1440, 1080, 480);
  g.save(); g.translate(-off, 0);
  // la puerta del baño, al final de la fila
  const dx = 220 + 20 * 250 - 40;
  g.fillStyle = "#3a2440"; g.fillRect(dx, 720, 320, 720); g.fillStyle = "rgba(255,220,140,0.55)"; g.fillRect(dx, 1430, 320, 10);
  g.save(); g.font = "800 60px Figtree"; g.textAlign = "center"; g.fillStyle = "#ffe9a8"; g.shadowColor = "rgba(255,220,120,0.9)"; g.shadowBlur = 30; g.fillText("BAÑO", dx + 160, 680); g.restore();
  for (const p of [...GENTE].reverse()) silueta(g, p.x, 1500, 1.3 * p.h, p, t);
  g.restore();
  // el contador
  const n = Math.round(mez(1, 20, su(tr(t, Tfila - 0.2, Tveinte + 0.2))));
  const al = entra(tr(t, Tfila - 0.3, Tfila));
  if (al > 0) k.pastilla(g, 330, 640, String(n), "en la fila", "255,120,200", al, 120);
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,220,120", 0.18);
  marca(g);
}
