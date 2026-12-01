// «un chip más pequeño que un grano de arroz. Pasa la corriente, y el chip se enciende casi sin calentarse.»
// De cerca, sobre una mesa oscura: el LED, como un cuadradito blanco con su lente amarilla. Una sola cámara:
// - «chip»: el LED, grande; «grano de arroz»: un grano cae a su lado y es más largo que el chip.
// - «corriente»: chispitas azules corren por las patas hacia el chip; «enciende»: se enciende, blanco rosado.
// - «casi sin calentarse»: un termómetro al lado se queda abajo, en azul.
import * as k from "#kit";
import { v } from "#voz";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca, led, arroz } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, sale, pulso } = k;
const f4 = v.frase(4), f5 = v.frase(5);
const T0 = f4.t("chip") - 0.25, Tgrano = f4.t("grano"), Tarroz = f4.t("arroz"), Tcorriente = f5.t("corriente"), Tenciende = f5.t("enciende"), Tcasi = f5.t("casi"), Tcalentarse = f5.t("calentarse"), Tfin = v.frase(6).inicio;
export const desde = (vv) => vv.frase(4).t("chip") - 0.25;
const Tcae = Tgrano + 0.25;
export const momentos = { chip: T0 + 0.1, cae: Tcae, corriente: Tcorriente, enciende: Tenciende, termometro: Tcasi };

function termometro(g, x, y, nivel, al) {
  if (al <= 0.01) return;
  g.save(); g.globalAlpha *= al; g.translate(x, y);
  g.fillStyle = "rgba(255,255,255,0.9)"; k.redondo(g, -28, -260, 56, 300, 28); g.fill(); g.beginPath(); g.arc(0, 60, 52, 0, Math.PI * 1.98); g.fill();
  g.fillStyle = "#3aa0ff"; g.beginPath(); g.arc(0, 60, 38, 0, Math.PI * 1.98); g.fill(); k.redondo(g, -14, 40 - 260 * nivel, 28, 260 * nivel + 20, 14); g.fill();
  g.strokeStyle = "rgba(60,60,80,0.5)"; g.lineWidth = 3; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(28, -220 + i * 44); g.lineTo(44, -220 + i * 44); g.stroke(); }
  g.restore();
}

export function dibuja(g, t) {
  // la mesa oscura
  const bg = g.createRadialGradient(540, 1100, 80, 540, 1100, 1200); bg.addColorStop(0, "#2a2230"); bg.addColorStop(1, "#0b080e"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  const enc = su(tr(t, Tenciende - 0.08, Tenciende + 0.2));
  const Z = mez(1.15, 0.95, su(tr(t, Tgrano - 0.3, Tarroz + 0.3)));
  g.save(); g.translate(540, 1100); g.scale(Z, Z); g.translate(-540, -1100);
  // el grano de arroz que cae al lado
  const cae = entra(tr(t, Tgrano - 0.25, Tcae)), bota = Math.sin(tr(t, Tcae, Tcae + 0.35) * Math.PI) * 25 * (t > Tcae && t < Tcae + 0.35 ? 1 : 0);
  if (cae > 0) arroz(g, 540, mez(-300, 1420, cae) - bota, 0.9, mez(-0.6, -0.04, cae));
  // el LED
  led(g, 540, 1000, 1.15, enc, t);
  // la corriente: chispitas que corren por las patas
  const cor = tr(t, Tcorriente - 0.2, Tenciende + 0.1);
  if (cor > 0 && cor < 1) {
    g.save(); g.globalCompositeOperation = "lighter";
    for (let i = 0; i < 10; i++) { const u = (cor * 2.2 + i / 10) % 1; for (const lado of [-1, 1]) { const px = 540 + lado * mez(620, 230, u), py = 1000 + Math.sin(i * 3 + t * 9) * 20; g.fillStyle = "rgba(120,200,255,0.9)"; g.beginPath(); g.arc(px, py, 10, 0, Math.PI * 1.98); g.fill(); } }
    g.strokeStyle = "rgba(120,200,255,0.5)"; g.lineWidth = 8; g.beginPath(); g.moveTo(-100, 1000); g.lineTo(290, 1000); g.moveTo(790, 1000); g.lineTo(1180, 1000); g.stroke();
    g.restore();
  }
  g.restore();
  // «casi sin calentarse»: el termómetro se queda abajo
  const term = entra(tr(t, Tcasi - 0.2, Tcasi + 0.2));
  termometro(g, 880, 780, 0.12 + 0.04 * Math.sin(t * 3), term);
  if (term > 0) k.pastilla(g, 430, 700, "casi", "sin calor", "90,170,255", term, 100);
  k.fogonazo(g, 540, 1000 * Z + 1100 * (1 - Z), t - Tenciende, 1200, "255,200,230");
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,240,200", 0.15);
  marca(g);
}
