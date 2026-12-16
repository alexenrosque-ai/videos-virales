// «Una pasada, justo antes del coro.»
// Sus labios de cerca, con la luz del gloss. Una sola cámara:
// - «pasada»: la varita con su luz le pasa el gloss de un lado al otro, en una sola pasada.
// - «justo antes»: destello en los labios; la cámara se aleja.
// - «coro»: vuelven los haces del escenario y la gente salta: «♪ el coro».
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { tapa, destello } from "#piezas/gloss-luz.js";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { velo, marca, escenario, haces, persona, GENTE } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, claves } = k;
const f6 = v.frase(6);
const T0 = f6.inicio, Tpasada = f6.t("pasada"), Tjusto = f6.t("justo"), Tcoro = f6.t("coro"), Tfin = v.frase(7).inicio;
export const desde = (vv) => vv.frase(6).inicio;
export const momentos = { pasada: Tpasada, justo: Tjusto, coro: Tcoro };

const capa = claves([[T0, 0], [Tpasada - 0.1, 0], [Tpasada + 0.8, 1]]);
const zoom = claves([[T0, 2.6], [Tjusto, 2.6], [Tcoro, 1.15], [Tfin + 1, 1.1]]);

export function dibuja(g, t) {
  const Z = zoom(t), cy = mez(1295, 1100, tr(Z, 2.6, 1.15)), cx = 540;
  const coro = su(tr(t, Tcoro - 0.3, Tcoro + 0.1));
  vista(g, Z, cx, cy);
  escenario(g, t, mez(0.4, 1, coro), 300);
  const puntaX = chicaFrente(g, t, { gloss: capa(t), cierra: pulso(t, Tjusto + 0.2, 0.08) });
  const vis = su(tr(t, T0, Tpasada - 0.15)) * (1 - su(tr(t, Tpasada + 0.8, Tjusto)));
  if (vis > 0.01) {
    const vx = mez(900, puntaX, su(tr(t, T0, Tpasada - 0.15))) + 500 * su(tr(t, Tpasada + 0.8, Tjusto));
    tapa(g, vx, 1325, 0.45, 0.95, 0.9 * vis, t, "todo", "cromo");
  }
  sinVista(g);
  g.fillStyle = `rgba(6,3,12,${mez(0.55, 0.25, coro)})`; g.fillRect(0, 0, 1080, 1920);
  const P = (x, y) => [(x - cx) * Z + 540, (y - cy) * Z + 960];
  const [lx, ly] = P(540, 1295);
  g.save(); g.globalCompositeOperation = "lighter"; const lg = g.createRadialGradient(lx, ly, 10, lx, ly, 300 * Z); lg.addColorStop(0, `rgba(255,190,220,${0.28 * (1 - coro * 0.5)})`); lg.addColorStop(1, "rgba(255,150,200,0)"); g.fillStyle = lg; g.fillRect(0, 0, 1080, 1920); g.restore();
  // «coro»: la gente salta delante, con los brazos arriba
  if (coro > 0.01) { g.save(); g.globalAlpha = coro; for (const p of GENTE[6]) persona(g, -120 + p.x * 1320, 1820 - 30 * Math.abs(Math.sin(t * 6 + p.ph)), 1.15, t, { ...p, brazo: true, cel: p.cel }, 0.5); g.restore(); }
  haces(g, t, 0.7 * coro);
  destello(g, lx - 20, ly + 10, pulso(t, Tjusto + 0.1, 0.22), 300);
  const n = su(tr(t, Tcoro - 0.1, Tcoro + 0.25));
  if (n > 0.01) k.pastilla(g, 540, 560, "¡el coro!", "", "255,214,240", n, 80);
  velo(g, 0.45);
  golpeLuz(g, t, Tcoro - 0.05, "220,150,255", 0.12);
  marca(g);
}
