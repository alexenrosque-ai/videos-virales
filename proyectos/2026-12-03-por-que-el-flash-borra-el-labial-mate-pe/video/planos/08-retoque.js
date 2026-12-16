// «Y para el retoque antes de la foto, trae luz en la tapa y espejo en el envase.»
// Ella en la fiesta, de frente, a media luz, con el visor de la cámara aún sin disparar. Una sola cámara:
// - «retoque»: el gloss sube junto a su cara. «luz en la tapa»: la tapa se abre y se enciende; luz rosa en sus labios.
// - «espejo en el envase»: el gloss pasa delante, grande, y gira al espejo: en él, sus labios.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, pulso } = k;
const f8 = v.frase(8);
const T0 = f8.inicio, Tretoque = f8.t("retoque"), Tluz = f8.t("luz"), Ttapa = f8.t("tapa"), Tespejo = f8.t("espejo"), Tenvase = f8.t("envase"), Tfin = v.frase(9).inicio;
export const desde = (vv) => vv.frase(8).inicio;
export const momentos = { sube: Tretoque, abre: Tluz - 0.1, enciende: Ttapa, gira: Tespejo, espejo: Tenvase };

export function dibuja(g, t) {
  const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#1d1026"); bg.addColorStop(1, "#0b0610");
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalCompositeOperation = "lighter";
  for (let i = 0; i < 14; i++) { const x = (i * 233) % 1180 - 50, y = 200 + ((i * 149) % 600), r = 50 + (i % 3) * 20; const rg = g.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, `rgba(${i % 2 ? "255,120,200" : "140,120,255"},0.16)`); rg.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = rg; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  g.restore();
  chicaFrente(g, t, { cierra: pulso(t, T0 + 0.3, 0.08) });
  g.fillStyle = "rgba(10,5,15,0.5)"; g.fillRect(0, 0, 1080, 1920);
  const luz = su(tr(t, Ttapa - 0.1, Ttapa + 0.3)), abre = su(tr(t, Tluz - 0.3, Tluz + 0.2));
  if (luz > 0) { g.save(); g.globalCompositeOperation = "lighter"; const lg = g.createRadialGradient(540, 1295, 10, 540, 1295, 380); lg.addColorStop(0, `rgba(255,190,220,${0.3 * luz})`); lg.addColorStop(1, "rgba(255,120,180,0)"); g.fillStyle = lg; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  const sube = entra(tr(t, Tretoque - 0.3, Tretoque + 0.4)), delante = su(tr(t, Tespejo - 0.4, Tespejo + 0.2));
  const giro = tr(t, Tenvase - 0.45, Tenvase - 0.05), ancho = Math.abs(Math.cos(giro * Math.PI)), cara = giro < 0.5 ? "marca" : "espejo";
  const gx = mez(mez(1300, 850, sube), 540, delante), gy = mez(mez(2300, 1200, sube), 1180, delante), esc = mez(0.85, 1.4, delante);
  if (sube > 0) {
    g.save(); g.translate(gx, gy); g.rotate(mez(-0.18, 0, delante) + Math.sin(t * 1.6) * 0.03); g.scale(Math.max(0.03, ancho), 1);
    gloss(g, 0, 0, esc, { nombre: "innata", cara, abierto: abre * mez(0.55, 0.3, delante), luz: 0.6 * luz, t, colorTapa: "cromo" });
    g.restore();
  }
  const mira = su(tr(t, Tenvase - 0.1, Tenvase + 0.3));
  if (mira > 0 && cara === "espejo") {
    const mx = gx - 50 * esc, my = gy - 152 * esc, mw = 100 * esc, mh = 328 * esc;
    g.save(); g.beginPath(); g.rect(mx, my, mw, mh); g.clip(); g.globalAlpha *= mira;
    g.translate(gx, my + mh * 0.5); g.scale(mw / 210, mw / 210); g.translate(-540, -1290); chicaFrente(g, t, { gloss: 1 }); g.restore();
    destello(g, gx + 10, my + mh * 0.35, pulso(t, Tenvase + 0.3, 0.15), 200);
  }
  const p1 = su(tr(t, Ttapa, Ttapa + 0.25)) * (1 - su(tr(t, Tespejo - 0.4, Tespejo - 0.1)));
  if (p1 > 0.01) k.pastilla(g, 300, 1620, "luz", "", "255,214,240", p1, 70);
  const p2 = su(tr(t, Tenvase, Tenvase + 0.25));
  if (p2 > 0.01) k.pastilla(g, 800, 1620, "espejo", "", "255,214,240", p2, 70);
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,190,220", 0.12);
  marca(g);
}
