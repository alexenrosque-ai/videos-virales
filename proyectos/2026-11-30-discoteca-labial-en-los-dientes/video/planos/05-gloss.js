// «Así que sacas tu lip gloss de Innata. Lo abres, y la tapa se enciende y le ilumina la sonrisa.
//  Lo giras, y en el envase, un espejo: ella misma lo comprueba.
//  Ni rastro de labial: dientes limpios y labios perfectos, en segundos.»
// De vuelta a la sonrisa del principio, a oscuras en la pista. Una sola cámara:
// - «sacas»: el gloss de Innata sube al cuadro, a la derecha; «Innata»: destello.
// - «abres»: la tapa sube; «enciende»: la luz rosa estalla y baña la sonrisa (se ve la mancha); la cámara se acerca.
// - «giras»: el gloss pasa delante, grande, y gira al espejo; «espejo»: en el espejo, la sonrisa con su mancha;
//   «comprueba»: el círculo rojo la marca en el reflejo.
// - «rastro»: la mancha se borra (en el reflejo y en la sonrisa); «dientes limpios»: destello en el diente;
//   «labios»: el gloss se aparta y los labios brillan; «segundos»: destello final, y reposa.
import * as k from "#kit";
import { v } from "#voz";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca, haces, sonrisa } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, pulso } = k;
const f5 = v.frase(5), f6 = v.frase(6), f7 = v.frase(7), f8 = v.frase(8);
const T0 = f5.inicio, Tsacas = f5.t("sacas"), Tinnata = f5.t("innata");
const Tabres = f6.t("abres"), Tenciende = f6.t("enciende"), Tilumina = f6.t("ilumina"), Tsonrisa = f6.t("sonrisa");
const Tgiras = f7.t("giras"), Tenvase = f7.t("envase"), Tespejo = f7.t("espejo"), Tcomprueba = f7.t("comprueba");
const Trastro = f8.t("rastro"), Tdientes = f8.t("dientes"), Tlimpios = f8.t("limpios"), Tlabios = f8.t("labios"), Tsegundos = f8.t("segundos");
export const desde = (vv) => vv.frase(5).inicio;
export const momentos = { saca: Tsacas, innata: Tinnata, abre: Tabres, enciende: Tenciende, gira: Tgiras, espejo: Tespejo, comprueba: Tcomprueba, borra: Trastro, limpios: Tlimpios, labios: Tlabios, segundos: Tsegundos };

export function dibuja(g, t) {
  const luz = su(tr(t, Tenciende - 0.06, Tenciende + 0.25)), abre = su(tr(t, Tabres - 0.1, Tabres + 0.45));
  const delante = su(tr(t, Tgiras - 0.3, Tenvase + 0.1));          // el gloss pasa delante, grande
  const aparta = su(tr(t, Tlabios - 0.35, Tlabios + 0.4));           // y se aparta para ver los labios
  const borra = su(tr(t, Trastro - 0.05, f8.t("labial") + 0.2));    // la mancha se va
  const brilla = su(tr(t, Tlabios - 0.1, Tlabios + 0.5));

  // la sonrisa: se acerca al encenderse la luz; se aleja un poco al final para verla entera
  const Z = mez(1.2, 1.5, su(tr(t, Tilumina - 0.2, Tsonrisa + 0.3))) * mez(1, 0.88, aparta);
  const sx = 540, sy = mez(1080, 1040, aparta);
  sonrisa(g, sx, sy, 1000 * Z, { mancha: 1 - borra, brillo: brilla, t });
  // la pista: el neón la tiñe a oscuras; la luz del gloss la devuelve a su color
  const oscura = mez(0.62, 0.12, luz) + 0.38 * delante * (1 - aparta);
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.45 * (1 - 0.7 * luz); const c = Math.sin(t * 2.2) * 0.5 + 0.5;
  g.fillStyle = `rgb(${Math.round(mez(255, 160, c))},${Math.round(mez(140, 120, c))},${Math.round(mez(220, 255, c))})`; g.fillRect(0, 0, 1080, 1920); g.restore();
  g.fillStyle = `rgba(6,2,10,${oscura})`; g.fillRect(0, 0, 1080, 1920);
  haces(g, t, mez(0.7, 0.3, luz));

  // el gloss: sube a la derecha, pasa delante y gira al espejo, y luego se aparta
  const sube = entra(tr(t, Tsacas - 0.25, Tsacas + 0.55));
  const giro = tr(t, Tgiras - 0.05, Tgiras + 0.5), ancho = Math.abs(Math.cos(giro * Math.PI)), cara = giro < 0.5 ? "marca" : "espejo";
  const acerca = su(tr(t, Tespejo - 0.5, Tespejo + 0.25));
  let gx = mez(mez(1250, 830, sube), 540, delante), gy = mez(mez(2500, 1240, sube), 1250, delante);
  let esc = mez(1.0, mez(1.6, 2.5, acerca), delante);
  gx = mez(gx, 880, aparta); gy = mez(gy, 1330, aparta); esc = mez(esc, 0.95, aparta);
  const ang = mez(mez(-0.16, 0, delante), -0.2, aparta) + Math.sin(t * 1.6) * 0.03;
  // la luz rosa del gloss sobre la sonrisa
  if (luz > 0) {
    const bx = mez(gx - 200, 540, delante), by = mez(gy - 250, 1040, delante);
    g.save(); g.globalCompositeOperation = "lighter"; const lg = g.createRadialGradient(bx, by, 10, bx, by, 900);
    lg.addColorStop(0, `rgba(255,190,220,${0.3 * luz})`); lg.addColorStop(0.45, `rgba(255,140,190,${0.14 * luz})`); lg.addColorStop(1, "rgba(255,120,180,0)");
    g.fillStyle = lg; g.fillRect(0, 0, 1080, 1920); g.restore();
  }
  if (sube > 0) {
    g.save(); g.translate(gx, gy); g.rotate(ang); g.scale(Math.max(0.03, ancho), 1);
    gloss(g, 0, 0, esc, { nombre: "innata", cara, abierto: abre * mez(0.6, 0.3, delante), luz: 0.6 * luz, t, colorTapa: "cromo" });
    g.restore();
  }
  destello(g, gx - 10, gy - 40, pulso(t, Tinnata + 0.15, 0.2), 260);

  // «espejo»: en el espejo del envase, la sonrisa (al revés, como en un espejo) con su mancha
  const mira = su(tr(t, Tespejo - 0.15, Tespejo + 0.3)) * (1 - aparta);
  if (mira > 0.01 && cara === "espejo") {
    const cs = Math.cos(ang), sn = Math.sin(ang);
    const mw = 100 * esc, mh = 328 * esc, mcx = gx - sn * 12 * esc, mcy = gy + cs * 12 * esc;
    g.save(); g.translate(mcx, mcy); g.rotate(ang);
    g.beginPath(); g.rect(-mw / 2, -mh / 2, mw, mh); g.clip(); g.globalAlpha *= mira;
    g.scale(-1, 1);
    sonrisa(g, 0, -mh * 0.05, mw * 2.6, { mancha: 1 - borra, brillo: brilla, t });
    g.fillStyle = "rgba(255,200,225,0.16)"; g.globalCompositeOperation = "lighter"; g.fillRect(-mw, -mh, 2 * mw, 2 * mh); g.globalCompositeOperation = "source-over";
    g.restore();
    // «comprueba»: el círculo rojo marca la mancha en el reflejo
    const m = su(tr(t, Tcomprueba - 0.1, Tcomprueba + 0.4)) * (1 - borra);
    if (m > 0.01) {
      const w = mw * 2.6, px = 88 / 1000 * w, py = -mh * 0.05 - 40 / 1000 * w;
      const ox = mcx + cs * px - sn * py, oy = mcy + sn * px + cs * py, r = 0.12 * w;
      g.save(); g.strokeStyle = "#ff2d4a"; g.lineWidth = 9; g.lineCap = "round"; g.shadowColor = "rgba(255,40,70,0.8)"; g.shadowBlur = 18; g.globalAlpha *= mira;
      g.beginPath(); g.ellipse(ox, oy, r, r * 0.8, -0.2, -Math.PI / 2, -Math.PI / 2 + Math.PI * 1.98 * m); g.stroke(); g.restore();
    }
    // «limpios»: el diente brilla en el reflejo
    const w = mw * 2.6;
    destello(g, mcx + cs * (88 / 1000 * w), mcy + (-mh * 0.05 - 40 / 1000 * w), pulso(t, Tlimpios + 0.05, 0.18), 220);
  }
  // «segundos»: los labios relucen
  destello(g, sx - 140 * Z * 0.88, sy + 205 * Z * 0.88, pulso(t, Tsegundos + 0.1, 0.2), 300);
  destello(g, sx + 190 * Z * 0.88, sy - 150 * Z * 0.88, pulso(t, Tsegundos + 0.25, 0.18), 220);

  // «enciende»: el estallido de luz rosa
  k.fogonazo(g, gx - 30, gy - 330 * esc, t - Tenciende, 1300, "255,170,215");
  const golpe = pulso(t, Tenciende + 0.06, 0.12);
  if (golpe > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,190,225,${0.3 * golpe})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,120,200", 0.16);
  marca(g);
}
