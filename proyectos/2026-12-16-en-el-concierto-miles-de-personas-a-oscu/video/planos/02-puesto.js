// «Ir al baño es perder el puesto,»
// La multitud desde atrás, con ella marcada (un aro). Una sola cámara:
// - «baño»: lejísimos, a la derecha, el letrero del BAÑO; un camino de puntos entre la gente hasta él.
// - «perder el puesto»: si ella se fuera, los de al lado se corren y cierran su hueco: el aro se vuelve una X roja.
import * as k from "#kit";
import { v } from "#voz";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { velo, marca, haces, escenario, multitud, persona, GENTE, filaS } from "../mundo.js";
import { ella, ELLA, FILA } from "./01-estadio.js";

const { suave: su, tramo: tr, mez, entra } = k;
const f2 = v.frase(2);
const T0 = f2.inicio, Tbano = f2.t("bano"), Tperder = f2.t("perder"), Tpuesto = f2.t("puesto");
export const desde = (vv) => vv.frase(2).inicio;
export const momentos = { bano: Tbano, cierra: Tperder };
const CAMINO = [[540, 1292], [700, 1180], [640, 1000], [820, 880], [900, 760], [990, 690]];
const punto = (u) => { const n = CAMINO.length - 1, i = Math.min(n - 1, Math.floor(u * n)), f = u * n - i; return [mez(CAMINO[i][0], CAMINO[i + 1][0], f), mez(CAMINO[i][1], CAMINO[i + 1][1], f)]; };

export function dibuja(g, t) {
  const Z = mez(1.25, 1.1, su(tr(t, T0, Tpuesto + 0.5))), cy = 1060;
  vista(g, Z, 560, cy);
  escenario(g, t, 0.6);
  multitud(g, t, { hasta: FILA, luz: 0.6 });
  // su fila: los de al lado se corren hacia su puesto en «perder el puesto»
  const cierra = su(tr(t, Tperder - 0.1, Tpuesto + 0.3)), s = filaS(FILA), fila = GENTE[FILA];
  for (const p of fila) {
    const x0 = -150 + p.x * 1380; if (Math.abs(p.x - 0.5) < 0.09) continue;
    const vecino = Math.abs(x0 - 540) < 260, dx = vecino ? (540 - x0) * 0.55 * cierra : 0;
    persona(g, x0 + dx, ELLA[1], s, t, p, 0.6);
  }
  ella(g, t, ELLA[0], ELLA[1], 0.2, 0.25 * (1 - cierra));
  multitud(g, t, { desde: FILA + 1, luz: 0.6 });
  // el camino al baño
  const anda = entra(tr(t, Tbano - 0.1, Tperder + 0.2));
  if (anda > 0) { g.save(); g.fillStyle = "rgba(255,214,140,0.95)"; g.shadowColor = "rgba(255,190,100,0.8)"; g.shadowBlur = 10; for (let u = 0.04; u <= anda; u += 0.03) { const [x, y] = punto(u); g.beginPath(); g.arc(x, y, 8, 0, Math.PI * 1.98); g.fill(); } g.restore(); }
  sinVista(g);
  const P = (x, y) => [(x - 560) * Z + 540, (y - cy) * Z + 960];
  // el letrero del baño, lejos
  const b = su(tr(t, Tbano - 0.15, Tbano + 0.25));
  if (b > 0.01) { const [x, y] = P(990, 650); k.pastilla(g, Math.min(x, 900), y, "BAÑO →", "", "255,240,210", b, 70); }
  // el aro sobre ella, que se vuelve X
  const [ex, ey] = P(ELLA[0], ELLA[1]);
  g.save(); g.lineWidth = 7;
  if (cierra < 0.5) { g.strokeStyle = `rgba(255,214,140,${0.9 * (1 - cierra * 2)})`; g.beginPath(); g.ellipse(ex, ey, 110, 130, 0, 0, Math.PI * 1.98); g.stroke(); }
  else { const x = (cierra - 0.5) * 2, r = 80; g.strokeStyle = `rgba(255,60,80,${x})`; g.lineWidth = 14; g.lineCap = "round"; g.beginPath(); g.moveTo(ex - r, ey - r); g.lineTo(ex + r, ey + r); g.moveTo(ex + r, ey - r); g.lineTo(ex - r, ey + r); g.stroke(); }
  g.restore();
  const pz = su(tr(t, Tpuesto, Tpuesto + 0.3));
  if (pz > 0.01) k.pastilla(g, ex, ey + 220, "sin puesto", "", "255,120,130", pz, 64);
  haces(g, t, 0.3);
  velo(g, 0.45);
  golpeLuz(g, t, T0, "200,120,255", 0.12);
  marca(g);
}
