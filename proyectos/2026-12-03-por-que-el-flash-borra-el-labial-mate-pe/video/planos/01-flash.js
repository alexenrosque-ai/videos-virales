// «¿Por qué en las fotos con flash el labial mate desaparece… y el gloss brilla más que nunca?»
// Fotograma 0: dos amigas posan juntas, vistas por la cámara del celular (las esquinas del visor, REC); la de la
// izquierda con labial mate, la de la derecha con gloss. Una sola cámara:
// - «flash»: ¡flash! Todo se pone blanco y la foto queda congelada, un poco quemada.
// - «mate desaparece»: los labios de la izquierda se lavan, casi del color de la piel; «mate» señala su boca.
// - «gloss brilla»: en los labios de la derecha estalla un punto de luz; «gloss».
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { destello } from "#piezas/gloss-luz.js";
import { velo, marca } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f1 = v.frase(1);
const Tflash = f1.t("flash"), Tmate = f1.t("mate"), Tdesaparece = f1.t("desaparece"), Tgloss = f1.t("gloss"), Tbrilla = f1.t("brilla"), Tfin = v.frase(2).inicio;
export const desde = 0;
export const momentos = { flash: Tflash, mate: Tmate, brilla: Tbrilla };
const S = 0.62, AMIGAS = [[290, 1380], [800, 1380]];
const mezColor = (a, b, u) => { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return `rgb(${A.map((x, i) => Math.round(mez(x, B[i], u))).join(",")})`; };

export function dibuja(g, t) {
  const foto = t >= Tflash;
  const Z = foto ? 1 + 0.05 * su(tr(t, Tflash, Tfin)) : 1;
  g.save(); g.translate(540, 1150); g.scale(Z, Z); g.translate(-540, -1150);
  // la fiesta detrás: oscura, con luces desenfocadas
  const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#1d1026"); bg.addColorStop(1, "#0b0610");
  g.fillStyle = bg; g.fillRect(-200, -200, 1480, 2320);
  g.save(); g.globalCompositeOperation = "lighter";
  for (let i = 0; i < 18; i++) { const x = (i * 233) % 1180 - 50, y = 300 + ((i * 149) % 600), r = 40 + (i % 3) * 20; const rg = g.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, `rgba(${i % 2 ? "255,120,200" : "140,120,255"},0.18)`); rg.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = rg; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  g.restore();
  // la amiga del labial mate (izquierda): con el flash, sus labios se lavan
  const lava = su(tr(t, Tmate - 0.1, Tdesaparece + 0.4));
  const mate = [mezColor("#a8344f", "#d9a0a2", lava), mezColor("#86243d", "#c99091", lava)];
  for (const [i, [x, y]] of AMIGAS.entries()) {
    g.save(); g.translate(x, y); g.scale(S, S); g.translate(-540, -1300);
    chicaFrente(g, t, i === 0 ? { labial: mate, cierra: foto ? 0 : pulso(t, 0.7, 0.1) } : { gloss: 1, cierra: foto ? 0 : pulso(t, 0.9, 0.1) });
    g.restore();
  }
  // la foto con flash: luz blanca, plana, de frente
  if (foto) { g.save(); g.globalCompositeOperation = "screen"; g.fillStyle = "rgba(255,250,245,0.12)"; g.fillRect(-200, -200, 1480, 2320); g.restore(); }
  g.restore();
  // los labios: dónde quedan en pantalla
  const boca = ([x, y]) => [540 + (x - 540) * Z, 1150 + (y - 1150) * Z];
  const [bx1, by1] = boca(AMIGAS[0]), [bx2, by2] = boca(AMIGAS[1]);
  const m = su(tr(t, Tmate - 0.1, Tmate + 0.3));
  if (m > 0.01) {
    g.save(); g.strokeStyle = `rgba(255,255,255,${0.9 * m})`; g.lineWidth = 6; g.setLineDash([14, 12]); g.beginPath(); g.ellipse(bx1, by1, 95 * Z, 55 * Z, 0, 0, Math.PI * 1.98); g.stroke(); g.restore();
    k.pastilla(g, bx1, by1 + 170, "mate", "", "255,255,255", m, 72);
  }
  const b = su(tr(t, Tgloss - 0.1, Tgloss + 0.3));
  if (b > 0.01) k.pastilla(g, bx2, by2 + 170, "gloss", "", "255,170,215", b, 72);
  destello(g, bx2 + 20, by2 + 8, pulso(t, Tbrilla + 0.1, 0.25), 420);
  destello(g, bx2 - 30, by2 - 6, pulso(t, Tbrilla + 0.45, 0.2), 240);
  // el visor del celular (antes de la foto)
  if (!foto) {
    g.save(); g.strokeStyle = "rgba(255,255,255,0.85)"; g.lineWidth = 7;
    for (const [x, y, dx, dy] of [[90, 700, 1, 1], [990, 700, -1, 1], [90, 1640, 1, -1], [990, 1640, -1, -1]]) { g.beginPath(); g.moveTo(x, y + 90 * dy); g.lineTo(x, y); g.lineTo(x + 90 * dx, y); g.stroke(); }
    g.fillStyle = `rgba(255,60,60,${0.5 + 0.5 * Math.sin(t * 8)})`; g.beginPath(); g.arc(130, 1700, 14, 0, Math.PI * 1.98); g.fill();
    g.restore();
  }
  // ¡flash!
  k.fogonazo(g, 540, 900, t - Tflash, 2200, "255,255,255");
  const golpe = pulso(t, Tflash + 0.04, 0.16);
  if (golpe > 0.01) { g.save(); g.fillStyle = `rgba(255,255,255,${0.95 * golpe})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  velo(g, 0.45);
  marca(g);
}
