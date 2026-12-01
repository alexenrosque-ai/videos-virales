// «Y si se te resecan en plena salida, lo abres: la tapa se enciende, y con el espejo del envase te lo vuelves a
//  aplicar sin problema.»
// De noche, en la calle: luces desenfocadas. Una sola cámara:
// - «resecan»: unos labios en primer plano, en la penumbra, se apagan un poco (secos otra vez).
// - «abres»: el gloss sube al cuadro y la tapa se abre; «enciende»: la luz rosa estalla y le ilumina los labios.
// - «espejo»: el gloss pasa delante, grande, y gira; en su espejo, sus labios, aún secos.
// - «aplicar»: en el espejo, la varita pasa por los labios y quedan brillantes (y los de verdad, detrás, también).
import * as k from "#kit";
import { v } from "#voz";
import { gloss, tapa, destello } from "#piezas/gloss-luz.js";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca, noche, piel, labios } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, pulso } = k;
const f7 = v.frase(7);
const T0 = f7.inicio, Tresecan = f7.t("resecan"), Tsalida = f7.t("salida"), Tabres = f7.t("abres"), Tenciende = f7.t("enciende"), Tespejo = f7.t("espejo"), Taplicar = f7.t("aplicar"), Tproblema = f7.t("problema"), Tfin = v.frase(8).inicio;
export const desde = (vv) => vv.frase(7).inicio;
export const momentos = { reseca: Tresecan, abre: Tabres, enciende: Tenciende, gira: Tespejo - 0.45, espejo: Tespejo, aplica: Taplicar };

export function dibuja(g, t) {
  const luz = su(tr(t, Tenciende - 0.06, Tenciende + 0.25)), abre = su(tr(t, Tabres - 0.1, Tabres + 0.45));
  const pasa = su(tr(t, Taplicar - 0.25, Tproblema + 0.1));                 // la varita pasa por los labios
  const seco = mez(0.2, 0.8, su(tr(t, Tresecan - 0.1, Tresecan + 0.5))) * (1 - pasa), brilla = pasa;
  const delante = su(tr(t, Tespejo - 0.45, Tespejo + 0.2));
  // los labios en la penumbra, con la calle de noche detrás
  piel(g, t); labios(g, 540, 1150, 860, { seco, gloss: 0.8 * brilla, t });
  // la noche alrededor: oscuro, con las luces de la calle; la cara se ve en penumbra
  g.save(); g.globalAlpha = mez(0.8, 0.45, luz);
  const vg = g.createRadialGradient(540, 1150, 250, 540, 1150, 950); vg.addColorStop(0, "rgba(8,4,12,0.55)"); vg.addColorStop(1, "rgba(8,4,12,1)"); g.fillStyle = vg; g.fillRect(0, 0, 1080, 1920);
  g.restore();
  noche(g, t, 1, false);
  // la luz rosa sobre los labios
  if (luz > 0) { g.save(); g.globalCompositeOperation = "lighter"; const lg = g.createRadialGradient(540, 1150, 10, 540, 1150, 700); lg.addColorStop(0, `rgba(255,190,220,${0.3 * luz})`); lg.addColorStop(1, "rgba(255,120,180,0)"); g.fillStyle = lg; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  // con el gloss delante, lo de atrás se oscurece para que se vea el espejo
  if (delante > 0.01) { g.fillStyle = `rgba(8,4,12,${0.55 * delante})`; g.fillRect(0, 0, 1080, 1920); }
  // el gloss: sube a la derecha, se abre, se enciende; pasa delante y gira al espejo
  const sube = entra(tr(t, Tsalida, Tabres + 0.1));
  const giro = tr(t, Tespejo - 0.35, Tespejo + 0.05), ancho = Math.abs(Math.cos(giro * Math.PI)), cara = giro < 0.5 ? "marca" : "espejo";
  const gx = mez(mez(1300, 860, sube), 540, delante), gy = mez(mez(2400, 1250, sube), 1180, delante), esc = mez(0.95, 2.1, delante);
  const ang = mez(-0.18, 0, delante) + Math.sin(t * 1.6) * 0.03;
  if (sube > 0) {
    g.save(); g.translate(gx, gy); g.rotate(ang); g.scale(Math.max(0.03, ancho), 1);
    gloss(g, 0, 0, esc, { nombre: "innata", cara, abierto: abre * mez(0.6, 0.3, delante), luz: 0.6 * luz, t, colorTapa: "cromo" });
    g.restore();
  }
  // «espejo»: sus labios en el espejo del envase; «aplicar»: la varita pasa y quedan brillantes
  const mira = su(tr(t, Tespejo + 0.05, Tespejo + 0.4));
  if (mira > 0.01 && cara === "espejo") {
    const cs = Math.cos(ang), sn = Math.sin(ang), mw = 100 * esc, mh = 328 * esc, mcx = gx - sn * 12 * esc, mcy = gy + cs * 12 * esc;
    g.save(); g.translate(mcx, mcy); g.rotate(ang); g.beginPath(); g.rect(-mw / 2, -mh / 2, mw, mh); g.clip(); g.globalAlpha *= mira;
    g.translate(-540 * 0, 0); g.save(); g.translate(-540, -mh * 0.05 - 1150); piel(g, t); g.restore();
    const lw = mw * 3.0, ly = -mh * 0.2;
    labios(g, 0, ly, lw, { seco: 0.8 * (1 - pasa), t });
    if (pasa > 0) { g.save(); g.beginPath(); g.rect(-lw, -mh, lw * 0.5 + lw * pasa, 2 * mh); g.clip(); labios(g, 0, ly, lw, { seco: 0, gloss: 1, t }); g.restore(); }
    if (pasa > 0.01 && pasa < 0.99) tapa(g, -lw / 2 + lw * pasa, ly + lw * 0.06, mw / 380, -1.35, 0.5, t);
    g.globalCompositeOperation = "lighter"; g.fillStyle = "rgba(255,200,225,0.15)"; g.fillRect(-mw, -mh, 2 * mw, 2 * mh);
    g.restore();
    destello(g, mcx + 20, mcy - mh * 0.2, pulso(t, Tproblema + 0.25, 0.18), 240);
  }
  k.fogonazo(g, gx - 30, gy - 300 * esc, t - Tenciende, 1200, "255,170,215");
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,170,90", 0.15);
  marca(g);
}
