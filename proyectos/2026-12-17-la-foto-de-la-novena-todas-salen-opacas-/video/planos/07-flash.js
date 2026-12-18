// «Llega el flash, y su gloss, liso como un espejo, se lo devuelve en un punto de luz.»
// De vuelta en la sala: las tres en el visor, frente al pesebre. Una sola cámara:
// - «flash»: ¡flash! Las de los lados se apagan otra vez.
// - «gloss, liso como un espejo»: la cámara entra a sus labios: «liso».
// - «devuelve»: los rayos del flash bajan a sus labios y vuelven todos juntos hacia arriba.
// - «punto de luz»: estalla el punto de luz en sus labios: «un punto de luz».
import * as k from "#kit";
import { v } from "#voz";
import { destello } from "#piezas/gloss-luz.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca } from "../mundo.js";
import { grupo, GRUPO } from "./01-foto.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f7 = v.frase(7);
const T0 = f7.inicio, Tflash = f7.t("flash"), Tgloss = f7.t("gloss"), Tliso = f7.t("liso"), Tdevuelve = f7.t("devuelve"), Tpunto = f7.t("punto"), Tfin = v.frase(8).inicio;
export const desde = (vv) => vv.frase(7).inicio;
export const momentos = { flash: Tflash, liso: Tliso, devuelve: Tdevuelve, punto: Tpunto };

export function dibuja(g, t) {
  const foto = t >= Tflash + 0.05;
  const [lx, ly] = GRUPO[2];
  const acerca = su(tr(t, Tgloss - 0.2, Tliso + 0.4)), Z = mez(1, 3.2, acerca), cx = mez(540, lx, acerca), cy = mez(1100, ly - 10, acerca);
  vista(g, Z, cx, cy);
  grupo(g, t, su(tr(t, Tflash, Tflash + 0.5)), { cierra: foto ? 0 : undefined });
  if (foto) { g.save(); g.globalCompositeOperation = "screen"; g.fillStyle = "rgba(255,250,245,0.06)"; g.fillRect(-600, -600, 2280, 3120); g.restore(); }
  sinVista(g);
  const P = (x, y) => [(x - cx) * Z + 540, (y - cy) * Z + 960];
  const [bx, by] = P(lx, ly);
  // los rayos: bajan de arriba (la cámara) y vuelven juntos
  const baja = tr(t, Tdevuelve - 0.6, Tdevuelve), sube = tr(t, Tdevuelve, Tpunto);
  if (baja > 0 && sube < 1) {
    g.save(); g.lineCap = "round";
    for (let i = -3; i <= 3; i++) {
      const x0 = bx + i * 70, y0 = 380, xm = mez(x0, bx + i * 18, 1), ym = by - 10;
      const a = 1 - su(tr(t, Tpunto - 0.15, Tpunto));
      g.strokeStyle = `rgba(255,250,240,${0.85 * a})`; g.lineWidth = 7;
      g.beginPath(); g.moveTo(x0, y0); g.lineTo(mez(x0, xm, baja), mez(y0, ym, baja)); g.stroke();
      if (sube > 0) { g.strokeStyle = `rgba(255,220,240,${0.95 * a})`; g.lineWidth = 9; g.beginPath(); g.moveTo(xm, ym); g.lineTo(bx, mez(ym, 380, sube)); g.stroke(); }
    }
    g.restore();
  }
  const l = su(tr(t, Tliso - 0.1, Tliso + 0.25)) * (1 - su(tr(t, Tdevuelve - 0.3, Tdevuelve)));
  if (l > 0.01) k.pastilla(g, 540, 1560, "liso como un espejo", "", "255,214,240", l, 62);
  destello(g, bx + 30, by + 6, pulso(t, Tpunto + 0.05, 0.4), 620);
  const p = su(tr(t, Tpunto, Tpunto + 0.25)) * (1 - su(tr(t, Tfin - 0.3, Tfin - 0.05)));
  if (p > 0.01) k.pastilla(g, 540, 1560, "un punto de luz", "", "255,214,240", p, 66);
  // el visor (antes del flash)
  if (!foto) {
    g.save(); g.strokeStyle = "rgba(255,255,255,0.85)"; g.lineWidth = 7;
    for (const [x, y, dx, dy] of [[90, 680, 1, 1], [990, 680, -1, 1], [90, 1660, 1, -1], [990, 1660, -1, -1]]) { g.beginPath(); g.moveTo(x, y + 90 * dy); g.lineTo(x, y); g.lineTo(x + 90 * dx, y); g.stroke(); }
    g.fillStyle = `rgba(255,60,60,${0.5 + 0.5 * Math.sin(t * 8)})`; g.beginPath(); g.arc(130, 1720, 14, 0, Math.PI * 1.98); g.fill();
    g.restore();
  }
  k.fogonazo(g, 540, 900, t - Tflash, 2200, "255,255,255");
  const golpe = pulso(t, Tflash + 0.04, 0.16);
  if (golpe > 0.01) { g.save(); g.fillStyle = `rgba(255,255,255,${0.95 * golpe})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  velo(g, 0.45);
  marca(g);
}
