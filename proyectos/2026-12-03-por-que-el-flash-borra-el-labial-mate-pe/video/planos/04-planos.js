// «Y la luz de frente borra las sombras que le dan forma a tu boca: los labios salen planos.»
// Los labios gigantes, mate. Arriba, el foquito de la luz. Una sola cámara:
// - Al empezar, la luz llega de lado (arriba a la izquierda): sombras debajo del labio y en la comisura, y la boca tiene
//   relieve. «sombras»: unas flechitas las señalan.
// - «frente»: el foquito se mueve al centro (de frente). «borra»: las sombras se borran, todo queda parejo y pálido.
// - «planos»: la boca se aplana un poco: «plano».
import * as k from "#kit";
import { v } from "#voz";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { labios, piel, velo, marca, CX, CY } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f4 = v.frase(4);
const T0 = f4.inicio, Tfrente = f4.t("frente"), Tborra = f4.t("borra"), Tsombras = f4.t("sombras"), Tforma = f4.t("forma"), Tplanos = f4.t("planos"), Tfin = v.frase(5).inicio;
export const desde = (vv) => vv.frase(4).inicio;
export const momentos = { frente: Tfrente, borra: Tborra, planos: Tplanos };

export function dibuja(g, t) {
  const frente = su(tr(t, Tfrente - 0.2, Tfrente + 0.3)), borra = su(tr(t, Tsombras, Tforma + 0.4)), plano = su(tr(t, Tplanos - 0.15, Tplanos + 0.3));
  vista(g, 0.95, 540, 1000);
  piel(g, t, 1);
  g.save(); g.translate(CX, CY); g.scale(1, mez(1, 0.9, plano)); g.translate(-CX, -CY);
  labios(g, t, { glIzq: 0, glDer: 0, foco: 0.4 + 0.5 * frente, luz: 1 });
  // la luz de lado: sombras que dan relieve (abajo a la derecha, y la comisura); se borran con la luz de frente
  const sombra = 1 - borra;
  if (sombra > 0.01) {
    g.save(); g.globalCompositeOperation = "multiply";
    const s1 = g.createRadialGradient(CX + 160, CY + 300, 20, CX + 160, CY + 300, 420); s1.addColorStop(0, `rgba(120,50,45,${0.75 * sombra})`); s1.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = s1; g.fillRect(-400, -400, 1880, 2720);
    const s2 = g.createRadialGradient(CX + 380, CY - 40, 10, CX + 380, CY - 40, 260); s2.addColorStop(0, `rgba(90,30,40,${0.6 * sombra})`); s2.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = s2; g.fillRect(-400, -400, 1880, 2720);
    const s3 = g.createLinearGradient(CX - 400, 0, CX + 500, 0); s3.addColorStop(0, "rgba(255,255,255,0)"); s3.addColorStop(1, `rgba(110,40,50,${0.45 * sombra})`);
    g.fillStyle = s3; g.fillRect(-400, -400, 1880, 2720);
    g.restore();
  }
  // la luz de frente: lo aclara todo parejo
  if (borra > 0.01) { g.save(); g.globalCompositeOperation = "screen"; g.fillStyle = `rgba(230,205,200,${0.22 * borra})`; g.fillRect(-400, -400, 1880, 2720); g.restore(); }
  g.restore();
  sinVista(g);
  // las flechitas a las sombras
  const fl = su(tr(t, Tborra - 0.1, Tborra + 0.2)) * (1 - borra);
  if (fl > 0.01) {
    g.save(); g.strokeStyle = `rgba(255,255,255,${0.9 * fl})`; g.lineWidth = 7; g.lineCap = "round";
    for (const [x0, y0, x1, y1] of [[880, 1560, 760, 1400], [1000, 760, 920, 950]]) { g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); const a = Math.atan2(y1 - y0, x1 - x0); g.lineTo(x1 - 34 * Math.cos(a - 0.5), y1 - 34 * Math.sin(a - 0.5)); g.moveTo(x1, y1); g.lineTo(x1 - 34 * Math.cos(a + 0.5), y1 - 34 * Math.sin(a + 0.5)); g.stroke(); }
    g.restore();
    k.pastilla(g, 880, 1600, "sombras", "", "255,255,255", fl, 60);
  }
  // el foquito: de lado (arriba a la izquierda) a de frente (arriba al centro)
  const fx = mez(170, 540, frente), fy = mez(720, 640, frente);
  g.save(); g.fillStyle = "#1c1d22"; g.beginPath(); g.arc(fx, fy, 46, 0, Math.PI * 1.98); g.fill();
  g.fillStyle = "rgba(255,248,225,0.95)"; g.beginPath(); g.arc(fx, fy, 26, 0, Math.PI * 1.98); g.fill(); g.restore();
  k.brillo(g, fx, fy, 300, "255,250,230", 0.6 + 0.3 * pulso(t, Tfrente + 0.1, 0.2));
  const fz = su(tr(t, Tfrente, Tfrente + 0.25)) * (1 - su(tr(t, Tsombras, Tsombras + 0.2)));
  if (fz > 0.01) k.pastilla(g, 540, 770, "de frente", "", "255,250,230", fz, 56);
  const pl = su(tr(t, Tplanos - 0.1, Tplanos + 0.2));
  if (pl > 0.01) k.pastilla(g, 540, 1560, "plano", "", "255,255,255", pl, 72);
  velo(g, 0.45);
  golpeLuz(g, t, Tfrente, "255,255,240", 0.08);
  marca(g);
}
