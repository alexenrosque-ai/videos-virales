// «En el envase, un espejo, para retocarse entre vela y vela.»
// El gloss de Innata, grande, delante de las velitas desenfocadas (todo naranja). Una sola cámara:
// - «envase»: el gloss gira y enseña la cara del espejo; un brillo lo recorre.
// - «espejo»: la cámara se acerca y en el espejo se ven sus labios, rosas de verdad (con la luz de la tapa).
// - «entre vela y vela»: la cámara se aleja y las velitas pasan por detrás.
import * as k from "#kit";
import { v } from "#voz";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { chicaFrente } from "#piezas/chica-frente.js";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca, vela } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f6 = v.frase(6);
const T0 = f6.inicio, Tenvase = f6.t("envase"), Tespejo = f6.t("espejo"), Tretocarse = f6.t("retocarse"), Tvela = f6.t("vela"), Tfin = v.frase(7).inicio;
export const desde = (vv) => vv.frase(6).inicio;
export const momentos = { gira: Tenvase, espejo: Tespejo, velas: Tretocarse };

export function dibuja(g, t) {
  g.fillStyle = "#0b0503"; g.fillRect(0, 0, 1080, 1920);
  // las velitas detrás, desenfocadas, pasando
  const pasa = (t - T0) * 120;
  g.save(); g.globalCompositeOperation = "lighter";
  for (let i = 0; i < 26; i++) { const x = ((i * 173 - pasa) % 1400 + 1400) % 1400 - 160, y = 700 + ((i * 97) % 900), r = 50 + (i % 5) * 22, a = 0.22 + 0.08 * Math.sin(t * 4 + i);
    const rg = g.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, `rgba(255,180,80,${a})`); rg.addColorStop(1, "rgba(255,140,40,0)"); g.fillStyle = rg; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  g.restore();
  for (const [x, s, n] of [[120, 1.4, 5], [960, 1.5, 6]]) vela(g, x - (t - T0) * 18, 1900, s, t, n, 0.9);
  const giro = tr(t, Tenvase - 0.3, Tenvase + 0.2), ancho = Math.abs(Math.cos(giro * Math.PI)), cara = giro < 0.5 ? "marca" : "espejo";
  const acerca = su(tr(t, Tespejo - 0.5, Tespejo + 0.25)) * (1 - 0.5 * su(tr(t, Tretocarse, Tvela + 0.3)));
  const esc = mez(1.5, 2.1, acerca), x = 540, y = mez(1200, 1130, acerca) + Math.sin(t * 1.5) * 8;
  g.save(); g.translate(x, y); g.rotate(0.05 * Math.sin(t * 1.2)); g.scale(Math.max(0.03, ancho), 1);
  gloss(g, 0, 0, esc, { nombre: "innata", cara, abierto: 0.35, luz: 0.45, t, colorTapa: "cromo" });
  g.restore();
  const mx = x - 50 * esc, my = y - 152 * esc, mw = 100 * esc, mh = 328 * esc;
  const baja = tr(t, Tenvase + 0.1, Tenvase + 0.7);
  if (cara === "espejo" && baja > 0 && baja < 1) destello(g, x, my + mh * baja, Math.sin(baja * Math.PI), 220);
  const mira = su(tr(t, Tespejo - 0.15, Tespejo + 0.35));
  if (mira > 0 && cara === "espejo") {
    g.save(); g.beginPath(); g.rect(mx, my, mw, mh); g.clip(); g.globalAlpha *= mira;
    g.translate(x, my + mh * 0.5); g.scale(mw / 230, mw / 230); g.translate(-540, -1280);
    chicaFrente(g, t, { labial: ["#e0558f", "#b8336b"], gloss: 1 });
    g.restore();
    g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,220,235,${0.12 * mira})`; g.fillRect(mx, my, mw, mh); g.restore();
    destello(g, x + 20, my + mh * 0.52, pulso(t, Tespejo + 0.4, 0.15), 200);
  }
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,180,110", 0.15);
  marca(g);
}
