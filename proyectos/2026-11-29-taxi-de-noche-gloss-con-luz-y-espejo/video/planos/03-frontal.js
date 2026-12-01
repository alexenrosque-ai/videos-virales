// «Y la cámara frontal… mejor ni hablemos.»
// El celular (#piezas/celular.js), de frente: la cámara frontal la muestra desde abajo, oscura y con grano.
// - «cámara»: el celular sube y se queda; en la pantalla, su cara de abajo, con grano que hierve.
// - «hablemos»: el celular se baja y sale por abajo.
import * as k from "#kit";
import { v } from "#voz";
import { telefono, SW, SH } from "#piezas/celular.js";
import { chicaFrente } from "#piezas/chica-frente.js";
import { golpeLuz } from "#piezas/estudio.js";
import { interior, noche, velo, marca } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, sale, azar } = k;
const f4 = v.frase(4);
const T0 = f4.inicio, Tcamara = f4.t("camara"), Thablemos = f4.t("hablemos"), Tfin = v.frase(5).inicio;
export const desde = (vv) => vv.frase(4).inicio;
export const momentos = { sube: T0 + 0.1, baja: Thablemos };

// el grano de la cámara (una vez)
const GRANO = (() => { const c = k.lienzo(324, 648), x = c.getContext("2d"), a = azar(3);
  for (let i = 0; i < 26000; i++) { const v = Math.floor(a() * 255); x.fillStyle = `rgba(${v},${v},${v + 20},${0.25 + a() * 0.3})`; x.fillRect(a() * 324, a() * 648, 1.5, 1.5); }
  return k.fijar(c); })();

function pantalla(g, t) {
  g.fillStyle = "#0a0910"; g.fillRect(0, 0, SW, SH);
  // su cara desde abajo: barbilla y nariz grandes, los ojos lejos
  g.save(); g.translate(SW / 2, SH * 0.5); g.scale(1.25, 0.72); g.translate(-540, -1330);
  chicaFrente(g, t, { labial: ["#c4405e", "#93263f"] });
  g.restore();
  // oscura y azulada, con grano que hierve
  g.fillStyle = "rgba(10,14,40,0.55)"; g.fillRect(0, 0, SW, SH);
  g.save(); g.globalCompositeOperation = "screen"; g.globalAlpha = 0.5;
  const ox = Math.floor((t * 60) % 4) * 31, oy = Math.floor((t * 60) % 3) * 47;
  g.drawImage(GRANO, -ox, -oy, SW * 1.3, SH * 1.3); g.restore();
  // el botón del obturador y el marco de la selfie
  g.strokeStyle = "rgba(255,255,255,0.9)"; g.lineWidth = 8; g.beginPath(); g.arc(SW / 2, SH - 140, 56, 0, Math.PI * 2); g.stroke();
  g.fillStyle = "rgba(255,255,255,0.85)"; g.beginPath(); g.arc(SW / 2, SH - 140, 44, 0, Math.PI * 1.98); g.fill();
}

export function dibuja(g, t) {
  g.save(); g.translate(540, 960); g.scale(1.25, 1.25); g.translate(-540, -960);
  interior(g, t, 0.6, 0.4);
  g.restore();
  noche(g, 0.7);
  const sube = entra(tr(t, T0 - 0.05, T0 + 0.45)), baja = sale(tr(t, Thablemos, Tfin - 0.2));
  const y = mez(2400, 1140, sube) + baja * 1500, giro = mez(0.12, -0.03, sube) + 0.35 * baja;
  telefono(g, 540, y, 0.85, giro, (gg) => pantalla(gg, t), 0.6);
  velo(g, 0.45);
  golpeLuz(g, t, T0, "120,140,255", 0.18);
  marca(g);
}
