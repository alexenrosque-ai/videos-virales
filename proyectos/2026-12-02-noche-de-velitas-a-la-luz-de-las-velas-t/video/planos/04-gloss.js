// «Por eso ella saca su lip gloss de Innata. Lo abre, y la luz de la tapa le ilumina los labios, aunque alrededor
//  todo sea amarillo.»
// Ella de frente, a la luz de las velitas (todo naranja), con velas delante, abajo. Una sola cámara:
// - «saca»: el gloss de Innata sube junto a su cara; «Innata»: destello.
// - «abre»: la tapa sube; la luz de la tapa se enciende; «ilumina los labios»: sus labios recuperan su rosa de verdad
//   (solo ellos), y la cámara se acerca a la boca.
// - «alrededor todo sea amarillo»: las velas siguen tiñendo todo lo demás de naranja.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { velo, marca, vela } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, pulso } = k;
const f4 = v.frase(4), f5 = v.frase(5);
const T0 = f4.inicio, Tsaca = f4.t("saca"), Tinnata = f4.t("innata"), Tabre = f5.t("abre"), Tluz = f5.t("luz"), Tilumina = f5.t("ilumina"), Tlabios = f5.t("labios"), Talrededor = f5.t("alrededor"), Tamarillo = f5.t("amarillo"), Tfin = v.frase(6).inicio;
export const desde = (vv) => vv.frase(4).inicio;
export const momentos = { saca: Tsaca, innata: Tinnata, abre: Tabre, enciende: Tluz, labios: Tlabios };
const LAB = ["#c45a78", "#9c3655"];

export function dibuja(g, t) {
  const luz = su(tr(t, Tluz - 0.1, Tluz + 0.3)), abre = su(tr(t, Tabre - 0.1, Tabre + 0.4)), rosa = su(tr(t, Tilumina - 0.1, Tlabios + 0.2));
  const acerca = su(tr(t, Tilumina - 0.2, Tlabios + 0.4)) * (1 - 0.4 * su(tr(t, Talrededor - 0.2, Tamarillo + 0.3)));
  const Z = mez(1.0, 1.5, acerca), cx = mez(540, 570, acerca), cy = mez(1060, 1240, acerca);
  g.fillStyle = "#120806"; g.fillRect(0, 0, 1080, 1920);
  vista(g, Z, cx, cy);
  chicaFrente(g, t, { labial: LAB });
  sinVista(g);
  // la luz de las velas: todo naranja, que tiembla
  const ti = 0.9 + 0.1 * Math.sin(t * 11) + 0.05 * Math.sin(t * 27);
  g.save(); g.globalCompositeOperation = "multiply"; g.fillStyle = `rgb(255,${Math.round(170 * ti)},${Math.round(90 * ti)})`; g.fillRect(0, 0, 1080, 1920); g.restore();
  // «ilumina los labios»: solo la boca recupera su rosa de verdad
  const P = (x, y) => [(x - cx) * Z + 540, (y - cy) * Z + 960];
  const [bx, by] = P(540, 1300);
  if (rosa > 0.01) {
    g.save(); g.beginPath(); g.ellipse(bx, by, 100 * Z, 36 * Z, 0, 0, Math.PI * 1.98); g.clip(); g.globalAlpha = rosa;
    vista(g, Z, cx, cy); chicaFrente(g, t, { labial: ["#e0558f", "#b8336b"], gloss: 1 }); sinVista(g); g.restore();
    g.save(); g.globalCompositeOperation = "lighter"; const lg = g.createRadialGradient(bx, by, 10, bx, by, 260 * Z); lg.addColorStop(0, `rgba(255,170,215,${0.28 * rosa})`); lg.addColorStop(1, "rgba(255,120,180,0)"); g.fillStyle = lg; g.fillRect(0, 0, 1080, 1920); g.restore();
  }
  // las velitas delante, abajo
  for (const [x, s, n] of [[90, 1.25, 1], [250, 0.95, 2], [860, 1.05, 3], [1010, 1.3, 4]]) vela(g, x, 1920 + 40 - 120 * (1 - Z + 1) * 0.5, s * Z, t, n, 0.9);
  // el gloss: sube junto a su cara, se abre, se enciende
  const sube = entra(tr(t, Tsaca - 0.25, Tsaca + 0.45));
  const gx = mez(1300, 860, sube) + (Z - 1) * 130, gy = mez(2400, 1250, sube) + (Z - 1) * 120;
  if (sube > 0) { g.save(); g.translate(gx, gy); g.rotate(-0.16 + Math.sin(t * 1.5) * 0.03); gloss(g, 0, 0, 0.95 * Math.min(Z, 1.25), { nombre: "innata", cara: "marca", abierto: 0.65 * abre, luz: 0.7 * luz, t, colorTapa: "cromo" }); g.restore(); }
  destello(g, gx - 10, gy - 40, pulso(t, Tinnata + 0.15, 0.2), 260);
  destello(g, bx, by, pulso(t, Tlabios + 0.3, 0.2), 300);
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,180,110", 0.12);
  marca(g);
}
