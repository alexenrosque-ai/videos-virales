// «Envíaselo a tu amiga que siempre sale pálida en las fotos con flash.»
// Vuelve la foto del principio: las dos amigas en el visor (enlaza con el primer fotograma). Una sola cámara:
// - «amiga»: un aro marca a la de la izquierda (la del mate). «pálida»: sus labios se lavan otra vez: «pálida».
// - «flash»: ¡flash! … y esta vez las dos llevan gloss: las dos bocas brillan.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { destello } from "#piezas/gloss-luz.js";
import { velo, marca } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f10 = v.frase(10);
const T0 = f10.inicio, Tamiga = f10.t("amiga"), Tpalida = f10.t("palida"), Tflash = f10.t("flash");
export const desde = (vv) => vv.frase(10).inicio;
export const momentos = { amiga: Tamiga, palida: Tpalida, flash: Tflash };
const S = 0.62, AMIGAS = [[290, 1380], [800, 1380]];
const mezColor = (a, b, u) => { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return `rgb(${A.map((x, i) => Math.round(mez(x, B[i], u))).join(",")})`; };

export function dibuja(g, t) {
  const foto = t >= Tflash;
  const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#1d1026"); bg.addColorStop(1, "#0b0610");
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalCompositeOperation = "lighter";
  for (let i = 0; i < 18; i++) { const x = (i * 233) % 1180 - 50, y = 300 + ((i * 149) % 600), r = 40 + (i % 3) * 20; const rg = g.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, `rgba(${i % 2 ? "255,120,200" : "140,120,255"},0.18)`); rg.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = rg; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  g.restore();
  const lava = su(tr(t, Tpalida - 0.1, Tpalida + 0.3)) * (foto ? 0 : 1);
  const mate = [mezColor("#a8344f", "#d9a0a2", lava), mezColor("#86243d", "#c99091", lava)];
  for (const [i, [x, y]] of AMIGAS.entries()) {
    g.save(); g.translate(x, y); g.scale(S, S); g.translate(-540, -1300);
    chicaFrente(g, t, i === 0 ? (foto ? { gloss: 1 } : { labial: mate, cierra: pulso(t, T0 + 0.4, 0.1) }) : { gloss: 1, cierra: foto ? 0 : pulso(t, T0 + 0.7, 0.1) });
    g.restore();
  }
  if (foto) { g.save(); g.globalCompositeOperation = "screen"; g.fillStyle = "rgba(255,250,245,0.12)"; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  const [bx1, by1] = AMIGAS[0], [bx2, by2] = AMIGAS[1];
  const a = su(tr(t, Tamiga - 0.1, Tamiga + 0.25)) * (foto ? 0 : 1);
  if (a > 0.01) { g.save(); g.strokeStyle = `rgba(255,214,140,${0.9 * a})`; g.lineWidth = 7; g.beginPath(); g.ellipse(bx1, by1 - 230, 230, 330, 0, 0, Math.PI * 1.98); g.stroke(); g.restore(); }
  const p = su(tr(t, Tpalida, Tpalida + 0.25)) * (foto ? 0 : 1);
  if (p > 0.01) k.pastilla(g, bx1, by1 + 170, "pálida", "", "255,255,255", p, 70);
  if (foto) { destello(g, bx1 + 20, by1 + 8, pulso(t, Tflash + 0.25, 0.25), 380); destello(g, bx2 + 20, by2 + 8, pulso(t, Tflash + 0.35, 0.25), 380); }
  if (!foto) {
    g.save(); g.strokeStyle = "rgba(255,255,255,0.85)"; g.lineWidth = 7;
    for (const [x, y, dx, dy] of [[90, 700, 1, 1], [990, 700, -1, 1], [90, 1640, 1, -1], [990, 1640, -1, -1]]) { g.beginPath(); g.moveTo(x, y + 90 * dy); g.lineTo(x, y); g.lineTo(x + 90 * dx, y); g.stroke(); }
    g.fillStyle = `rgba(255,60,60,${0.5 + 0.5 * Math.sin(t * 8)})`; g.beginPath(); g.arc(130, 1700, 14, 0, Math.PI * 1.98); g.fill();
    g.restore();
  }
  k.fogonazo(g, 540, 900, t - Tflash, 2200, "255,255,255");
  const golpe = pulso(t, Tflash + 0.04, 0.16);
  if (golpe > 0.01) { g.save(); g.fillStyle = `rgba(255,255,255,${0.95 * golpe})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  velo(g, 0.45);
  marca(g);
}
