// «Sale del baño, y las que se quedan con la boca abierta son ellas.»
// El pasillo de la fiesta: la puerta del baño a la izquierda y sus dos amigas a la derecha. Una sola cámara:
// - «sale»: la puerta se abre, sale la luz rosa, y ella aparece en el marco, perfecta, con los labios brillando.
// - «boca abierta»: las amigas abren la boca: «¡¿qué?!». «ellas»: la cámara se acerca a ellas.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { chica } from "#piezas/chica-perfil.js";
import { destello } from "#piezas/gloss-luz.js";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { velo, marca, pasillo, puerta, interruptor, PW, PH } from "../mundo.js";
import { ROSA } from "./01-broma.js";

const { suave: su, tramo: tr, mez, entra, pulso } = k;
const f7 = v.frase(7);
const T0 = f7.inicio, Tbano = f7.t("bano"), Tboca = f7.t("boca"), Tabierta = f7.t("abierta"), Tellas = f7.t("ellas"), Tfin = v.frase(8).inicio;
export const desde = (vv) => vv.frase(7).inicio;
export const momentos = { abre: T0 + 0.1, sale: Tbano, boca: Tboca, ellas: Tellas };
export const DX = 260, DY = 1120;

// el torso de una amiga de perfil (mirando a la izquierda)
export function cuerpo(g, x, y, s, color) {
  const cx = x + 40 * s, cy = y + 420 * s;
  const tg = g.createLinearGradient(cx - 260 * s, 0, cx + 260 * s, 0); tg.addColorStop(0, color); tg.addColorStop(1, "rgba(10,5,15,0.9)");
  g.fillStyle = tg; g.beginPath(); g.moveTo(cx - 70 * s, cy);
  g.bezierCurveTo(cx - 120 * s, cy + 60 * s, cx - 230 * s, cy + 90 * s, cx - 250 * s, cy + 260 * s);
  g.lineTo(cx - 270 * s, cy + 1400 * s); g.lineTo(cx + 290 * s, cy + 1400 * s); g.lineTo(cx + 270 * s, cy + 260 * s);
  g.bezierCurveTo(cx + 250 * s, cy + 90 * s, cx + 150 * s, cy + 50 * s, cx + 90 * s, cy); g.closePath(); g.fill();
}
export const AMIGAS = [[860, 1020, 0.62, "#2f6f8f", 0], [620, 900, 0.58, "#b0782a", 1.3]];

// la puerta abierta: el marco con la luz rosa dentro y ella en el umbral
export function umbral(g, t, abre, x = DX, y = DY, sc = 0.42, o = {}) {
  puerta(g, x, y, ROSA, 0.8);
  const x0 = x - PW / 2, y0 = y - PH / 2, w = PW * abre;
  if (abre <= 0.01) return;
  g.save(); g.beginPath(); g.rect(x0, y0, PW, PH); g.clip();
  const ig = g.createRadialGradient(x, y, 40, x, y, 700); ig.addColorStop(0, "rgba(255,170,215,1)"); ig.addColorStop(1, "rgba(150,60,120,1)");
  g.fillStyle = ig; g.fillRect(x0, y0, PW, PH);
  g.save(); g.translate(x, y + 100); g.scale(sc, sc); g.translate(-540, -1057); chicaFrente(g, t, { gloss: 1, ...o }); g.restore();
  g.restore();
  // la hoja de la puerta, abriéndose hacia adentro (se estrecha a la izquierda)
  const hw = PW * (1 - abre);
  if (hw > 2) { const pg = g.createLinearGradient(x0, 0, x0 + hw, 0); pg.addColorStop(0, "#4e3040"); pg.addColorStop(1, "#6e4658"); g.fillStyle = pg; g.fillRect(x0, y0, hw, PH - 8); }
  g.save(); g.globalCompositeOperation = "lighter"; const lg = g.createRadialGradient(x, y + 200, 40, x, y + 200, 700); lg.addColorStop(0, `rgba(${ROSA},${0.3 * abre})`); lg.addColorStop(1, `rgba(${ROSA},0)`); g.fillStyle = lg; g.fillRect(x - 800, y - 800, 1600, 1600); g.restore();
}

export function dibuja(g, t) {
  const abre = su(tr(t, T0, Tbano + 0.3)), sorpresa = su(tr(t, Tboca - 0.15, Tabierta + 0.1));
  const acerca = su(tr(t, Tellas - 0.4, Tfin)), Z = mez(1, 1.3, acerca), cx = mez(540, 680, acerca), cy = mez(1000, 920, acerca);
  vista(g, Z, cx, cy);
  pasillo(g, t, 0.9);
  umbral(g, t, abre);
  interruptor(g, 560, 1020, 0);
  for (const [x, y, s, c, ph] of AMIGAS) {
    cuerpo(g, x, y, s, c);
    chica(g, x, y, s, { t, risa: mez(0.15 + 0.1 * Math.sin(t * 6 + ph), 0.9, sorpresa), luz: ROSA, luzAl: mez(0.25, 0.6, abre), pelo: 0.2 });
  }
  sinVista(g);
  const P = (x, y) => [(x - cx) * Z + 540, (y - cy) * Z + 960];
  const [ex, ey] = P(DX, DY + 100 + 0.42 * (1295 - 1057));
  destello(g, ex, ey, pulso(t, Tbano + 0.2, 0.22), 300);
  const q = su(tr(t, Tboca - 0.05, Tboca + 0.25));
  if (q > 0.01) { const [x, y] = P(760, 640); k.pastilla(g, x, y, "¡¿qué?!", "", "255,255,255", q, 72); }
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,140,200", 0.15);
  marca(g);
}
