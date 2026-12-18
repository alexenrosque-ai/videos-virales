// «Lo abre, y la tapa se enciende: una luz justo para sus labios. Y a lo largo del envase, un espejo.»
// En la mesa de la novena, a media luz, su cara de cerca con el gloss al lado. Una sola cámara:
// - «abre»: la tapa sube. «enciende»: la luz rosa se enciende; la oscuridad se abre alrededor de su boca.
// - «labios»: la cámara se acerca a la boca, iluminada.
// - «envase»: el gloss pasa delante, grande, y gira; «espejo»: en su espejo, sus labios.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { velo, marca, fondoSala } from "../mundo.js";
import { cara, OSC } from "./03-levanta.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f4 = v.frase(4), f5 = v.frase(5);
const T0 = f4.inicio, Tabre = f4.t("abre"), Tenciende = f4.t("enciende"), Tluz = f4.t("luz"), Tlabios = f4.t("labios"), Tenvase = f5.t("envase"), Tespejo = f5.t("espejo"), Tfin = f5.t("una");
export const desde = (vv) => vv.frase(4).inicio;
export const momentos = { abre: Tabre, enciende: Tenciende, labios: Tluz, gira: Tenvase, espejo: Tespejo };

export function dibuja(g, t) {
  const luz = su(tr(t, Tenciende - 0.1, Tenciende + 0.3)), abre = su(tr(t, Tabre - 0.1, Tabre + 0.45));
  const acerca = su(tr(t, Tluz - 0.2, Tlabios + 0.3)) * (1 - 0.6 * su(tr(t, Tenvase - 0.4, Tenvase + 0.2)));
  const Z = mez(1.0, 1.5, acerca), cx = 540, cy = mez(1050, 1230, acerca);
  vista(g, Z, cx, cy);
  fondoSala(g, t);
  cara(g, t, { cierra: pulso(t, T0 + 0.3, 0.08) });
  sinVista(g);
  const P = (x, y) => [(x - cx) * Z + 540, (y - cy) * Z + 960];
  const [bx, by] = P(540, 1280), osc = OSC + 0.15;
  const dg = g.createRadialGradient(bx, by, 0, bx, by, 360 * Z);
  dg.addColorStop(0, `rgba(20,8,6,${osc * (1 - 0.95 * luz)})`); dg.addColorStop(0.35, `rgba(20,8,6,${osc * (1 - 0.75 * luz)})`); dg.addColorStop(1, `rgba(20,8,6,${osc * (1 - 0.2 * luz)})`);
  g.fillStyle = dg; g.fillRect(0, 0, 1080, 1920);
  if (luz > 0) { g.save(); g.globalCompositeOperation = "lighter"; const lg = g.createRadialGradient(bx, by, 10, bx, by, 300 * Z); lg.addColorStop(0, `rgba(255,190,220,${0.25 * luz})`); lg.addColorStop(0.5, `rgba(255,140,190,${0.1 * luz})`); lg.addColorStop(1, "rgba(255,120,180,0)"); g.fillStyle = lg; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  const delante = su(tr(t, Tenvase - 0.35, Tenvase + 0.3));
  const giro = tr(t, Tespejo - 0.45, Tespejo - 0.05), ancho = Math.abs(Math.cos(giro * Math.PI)), carita = giro < 0.5 ? "marca" : "espejo";
  const gx = mez(280, 540, delante), gy = mez(1250, 1180, delante), esc = mez(0.8, 1.45, delante);
  g.save(); g.translate(gx, gy); g.rotate(mez(0.16, 0, delante) + Math.sin(t * 1.6) * 0.03); g.scale(Math.max(0.03, ancho), 1);
  gloss(g, 0, 0, esc, { nombre: "innata", cara: carita, abierto: abre * mez(0.55, 0.3, delante), luz: 0.6 * luz, t, colorTapa: "cromo" });
  g.restore();
  if (luz < 0.99) { g.fillStyle = `rgba(20,8,6,${0.45 * (1 - luz)})`; g.fillRect(0, 0, 1080, 1920); }
  const mira = su(tr(t, Tespejo - 0.1, Tespejo + 0.3));
  if (mira > 0 && carita === "espejo") {
    const mx = gx - 50 * esc, my = gy - 152 * esc, mw = 100 * esc, mh = 328 * esc;
    g.save(); g.beginPath(); g.rect(mx, my, mw, mh); g.clip(); g.globalAlpha *= mira;
    g.translate(gx, my + mh * 0.5); g.scale(mw / 210, mw / 210); g.translate(-540, -1290); chicaFrente(g, t, {}); g.restore();
    g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,200,225,${0.18 * mira})`; g.fillRect(mx, my, mw, mh); g.restore();
    destello(g, gx + 10, my + mh * 0.35, pulso(t, Tespejo + 0.3, 0.15), 200);
  }
  const golpe = pulso(t, Tenciende + 0.1, 0.14);
  if (golpe > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,170,210,${0.22 * golpe})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  velo(g, 0.45);
  marca(g);
}
