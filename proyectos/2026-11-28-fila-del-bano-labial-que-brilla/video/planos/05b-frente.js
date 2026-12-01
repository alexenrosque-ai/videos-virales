// «Se lo pone ahí mismo, en plena pista,»
// Primer plano de ella, de frente, mirando a la cámara, en la pista a oscuras. La varita del gloss, con su luz LED,
// le recorre los labios de una comisura a la otra y los deja rosas y brillando; en «pista», un destello en sus labios.
import * as k from "#kit";
import { v } from "#voz";
import { velo, f, NEON, marca } from "../mundo.js";
import { tapa, destello } from "../mundo-gloss.js";
import { golpeLuz } from "#piezas/estudio.js";
import { chicaFrente } from "#piezas/chica-frente.js";
const CX = 540;

export const desde = (vv) => vv.frase(10).inicio;

const { suave: su, tramo: tr, mez, pulso, azar } = k;
const f10 = f(10);
const T0 = f10.inicio, Tpone = f10.t("pone"), Tmismo = f10.t("mismo"), Tpista = f10.t("pista"), Tfin = f10.t("todos");
export const momentos = { pasa: Tpone + 0.2, brilla: Tpista + 0.05 };

const azB = azar(3030);
const BOKEH = Array.from({ length: 26 }, (_, i) => ({ x: azB() * 1080, y: 400 + azB() * 1500, r: 30 + azB() * 80, c: NEON[i % NEON.length], f: azB() * 6 }));

export function dibuja(g, t) {
  const zoom = mez(1, 1.05, su(tr(t, T0, Tfin)));
  const llega = su(tr(t, T0 - 0.05, T0 + 0.35)), aplica = su(tr(t, Tpone + 0.1, Tpista - 0.15));
  const brilloFin = pulso(t, Tpista + 0.12, 0.14);
  // el fondo: la pista oscura, con luces desenfocadas
  g.fillStyle = "#0a0410"; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalCompositeOperation = "lighter";
  for (const b of BOKEH) { const gr = g.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r); gr.addColorStop(0, `rgba(${b.c},${0.18 + 0.1 * Math.sin(t * 2 + b.f)})`); gr.addColorStop(1, `rgba(${b.c},0)`); g.fillStyle = gr; g.fillRect(b.x - b.r, b.y - b.r, 2 * b.r, 2 * b.r); }
  g.restore();
  g.save(); g.translate(540, 1250); g.scale(zoom, zoom); g.translate(-540, -1250);
  const puntaX = chicaFrente(g, t, { cierra: pulso(t, Tmismo + 0.3, 0.06), gloss: aplica });
  // la luz rosa del LED sobre su cara
  const luzCara = llega * (1 - 0.3 * su(tr(t, Tpista, Tfin)));
  g.save(); g.globalCompositeOperation = "lighter";
  const lx = puntaX + 140, ly = 1420;
  const hg = g.createRadialGradient(lx, ly, 0, lx, ly, 700); hg.addColorStop(0, `rgba(255,150,200,${0.1 * luzCara})`); hg.addColorStop(1, "rgba(255,120,180,0)");
  g.fillStyle = hg; g.fillRect(0, 600, 1080, 1400);
  g.restore();
  // la varita encendida: entra desde abajo a la derecha y recorre los labios
  const entra = k.entra(tr(t, T0, Tpone + 0.1)), sale = su(tr(t, Tpista - 0.1, Tpista + 0.35));
  const bx0 = aplica > 0 ? puntaX : mez(900, CX - 100, entra), by0 = aplica > 0 ? 1300 + Math.sin(aplica * Math.PI * 2) * 4 : mez(1800, 1300, entra);
  tapa(g, mez(bx0, 1150, sale), mez(by0, 1900, sale), 0.8, 2.35, 0.35, t);
  // «pista»: el destello en sus labios
  destello(g, CX + 30, 1300, brilloFin, 240);
  g.restore();
  velo(g, 0.4);
  golpeLuz(g, t, T0, "255,150,200", 0.25);
  marca(g);
}
