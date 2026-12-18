// «Ya vimos que sin luz no hay color, y que un espejo te devuelve la luz entera.»
// Lo de las partes 1 y 2, en una sola cámara que viaja a la derecha:
// - «sin luz no hay color»: sus labios de cerca, a oscuras y grises; «color»: se enciende una luz y vuelve el rosa.
// - «espejo»: la cámara se va a un espejo; los rayos de luz llegan y «devuelve»: rebotan todos juntos: «la luz entera».
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca } from "../mundo.js";
import { oscuro } from "./01-tapa.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f2 = v.frase(2);
const T0 = f2.inicio, Tsin = f2.t("sin"), Tcolor = f2.t("color"), Tyque = f2.t("que", 2), Tespejo = f2.t("espejo"), Tdevuelve = f2.t("devuelve"), Tentera = f2.t("entera"), Tfin = v.frase(3).inicio;
export const desde = (vv) => vv.frase(2).inicio;
export const momentos = { color: Tcolor, espejo: Tespejo, devuelve: Tdevuelve, entera: Tentera };
const MX = 1700, MY = 1150;

export function dibuja(g, t) {
  const viaja = su(tr(t, Tyque - 0.2, Tespejo + 0.1));
  const Z = mez(2.3, 1.1, viaja), cx = mez(540, MX, viaja), cy = mez(1280, MY, viaja);
  vista(g, Z, cx, cy);
  oscuro(g);
  chicaFrente(g, t, { cierra: pulso(t, T0 + 0.5, 0.1) });
  // el espejo: marco dorado, la luna plateada con su reflejo
  g.fillStyle = "#b89458"; k.redondo(g, MX - 230, MY - 400, 460, 800, 40); g.fill();
  const lu = g.createLinearGradient(MX - 200, MY - 370, MX + 200, MY + 370); lu.addColorStop(0, "#e9eef2"); lu.addColorStop(0.45, "#aeb8c2"); lu.addColorStop(0.55, "#d6dde4"); lu.addColorStop(1, "#8d98a4");
  g.fillStyle = lu; k.redondo(g, MX - 200, MY - 370, 400, 740, 30); g.fill();
  g.fillStyle = "rgba(255,255,255,0.35)"; g.save(); g.beginPath(); g.moveTo(MX - 150, MY - 370); g.lineTo(MX - 60, MY - 370); g.lineTo(MX - 200, MY + 60); g.lineTo(MX - 200, MY - 220); g.closePath(); g.fill(); g.restore();
  // los rayos: llegan desde la izquierda y vuelven juntos
  const llega = tr(t, Tespejo - 0.2, Tdevuelve), vuelve = tr(t, Tdevuelve, Tentera + 0.2);
  if (llega > 0) {
    g.save(); g.lineCap = "round";
    for (let i = -2; i <= 2; i++) {
      const y0 = MY - 420 + i * 40, x0 = MX - 520, xe = MX - 205, ye = MY + i * 70;
      g.strokeStyle = "rgba(255,240,200,0.9)"; g.lineWidth = 10;
      g.beginPath(); g.moveTo(x0, y0); g.lineTo(mez(x0, xe, llega), mez(y0, ye, llega)); g.stroke();
      if (vuelve > 0) { g.strokeStyle = "rgba(255,250,230,1)"; g.lineWidth = 12; g.beginPath(); g.moveTo(xe, ye); g.lineTo(mez(xe, x0, vuelve), mez(ye, ye * 2 - y0, vuelve)); g.stroke(); }
    }
    g.restore();
  }
  sinVista(g);
  // sin luz: todo gris; con luz, vuelve el color
  const color = su(tr(t, Tcolor - 0.15, Tcolor + 0.25));
  if (color < 0.99) {
    g.save(); g.globalCompositeOperation = "saturation"; g.fillStyle = `rgba(128,128,128,${1 - color})`; g.fillRect(0, 0, 1080, 1920);
    g.globalCompositeOperation = "source-over"; g.fillStyle = `rgba(4,2,8,${0.55 * (1 - color)})`; g.fillRect(0, 0, 1080, 1920); g.restore();
  }
  const golpe = pulso(t, Tcolor + 0.05, 0.15);
  if (golpe > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,220,200,${0.25 * golpe})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  const a = su(tr(t, Tsin - 0.1, Tsin + 0.2)) * (1 - su(tr(t, Tcolor - 0.1, Tcolor + 0.1)));
  if (a > 0.01) k.pastilla(g, 540, 1560, "sin luz", "", "220,220,220", a, 66);
  const b = su(tr(t, Tcolor, Tcolor + 0.2)) * (1 - su(tr(t, Tyque - 0.2, Tyque)));
  if (b > 0.01) k.pastilla(g, 540, 1560, "color", "", "255,170,215", b, 66);
  const e = su(tr(t, Tentera - 0.1, Tentera + 0.2)) * (1 - su(tr(t, Tfin - 0.3, Tfin - 0.05)));
  if (e > 0.01) k.pastilla(g, 540, 1600, "la luz entera", "", "255,240,200", e, 66);
  velo(g, 0.45);
  marca(g);
}
