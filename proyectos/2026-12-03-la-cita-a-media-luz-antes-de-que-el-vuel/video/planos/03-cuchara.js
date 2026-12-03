// «La cámara del celular la ve toda oscura, y en la cuchara sale al revés.»
// Sobre la mesa, a la luz de la vela. Una sola cámara:
// - «cámara del celular»: el celular sube a cuadro en cámara frontal; en la pantalla, su cara casi negra, con grano.
// - «oscura»: aún más oscura; un «?» rebota en la pantalla.
// - «cuchara»: el celular sale por la izquierda y entra una cuchara grande; en su cuenco, su cara pequeñita…
// - «al revés»: …que da la vuelta y queda cabeza abajo.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { telefono, SW, SH } from "#piezas/celular.js";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca, restaurante, mesa, luzVela, cuchara } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, sale, azar } = k;
const f3 = v.frase(3);
const T0 = f3.inicio, Tcamara = f3.t("camara"), Toscura = f3.t("oscura"), Tcuchara = f3.t("cuchara"), Treves = f3.t("reves"), Tfin = v.frase(4).inicio;
export const desde = (vv) => vv.frase(3).inicio;
export const momentos = { celular: Tcamara, oscura: Toscura, cuchara: Tcuchara, reves: Treves };
const az = azar(19);
const GRANO = Array.from({ length: 260 }, () => [az() * SW, az() * SH, 1 + az() * 3]);

export function dibuja(g, t) {
  restaurante(g, t, 0.7);
  mesa(g, 1150);
  luzVela(g, 1000, 1000, t, 0.9, 900);
  // el celular: entra por abajo, sale por la izquierda en «cuchara»
  const entraC = entra(tr(t, T0 - 0.05, Tcamara + 0.2)), saleC = sale(tr(t, Tcuchara - 0.35, Tcuchara + 0.15));
  const oscura = su(tr(t, Toscura - 0.15, Toscura + 0.35));
  if (saleC < 1) {
    telefono(g, mez(540, -620, saleC), mez(2700, 960, entraC), 0.95, mez(0.04, -0.2, saleC), (p) => {
      p.save(); p.scale(SW / 1080, SW / 1080); p.translate(0, (SH * 1080 / SW - 1920) / 2);
      p.fillStyle = "#120806"; p.fillRect(0, -200, 1080, 2400);
      chicaFrente(p, t, {});
      p.restore();
      p.fillStyle = `rgba(4,2,2,${mez(0.8, 0.92, oscura)})`; p.fillRect(0, 0, SW, SH);
      p.save(); p.globalCompositeOperation = "lighter"; const fr = Math.floor(t * 15);
      for (let i = 0; i < GRANO.length; i++) { const [x, y, r] = GRANO[(i + fr * 37) % GRANO.length]; p.fillStyle = `rgba(120,90,80,${0.15 + 0.1 * ((i * 7 + fr) % 3)})`; p.fillRect(x, y, r, r); }
      p.restore();
      const q = su(tr(t, Toscura, Toscura + 0.3));
      if (q > 0.01) { p.save(); p.globalAlpha = q; p.fillStyle = "#ffffff"; p.font = "800 240px Figtree"; p.textAlign = "center"; p.fillText("?", SW / 2, SH / 2 + 80 - 40 * Math.abs(Math.sin((t - Toscura) * 6)) * (1 - q * 0.5)); p.restore(); }
    });
  }
  // la cuchara: entra por la derecha; su cara, pequeña en el cuenco, da la vuelta en «al revés»
  const entraK = entra(tr(t, Tcuchara - 0.3, Tcuchara + 0.35));
  if (entraK > 0) {
    const vuelta = su(tr(t, Treves - 0.3, Treves + 0.2));
    cuchara(g, mez(1500, 540, entraK), 1000, 1.55, mez(0.5, 0.12, entraK), (c) => {
      c.save(); c.rotate(Math.PI * vuelta); c.scale(0.24, 0.3); c.translate(-540, -1060);
      chicaFrente(c, t, {});
      c.restore();
      const og = c.createRadialGradient(0, 0, 40, 0, 0, 200); og.addColorStop(0, "rgba(40,20,14,0.15)"); og.addColorStop(1, "rgba(20,10,8,0.75)");
      c.fillStyle = og; c.fillRect(-160, -220, 320, 440);
      c.save(); c.globalCompositeOperation = "multiply"; c.fillStyle = "rgb(255,170,110)"; c.fillRect(-160, -220, 320, 440); c.restore();
    });
    const r = su(tr(t, Treves, Treves + 0.3));
    if (r > 0.01) k.pastilla(g, 540, 1500, "al revés", "", "255,214,140", r, 80);
  }
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,170,90", 0.12);
  marca(g);
}
