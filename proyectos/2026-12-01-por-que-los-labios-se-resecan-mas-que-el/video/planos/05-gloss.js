// «Por eso el lip gloss de Innata los hidrata y los cubre de brillo. Dura, para que no tengas que retocarte a cada
//  rato, y les da volumen.»
// Los labios secos, grandes. Una sola cámara:
// - «lip gloss»: el gloss de Innata entra desde la derecha; «Innata»: destello; se abre y sale la varita.
// - «hidrata»: la varita pasa por los labios de izquierda a derecha y, por donde pasa, quedan rosas, lisos y mojados.
// - «brillo»: destellos. «Dura»: un aro dorado da la vuelta a la boca. «volumen»: los labios se inflan un poco.
import * as k from "#kit";
import { v } from "#voz";
import { gloss, tapa, destello } from "#piezas/gloss-luz.js";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca, piel, labios } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, sale, pulso } = k;
const f5 = v.frase(5), f6 = v.frase(6);
const T0 = f5.inicio, Tgloss = f5.t("gloss"), Tinnata = f5.t("innata"), Thidrata = f5.t("hidrata"), Tcubre = f5.t("cubre"), Tbrillo = f5.t("brillo");
const Tdura = f6.t("dura"), Trato = f6.t("rato"), Tvolumen = f6.t("volumen"), Tfin = v.frase(7).inicio;
export const desde = (vv) => vv.frase(5).inicio;
export const momentos = { entra: Tgloss, innata: Tinnata, pasa: Thidrata, brillo: Tbrillo, dura: Tdura, volumen: Tvolumen };
const CX = 540, CY = 1120, W = 900;

export function dibuja(g, t) {
  const vol = su(tr(t, Tvolumen - 0.15, Tvolumen + 0.45));
  const w = W * (1 + 0.1 * vol);
  piel(g, t);
  // la pasada: por donde pasa la varita, los labios quedan brillantes
  const pasa = su(tr(t, Thidrata - 0.15, Tcubre + 0.25)), sx = mez(CX - w / 2 - 40, CX + w / 2 + 40, pasa);
  labios(g, CX, CY, w, { seco: 1, t });
  if (pasa > 0) { g.save(); g.beginPath(); g.rect(0, 0, sx, 1920); g.clip(); labios(g, CX, CY, w, { seco: 0, gloss: 1, t }); g.restore(); }
  // el gloss: entra por la derecha, se abre; la varita (con su tapa) pasa por los labios; luego vuelve y se va
  const llega = entra(tr(t, Tgloss - 0.3, Tgloss + 0.35)), vuelve = su(tr(t, Tcubre + 0.3, Tbrillo + 0.3)), sevaa = sale(tr(t, Tbrillo + 0.3, Tdura - 0.05));
  if (llega > 0 && sevaa < 1) {
    if (t < Thidrata - 0.15 || vuelve > 0) {
      const x = mez(1350, 860, llega) + sevaa * 500, y = 1150 + 40 * Math.sin(t * 1.4);
      g.save(); g.translate(x, y); g.rotate(-0.12);
      gloss(g, 0, 0, 0.95, { nombre: "innata", cara: "marca", abierto: 0.6 * su(tr(t, Tinnata, Thidrata - 0.2)) * (1 - vuelve), t, colorTapa: "cromo" });
      g.restore();
    } else {
      // la varita, de lado, pasando por los labios
      tapa(g, sx, CY + 60, 0.95, -1.35, 0, t);
    }
  }
  destello(g, mez(1350, 860, llega) - 10, 1100, pulso(t, Tinnata + 0.15, 0.2), 260);
  for (const [dx, dy, dt] of [[-180, 100, 0], [170, 100, 0.12], [-210, -90, 0.24], [210, -90, 0.3]]) destello(g, CX + dx, CY + dy, pulso(t, Tbrillo + 0.1 + dt, 0.2), 220);
  // «Dura»: el aro dorado
  const aro = su(tr(t, Tdura - 0.1, Trato)), apaga = 1 - su(tr(t, Trato + 0.1, Tvolumen - 0.1));
  if (aro > 0.03 && apaga > 0.01) {
    const a0 = -Math.PI / 2, a1 = a0 + Math.PI * 1.98 * aro, rx = w * 0.56, ry = w * 0.3;
    g.save(); g.globalAlpha *= apaga; g.globalCompositeOperation = "lighter"; g.strokeStyle = "rgba(255,214,130,0.95)"; g.lineWidth = 7; g.lineCap = "round"; g.shadowColor = "rgba(255,200,110,0.9)"; g.shadowBlur = 18;
    g.beginPath(); g.ellipse(CX, CY + 20, rx, ry, 0, a0, a1); g.stroke();
    k.brillo(g, CX + rx * Math.cos(a1), CY + 20 + ry * Math.sin(a1), 90, "255,220,150", 0.9);
    g.restore();
  }
  destello(g, CX + 150, CY + 110, pulso(t, Tvolumen + 0.35, 0.2), 320);
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,180,210", 0.12);
  marca(g);
}
