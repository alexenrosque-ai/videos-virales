// «Y si se te resecan en plena salida, lo abres: la tapa se enciende y en el envase, un espejo.»
// De noche, en la calle: luces desenfocadas. Una sola cámara:
// - «resecan»: unos labios en primer plano, en la penumbra, se apagan un poco (secos otra vez).
// - «abres»: el gloss sube al cuadro y la tapa se abre; «enciende»: la luz rosa estalla y le ilumina los labios.
// - «envase»: el gloss pasa delante, grande, y gira; «espejo»: en su espejo, los labios, ya brillantes.
import * as k from "#kit";
import { v } from "#voz";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca, noche, piel, labios } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, pulso } = k;
const f7 = v.frase(7);
const T0 = f7.inicio, Tresecan = f7.t("resecan"), Tsalida = f7.t("salida"), Tabres = f7.t("abres"), Tenciende = f7.t("enciende"), Tenvase = f7.t("envase"), Tespejo = f7.t("espejo"), Tfin = v.frase(8).inicio;
export const desde = (vv) => vv.frase(7).inicio;
export const momentos = { reseca: Tresecan, abre: Tabres, enciende: Tenciende, gira: Tenvase, espejo: Tespejo };

export function dibuja(g, t) {
  const luz = su(tr(t, Tenciende - 0.06, Tenciende + 0.25)), abre = su(tr(t, Tabres - 0.1, Tabres + 0.45));
  const seco = mez(0.2, 0.8, su(tr(t, Tresecan - 0.1, Tresecan + 0.5)));
  const delante = su(tr(t, Tenvase - 0.35, Tenvase + 0.3));
  // los labios en la penumbra, con la calle de noche detrás
  piel(g, t); labios(g, 540, 1150, 860, { seco, gloss: 0, t });
  // la noche alrededor: oscuro, con las luces de la calle; la cara se ve en penumbra
  g.save(); g.globalAlpha = mez(0.8, 0.45, luz);
  const vg = g.createRadialGradient(540, 1150, 250, 540, 1150, 950); vg.addColorStop(0, "rgba(8,4,12,0.55)"); vg.addColorStop(1, "rgba(8,4,12,1)"); g.fillStyle = vg; g.fillRect(0, 0, 1080, 1920);
  g.restore();
  noche(g, t, 1, false);
  // la luz rosa sobre los labios
  if (luz > 0) { g.save(); g.globalCompositeOperation = "lighter"; const lg = g.createRadialGradient(540, 1150, 10, 540, 1150, 700); lg.addColorStop(0, `rgba(255,190,220,${0.3 * luz})`); lg.addColorStop(1, "rgba(255,120,180,0)"); g.fillStyle = lg; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  // el gloss: sube a la derecha, se abre, se enciende; pasa delante y gira al espejo
  const sube = entra(tr(t, Tsalida, Tabres + 0.1));
  const giro = tr(t, Tespejo - 0.5, Tespejo - 0.1), ancho = Math.abs(Math.cos(giro * Math.PI)), cara = giro < 0.5 ? "marca" : "espejo";
  const gx = mez(mez(1300, 860, sube), 540, delante), gy = mez(mez(2400, 1250, sube), 1180, delante), esc = mez(0.95, 2.1, delante);
  const ang = mez(-0.18, 0, delante) + Math.sin(t * 1.6) * 0.03;
  if (sube > 0) {
    g.save(); g.translate(gx, gy); g.rotate(ang); g.scale(Math.max(0.03, ancho), 1);
    gloss(g, 0, 0, esc, { nombre: "innata", cara, abierto: abre * mez(0.6, 0.3, delante), luz: 0.6 * luz, t, colorTapa: "cromo" });
    g.restore();
  }
  // «espejo»: los labios brillantes en el espejo del envase
  const mira = su(tr(t, Tespejo - 0.1, Tespejo + 0.3));
  if (mira > 0.01 && cara === "espejo") {
    const cs = Math.cos(ang), sn = Math.sin(ang), mw = 100 * esc, mh = 328 * esc, mcx = gx - sn * 12 * esc, mcy = gy + cs * 12 * esc;
    g.save(); g.translate(mcx, mcy); g.rotate(ang); g.beginPath(); g.rect(-mw / 2, -mh / 2, mw, mh); g.clip(); g.globalAlpha *= mira;
    g.translate(-540 * 0, 0); g.save(); g.translate(-540, -mh * 0.05 - 1150); piel(g, t); g.restore();
    labios(g, 0, -mh * 0.05, mw * 2.4, { seco: 0, gloss: 1, t });
    g.globalCompositeOperation = "lighter"; g.fillStyle = "rgba(255,200,225,0.15)"; g.fillRect(-mw, -mh, 2 * mw, 2 * mh);
    g.restore();
    destello(g, mcx + 20, mcy - mh * 0.05, pulso(t, Tespejo + 0.35, 0.18), 220);
  }
  k.fogonazo(g, gx - 30, gy - 300 * esc, t - Tenciende, 1200, "255,170,215");
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,170,90", 0.15);
  marca(g);
}
