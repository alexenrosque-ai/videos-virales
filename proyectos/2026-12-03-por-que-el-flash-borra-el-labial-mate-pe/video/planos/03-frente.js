// «El flash es una luz fuerte que llega de frente, justo desde la cámara.»
// De lado: a la izquierda el celular que le toma la foto; a la derecha ella, de perfil, mirando al celular.
// - «flash»: el flash se enciende en el celular. «fuerte»: un haz blanco ancho y brillante.
// - «de frente»: el haz viaja recto y le da de lleno en la cara; su cara se pone blanca y plana.
// - «desde la cámara»: un aro marca el flash, pegado a la lente.
import * as k from "#kit";
import { v } from "#voz";
import { chica } from "#piezas/chica-perfil.js";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, pulso } = k;
const f3 = v.frase(3);
const T0 = f3.inicio, Tflash = f3.t("flash"), Tfuerte = f3.t("fuerte"), Tfrente = f3.t("frente"), Tcamara = f3.t("camara"), Tfin = v.frase(4).inicio;
export const desde = (vv) => vv.frase(3).inicio;
export const momentos = { flash: Tflash, frente: Tfrente, camara: Tcamara };

export function dibuja(g, t) {
  const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#1a0f22"); bg.addColorStop(1, "#08050c");
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  const llega = entra(tr(t, Tfuerte - 0.1, Tfrente + 0.2)), on = su(tr(t, Tflash - 0.05, Tflash + 0.15));
  // ella, de perfil, a la derecha
  chica(g, 800, 1050, 0.95, { t, luz: "255,255,255", luzAl: 0.85 * llega, pelo: 0.3 });
  // el celular, de lado, a la izquierda, con la lente y el flash mirando a la derecha
  const cx = 150, cy = 980;
  g.save(); g.fillStyle = "#2a2c33"; k.redondo(g, cx - 30, cy - 260, 60, 520, 20); g.fill();
  g.fillStyle = "#555a63"; k.redondo(g, cx + 24, cy - 200, 26, 70, 8); g.fill();
  g.fillStyle = "#0b0c0f"; g.beginPath(); g.arc(cx + 40, cy - 180, 10, 0, Math.PI * 1.98); g.fill();
  g.fillStyle = `rgba(255,250,220,${0.3 + 0.7 * on})`; g.beginPath(); g.arc(cx + 40, cy - 150, 9, 0, Math.PI * 1.98); g.fill(); g.restore();
  // el haz: sale del flash y va recto hasta su cara
  if (on > 0.01) {
    const x1 = mez(cx + 50, 900, llega);
    g.save(); g.globalCompositeOperation = "lighter";
    const hg = g.createLinearGradient(cx + 40, 0, x1, 0); hg.addColorStop(0, `rgba(255,255,250,${0.75 * on})`); hg.addColorStop(1, `rgba(255,255,250,${0.3 * on})`);
    g.fillStyle = hg; g.beginPath(); g.moveTo(cx + 40, cy - 165); g.lineTo(x1, cy - 165 - 190 * (x1 - cx) / 800); g.lineTo(x1, cy - 135 + 190 * (x1 - cx) / 800); g.lineTo(cx + 40, cy - 135); g.closePath(); g.fill();
    g.restore();
    k.brillo(g, cx + 40, cy - 150, 380, "255,255,250", on);
  }
  // «de frente»: la flecha recta
  const fr = su(tr(t, Tfrente - 0.1, Tfrente + 0.3));
  if (fr > 0.01) k.pastilla(g, 470, 1420, "de frente →", "", "255,255,255", fr, 72);
  // «desde la cámara»: el aro en el flash
  const aro = su(tr(t, Tcamara - 0.15, Tcamara + 0.25));
  if (aro > 0.01) { g.save(); g.strokeStyle = `rgba(255,214,140,${aro})`; g.lineWidth = 6; g.beginPath(); g.arc(cx + 40, cy - 165, 60 + 20 * (1 - aro), 0, Math.PI * 1.98); g.stroke(); g.restore(); }
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,255,255", 0.12);
  marca(g);
}
