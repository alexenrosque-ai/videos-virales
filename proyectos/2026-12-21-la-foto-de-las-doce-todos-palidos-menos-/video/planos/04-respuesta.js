// «Porque el flash hace brillar el gloss, mija. Yo me preparé.»
// Corta a la mamá, de frente, en primer plano, con la sala desenfocada detrás. Una sola cámara que entra a sus labios:
// - «flash»: un fogonazo arriba y los rayos del flash bajan a sus labios. «brillar»: rebotan juntos hacia arriba y
//   estalla el punto de luz. «gloss»: «el gloss».
// - «preparé»: otro destello y «yo me preparé».
// «Me guiñó el ojo, y en la mano, su lip gloss de Innata.» (sigue el mismo plano, sin cortar)
// - «guiñó»: guiña el ojo derecho y la cámara se aleja un poco. «mano»: sube su mano con el gloss de Innata, abierto y
//   encendido, junto a la cara. «Innata»: un destello en el gloss.
import * as k from "#kit";
import { v } from "#voz";
import { createCanvas } from "@napi-rs/canvas";
import { destello } from "#piezas/gloss-luz.js";
import { velo, marca, sala, mama, guino, manoGloss } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f6 = v.frase(6);
const T0 = f6.inicio, Tflash = f6.t("flash"), Tbrillar = f6.t("brillar"), Tgloss = f6.t("gloss"), Tprepare = f6.t("preparé"), Tfin = v.frase(7).inicio;
const f7 = v.frase(7), Tguino = f7.t("guiñó"), Tmano = f7.t("mano"), Tinnata = f7.t("innata"), Tfin7 = v.frase(8).inicio;
export const desde = (vv) => vv.frase(6).inicio;
export const momentos = { flash: Tflash, brillar: Tbrillar, gloss: Tgloss, prepare: Tprepare, guino: Tguino, mano: Tmano, innata: Tinnata };

const fondo = createCanvas(1080, 1920);
export function dibuja(g, t) {
  const f = fondo.getContext("2d"); f.setTransform(1.4, 0, 0, 1.4, -500, -300); sala(f, t, { luz: 0.8 });
  g.save(); g.filter = "blur(14px)"; g.drawImage(fondo, 0, 0); g.restore();
  g.fillStyle = "rgba(10,4,6,0.25)"; g.fillRect(0, 0, 1080, 1920);
  // la cámara entra a sus labios
  const aleja = su(tr(t, Tguino - 0.1, Tmano + 0.4)), mx = mez(540, 420, aleja);
  const Z = mez(mez(0.95, 1.25, su(tr(t, T0, Tgloss + 0.4))), 0.95, aleja), cy = mez(mez(1060, 1220, su(tr(t, T0, Tgloss + 0.4))), 1120, aleja);
  g.save(); g.translate(540, 960); g.scale(Z, Z); g.translate(-540, -cy);
  g.save(); g.translate(mx - 540, 0);
  mama(g, t, 540, 1295, 1, { cierra: pulso(t, T0 + 0.5, 0.12) + pulso(t, Tprepare + 0.25, 0.14) });
  guino(g, pulso(t, Tguino + 0.2, 0.55));
  g.restore();
  // su mano con el gloss, que sube junto a la cara
  const subeG = k.entra(tr(t, Tmano - 0.25, Tmano + 0.5));
  if (subeG > 0.001) manoGloss(g, t, mez(1250, 860, subeG) + mx - 540, mez(2200, 1180, subeG), 1, mez(0.5, 0.08, subeG));
  g.restore();
  const bx = 540, by = (1295 - cy) * Z + 960;
  // los rayos del flash: bajan de arriba y vuelven juntos
  const baja = tr(t, Tflash - 0.05, Tbrillar), sube = tr(t, Tbrillar, Tbrillar + 0.35);
  const a = 1 - su(tr(t, Tgloss, Tgloss + 0.3));
  if (baja > 0 && a > 0.01) {
    g.save(); g.lineCap = "round";
    for (let i = -3; i <= 3; i++) {
      const x0 = bx + i * 130, y0 = 120, xm = bx + i * 30, ym = by - 10;
      g.strokeStyle = `rgba(255,250,240,${0.85 * a})`; g.lineWidth = 8;
      g.beginPath(); g.moveTo(x0, y0); g.lineTo(mez(x0, xm, su(baja)), mez(y0, ym, su(baja))); g.stroke();
      if (sube > 0) { g.strokeStyle = `rgba(255,220,240,${0.95 * a})`; g.lineWidth = 10; g.beginPath(); g.moveTo(xm, ym); g.lineTo(bx, mez(ym, 120, su(sube))); g.stroke(); }
    }
    g.restore();
  }
  k.fogonazo(g, 540, 60, t - Tflash, 1200, "255,255,255");
  destello(g, bx + 40, by - 4, pulso(t, Tbrillar + 0.3, 0.4), 640);
  destello(g, bx - 60, by, pulso(t, Tprepare + 0.15, 0.35), 420);
  const gl = su(tr(t, Tgloss - 0.1, Tgloss + 0.25)) * (1 - su(tr(t, Tprepare - 0.3, Tprepare - 0.05)));
  if (gl > 0.01) k.pastilla(g, 540, 1660, "el gloss", "", "255,170,215", gl, 74);
  const p = su(tr(t, Tprepare - 0.05, Tprepare + 0.25)) * (1 - su(tr(t, Tfin - 0.25, Tfin - 0.05)));
  if (p > 0.01) k.pastilla(g, 540, 1660, "yo me preparé", "", "255,214,140", p, 74);
  // el destello en el gloss en «Innata»
  const gx = (860 + mx - 540 - 540) * Z + 540, gy = (1180 - 60 - cy) * Z + 960;
  destello(g, gx, gy, pulso(t, Tinnata + 0.1, 0.35), 380);
  velo(g, 0.45);
  marca(g);
}
