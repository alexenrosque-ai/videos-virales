// «Pero ella no se preocupa: saca su lip gloss de Innata. Lo abre, y la tapa se enciende y le ilumina los labios.
//  Y en el envase, su espejo.»
// De vuelta al asiento de atrás, a oscuras. Una sola cámara:
// - «preocupa»: ella, tranquila, parpadea. «saca»: el gloss de Innata sube al cuadro junto a su cara; «Innata»: destello.
// - «abre»: la tapa sube; «enciende»: la luz rosa se enciende y le ilumina los labios; la cámara se acerca a la boca.
// - «envase»: el gloss pasa delante, grande, y gira; «espejo»: en su espejo, sus labios.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { interior, farolas, noche, velo, marca } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, pulso } = k;
const f5 = v.frase(5), f6 = v.frase(6), f7 = v.frase(7);
const T0 = f5.inicio, Tpreocupa = f5.t("preocupa"), Tsaca = f5.t("saca"), Tinnata = f5.t("innata"), Tabre = f6.t("abre"), Tenciende = f6.t("enciende"), Tilumina = f6.t("ilumina"), Tenvase = f7.t("envase"), Tespejo = f7.t("espejo"), Tfin = v.frase(8).inicio;
export const desde = (vv) => vv.frase(5).inicio;
export const momentos = { saca: Tsaca, innata: Tinnata, abre: Tabre, enciende: Tenciende, gira: Tenvase, espejo: Tespejo };
const ROJO = ["#c4405e", "#93263f"];

export function dibuja(g, t) {
  const luz = su(tr(t, Tenciende - 0.1, Tenciende + 0.3)), abre = su(tr(t, Tabre - 0.1, Tabre + 0.45));
  const acerca = su(tr(t, Tenciende, Tilumina + 0.3));
  const Z = mez(1.0, 1.45, acerca), cx = mez(540, 600, acerca), cy = mez(1060, 1220, acerca);
  vista(g, Z, cx, cy);
  interior(g, t, 1, 0.5);
  chicaFrente(g, t, { labial: ROJO, cierra: pulso(t, Tpreocupa + 0.3, 0.08) });
  sinVista(g);
  noche(g, mez(0.62, 0.3, luz));
  farolas(g, t, 0.35 * (1 - luz));
  // la luz rosa del gloss sobre sus labios
  const P = (x, y) => [(x - cx) * Z + 540, (y - cy) * Z + 960];
  const [bx, by] = P(540, 1295);
  if (luz > 0) { g.save(); g.globalCompositeOperation = "lighter"; const lg = g.createRadialGradient(bx, by, 10, bx, by, 520 * Z); lg.addColorStop(0, `rgba(255,190,220,${0.32 * luz})`); lg.addColorStop(0.4, `rgba(255,140,190,${0.15 * luz})`); lg.addColorStop(1, "rgba(255,120,180,0)"); g.fillStyle = lg; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  // el gloss: sube junto a su cara; en «envase» pasa delante, grande, y gira al espejo
  const sube = entra(tr(t, Tsaca - 0.2, Tsaca + 0.5));
  const delante = su(tr(t, Tenvase - 0.35, Tenvase + 0.3));
  const giro = tr(t, Tespejo - 0.45, Tespejo - 0.05), ancho = Math.abs(Math.cos(giro * Math.PI)), cara = giro < 0.5 ? "marca" : "espejo";
  const gx = mez(mez(1300, 860, sube), 540, delante), gy = mez(mez(2300, 1180, sube), 1200, delante);
  const esc = mez(0.85, 1.45, delante), ang = mez(-0.18, 0, delante) + Math.sin(t * 1.6) * 0.03;
  if (sube > 0) {
    g.save(); g.translate(gx, gy); g.rotate(ang); g.scale(Math.max(0.03, ancho), 1);
    gloss(g, 0, 0, esc, { nombre: "innata", cara, abierto: abre * mez(0.55, 0.3, delante), luz: 0.5 * luz, t, colorTapa: "cromo" });
    g.restore();
  }
  destello(g, gx - 10, gy - 40, pulso(t, Tinnata + 0.15, 0.2), 260);
  // «espejo»: en el espejo del envase, sus labios con la luz
  const mira = su(tr(t, Tespejo - 0.1, Tespejo + 0.3));
  if (mira > 0 && cara === "espejo") {
    const mx = gx - 50 * esc, my = gy - 152 * esc, mw = 100 * esc, mh = 328 * esc;
    g.save(); g.beginPath(); g.rect(mx, my, mw, mh); g.clip(); g.globalAlpha *= mira;
    g.translate(gx, my + mh * 0.5); g.scale(mw / 210, mw / 210); g.translate(-540, -1290);
    chicaFrente(g, t, { labial: ROJO });
    g.restore();
    g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,200,225,${0.18 * mira})`; g.fillRect(mx, my, mw, mh); g.restore();
    destello(g, gx + 10, my + mh * 0.35, pulso(t, Tespejo + 0.3, 0.15), 200);
  }
  const golpe = pulso(t, Tenciende + 0.1, 0.14);
  if (golpe > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,170,210,${0.25 * golpe})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,190,120", 0.15);
  marca(g);
}
