// «No te da un brillo nuevo: resalta el tuyo.»
// Ella de frente, sobre la oscuridad rosa; la cámara se aleja de la boca a la cara entera.
// - «brillo nuevo»: unos brillitos de fuera llegan hacia ella… y se apagan antes de tocarla.
// - «resalta»: una luz cálida le sale de dentro, de la cara hacia afuera; «tuyo»: destello en los labios.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { destello } from "#piezas/gloss-luz.js";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { velo, marca, oscuridad } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, pulso, azar } = k;
const f10 = v.frase(10);
const T0 = f10.inicio, Tnuevo = f10.t("nuevo"), Tresalta = f10.t("resalta"), Ttuyo = f10.t("tuyo"), Tfin = v.frase(11).inicio;
export const desde = (vv) => vv.frase(10).inicio;
export const momentos = { nuevo: Tnuevo, resalta: Tresalta, tuyo: Ttuyo };
const az = azar(4);
const CHISPAS = Array.from({ length: 14 }, () => ({ a: az() * Math.PI * 2, d: 0.7 + az() * 0.3 }));

export function dibuja(g, t) {
  const aleja = su(tr(t, T0, Tresalta + 0.4));
  const Z = mez(2.0, 1.05, aleja), cy = mez(1260, 1080, aleja);
  const brilla = su(tr(t, Tresalta - 0.1, Ttuyo + 0.2));
  oscuridad(g, t, 0.4 + 0.3 * brilla, 540, 1050);
  vista(g, Z, 540, cy);
  chicaFrente(g, t, { gloss: 1, cierra: pulso(t, Ttuyo + 0.25, 0.07) });
  sinVista(g);
  // la luz que le sale de dentro
  if (brilla > 0) { g.save(); g.globalCompositeOperation = "lighter"; const fy = (1050 - cy) * Z + 960; const lg = g.createRadialGradient(540, fy, 50, 540, fy, mez(200, 900, brilla)); lg.addColorStop(0, `rgba(255,225,170,${0.26 * brilla})`); lg.addColorStop(1, "rgba(255,200,150,0)"); g.fillStyle = lg; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  // los brillitos de fuera: llegan y se apagan antes de tocarla
  const u = tr(t, T0 + 0.1, Tnuevo + 0.5);
  if (u > 0 && u < 1) {
    g.save(); g.globalCompositeOperation = "lighter";
    for (const c of CHISPAS) { const r = mez(900, 380, entra(u)) * c.d, x = 540 + Math.cos(c.a) * r, y = 1000 + Math.sin(c.a) * r * 1.3, al = Math.sin(u * Math.PI) * (1 - u); k.brillo(g, x, y, 60, "255,240,255", al); }
    g.restore();
  }
  destello(g, 520, (1318 - cy) * Z + 960, pulso(t, Ttuyo + 0.15, 0.2), 320);
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,210,200", 0.12);
  marca(g);
}
