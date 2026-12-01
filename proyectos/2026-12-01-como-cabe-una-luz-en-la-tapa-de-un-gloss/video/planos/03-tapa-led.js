// «La tapa del lip gloss de Innata lleva un LED:»
// El gloss de Innata de frente, en la oscuridad. «tapa»: la cámara se acerca a la tapa y esta se vuelve transparente,
// como en rayos X; dentro, en su base, un cuadradito. «LED»: el cuadradito se marca con un aro rosa y late.
import * as k from "#kit";
import { v } from "#voz";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca, oscuridad } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, pulso } = k;
const f4 = v.frase(4);
const T0 = f4.inicio, Ttapa = f4.t("tapa"), Tinnata = f4.t("innata"), Tled = f4.t("led"), Tfin = f4.t("chip") - 0.25;
export const desde = (vv) => vv.frase(4).inicio;
export const momentos = { tapa: Ttapa, rayos: Tinnata, led: Tled };

export function dibuja(g, t) {
  oscuridad(g, t, 0.2, 540, 900);
  const acerca = su(tr(t, T0, Tled + 0.3));
  const esc = mez(1.3, 2.3, acerca), x = 540, y = mez(1300, 1900, acerca);
  const rx = su(tr(t, Tinnata - 0.2, Tled - 0.1));                // la tapa, transparente
  g.save(); g.translate(x, y); g.rotate(0.03 * Math.sin(t * 1.2));
  gloss(g, 0, 0, esc, { nombre: "innata", cara: "marca", t, colorTapa: "cromo" });
  g.restore();
  // los rayos X de la tapa: un velo azulado encima y el LED dentro, en su base
  const tapaY = y - 290 * esc, ledY = y - 205 * esc;
  if (rx > 0.01) {
    g.save(); g.globalAlpha = 0.75 * rx;
    const xg = g.createLinearGradient(x - 70 * esc, 0, x + 70 * esc, 0); xg.addColorStop(0, "rgba(30,50,80,0.95)"); xg.addColorStop(0.5, "rgba(70,110,160,0.85)"); xg.addColorStop(1, "rgba(30,50,80,0.95)");
    g.fillStyle = xg; k.redondo(g, x - 68 * esc, tapaY - 115 * esc, 136 * esc, 230 * esc, 10 * esc); g.fill();
    g.strokeStyle = "rgba(150,200,255,0.8)"; g.lineWidth = 3; k.redondo(g, x - 68 * esc, tapaY - 115 * esc, 136 * esc, 230 * esc, 10 * esc); g.stroke();
    // los cables y la pila
    g.strokeStyle = "rgba(170,220,255,0.9)"; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 14 * esc, ledY); g.lineTo(x - 30 * esc, tapaY - 60 * esc); g.moveTo(x + 14 * esc, ledY); g.lineTo(x + 30 * esc, tapaY - 60 * esc); g.stroke();
    g.fillStyle = "rgba(180,220,255,0.7)"; k.redondo(g, x - 45 * esc, tapaY - 100 * esc, 90 * esc, 40 * esc, 6 * esc); g.fill();
    g.fillStyle = "#fff6d0"; g.fillRect(x - 14 * esc, ledY - 10 * esc, 28 * esc, 20 * esc);
    g.restore();
  }
  // «LED»: el aro rosa que lo marca
  const m = su(tr(t, Tled - 0.05, Tled + 0.4));
  if (m > 0.01) {
    const r = (42 + 8 * pulso(t, Tled + 0.45, 0.2)) * esc;
    g.save(); g.strokeStyle = "#ff5aa5"; g.lineWidth = 8; g.lineCap = "round"; g.shadowColor = "rgba(255,90,165,0.9)"; g.shadowBlur = 20;
    g.beginPath(); g.arc(x, ledY, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 1.98 * m); g.stroke(); g.restore();
    destello(g, x, ledY, pulso(t, Tled + 0.2, 0.18), 200);
  }
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,170,215", 0.12);
  marca(g);
}
