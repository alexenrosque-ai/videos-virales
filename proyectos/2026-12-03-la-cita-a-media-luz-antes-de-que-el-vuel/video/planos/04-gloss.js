// «Así que saca su lip gloss de Innata. Lo abre, y la tapa se enciende. La luz le ilumina los labios, y a lo largo del
//  envase, un espejo.»
// Ella en la mesa, a la luz de la vela. Una sola cámara:
// - «saca»: el gloss sube junto a su cara; «Innata»: destello.
// - «abre»: la tapa sube; «enciende»: la luz rosa se enciende; «ilumina los labios»: la luz le da en los labios y la
//   cámara se acerca a la boca.
// - «envase»: el gloss pasa delante, grande, y gira; «espejo»: en su espejo, sus labios.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { velo, marca, restaurante, mesa, vela, luzVela } from "../mundo.js";
import { ella, VELA, reloj } from "./01-mesa.js";

const { suave: su, tramo: tr, mez, entra, pulso } = k;
const f4 = v.frase(4), f5 = v.frase(5);
const T0 = f4.inicio, Tsaca = f4.t("saca"), Tinnata = f4.t("innata"), Tabre = f4.t("abre"), Tenciende = f4.t("enciende"), Tilumina = f5.t("ilumina"), Tlabios = f5.t("labios"), Tenvase = f5.t("envase"), Tespejo = f5.t("espejo");
export const desde = (vv) => vv.frase(4).inicio;
export const momentos = { saca: Tsaca, innata: Tinnata, abre: Tabre, enciende: Tenciende, labios: Tilumina, gira: Tenvase, espejo: Tespejo };

export function dibuja(g, t) {
  const luz = su(tr(t, Tenciende - 0.1, Tenciende + 0.3)), abre = su(tr(t, Tabre - 0.1, Tabre + 0.45));
  const acerca = su(tr(t, Tilumina - 0.2, Tlabios + 0.3));
  const Z = mez(1.12, 1.9, acerca), cx = 540, cy = mez(1230, 1300, acerca);
  vista(g, Z, cx, cy);
  restaurante(g, t);
  ella(g, t, 0.62, { cierra: pulso(t, T0 + 0.5, 0.08) });
  mesa(g, 1560);
  vela(g, ...VELA, t, 2);
  luzVela(g, VELA[0], VELA[1] - 300, t, 1, 1000);
  sinVista(g);
  const P = (x, y) => [(x - cx) * Z + 540, (y - cy) * Z + 960];
  const [bx, by] = P(540, 1300);
  if (luz > 0) { g.save(); g.globalCompositeOperation = "lighter"; const lg = g.createRadialGradient(bx, by, 10, bx, by, 220 * Z); lg.addColorStop(0, `rgba(255,190,220,${0.3 * luz})`); lg.addColorStop(0.45, `rgba(255,140,190,${0.12 * luz})`); lg.addColorStop(1, "rgba(255,120,180,0)"); g.fillStyle = lg; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  // el gloss: sube junto a su cara; en «envase» pasa delante, grande, y gira al espejo
  const sube = entra(tr(t, Tsaca - 0.2, Tsaca + 0.5));
  const delante = su(tr(t, Tenvase - 0.35, Tenvase + 0.3));
  const giro = tr(t, Tespejo - 0.45, Tespejo - 0.05), ancho = Math.abs(Math.cos(giro * Math.PI)), cara = giro < 0.5 ? "marca" : "espejo";
  const gx = mez(mez(-220, 290, sube), 540, delante), gy = mez(mez(2300, 1150, sube), 1180, delante);
  const esc = mez(0.75, 1.45, delante), ang = mez(0.18, 0, delante) + Math.sin(t * 1.6) * 0.03;
  if (sube > 0) {
    g.save(); g.translate(gx, gy); g.rotate(ang); g.scale(Math.max(0.03, ancho), 1);
    gloss(g, 0, 0, esc, { nombre: "innata", cara, abierto: abre * mez(0.55, 0.3, delante), luz: 0.6 * luz, t, colorTapa: "cromo" });
    g.restore();
  }
  destello(g, gx - 10, gy - 40, pulso(t, Tinnata + 0.15, 0.2), 260);
  const mira = su(tr(t, Tespejo - 0.1, Tespejo + 0.3));
  if (mira > 0 && cara === "espejo") {
    const mx = gx - 50 * esc, my = gy - 152 * esc, mw = 100 * esc, mh = 328 * esc;
    g.save(); g.beginPath(); g.rect(mx, my, mw, mh); g.clip(); g.globalAlpha *= mira;
    g.translate(gx, my + mh * 0.5); g.scale(mw / 210, mw / 210); g.translate(-540, -1290);
    chicaFrente(g, t, {});
    g.restore();
    g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,200,225,${0.18 * mira})`; g.fillRect(mx, my, mw, mh); g.restore();
    destello(g, gx + 10, my + mh * 0.35, pulso(t, Tespejo + 0.3, 0.15), 200);
  }
  const golpe = pulso(t, Tenciende + 0.1, 0.14);
  if (golpe > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,170,210,${0.2 * golpe})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  reloj(g, t, 860, 660, 1 - su(tr(t, Tilumina - 0.3, Tilumina)));
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,190,220", 0.12);
  marca(g);
}
