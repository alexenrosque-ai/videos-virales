// «Una pasada, dos… y en segundos está lista. Y además hidrata, dura y le da volumen a sus labios.»
// Sus labios de cerca, en el taxi, con la luz del gloss. Una sola cámara:
// - «pasada»: la varita con su luz le pasa el gloss por la mitad; «dos»: por el resto.
// - «lista»: la cámara se aleja, parpadea, destello.
// - «hidrata»: un brillo corre por sus labios. «dura»: las farolas vuelven a pasar y el brillo sigue ahí.
// - «volumen»: la cámara entra a sus labios, que brillan más.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { tapa, destello } from "#piezas/gloss-luz.js";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { interior, farolas, noche, velo, marca } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, pulso, claves } = k;
const f8 = v.frase(8), f9 = v.frase(9);
const T0 = f8.inicio, Tpasada = f8.t("pasada"), Tdos = f8.t("dos"), Tsegundos = f8.t("segundos"), Tlista = f8.t("lista"), Thidrata = f9.t("hidrata"), Tdura = f9.t("dura"), Tvolumen = f9.t("volumen"), Tfin = v.frase(10).inicio;
export const desde = (vv) => vv.frase(8).inicio;
export const momentos = { pasada: Tpasada, dos: Tdos, lista: Tlista, hidrata: Thidrata, dura: Tdura, volumen: Tvolumen };
const ROJO = ["#c4405e", "#93263f"];

const capa = claves([[T0, 0], [Tpasada - 0.1, 0], [Tpasada + 0.7, 0.55], [Tdos - 0.1, 0.55], [Tdos + 0.6, 1]]);
const zoom = claves([[T0, 2.7], [Tsegundos, 2.7], [Tlista + 0.3, 1.35], [Tdura + 0.4, 1.35], [Tvolumen + 0.3, 2.3]]);

export function dibuja(g, t) {
  const Z = zoom(t), cy = mez(1295, 1150, tr(Z, 2.7, 1.35)), cx = 540;
  const gl = capa(t);
  vista(g, Z, cx, cy);
  interior(g, t, 1, 0.5);
  const puntaX = chicaFrente(g, t, { labial: ROJO, gloss: gl, cierra: pulso(t, Tlista + 0.15, 0.08) });
  // «hidrata»: un brillo corre por los labios
  const corre = tr(t, Thidrata - 0.1, Thidrata + 0.6);
  if (corre > 0 && corre < 1) { g.save(); g.globalCompositeOperation = "lighter"; const x = mez(400, 680, corre); const bg = g.createRadialGradient(x, 1300, 0, x, 1300, 70); bg.addColorStop(0, "rgba(255,255,255,0.8)"); bg.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = bg; g.fillRect(x - 70, 1230, 140, 140); g.restore(); }
  // la varita con su luz, mientras pasa el gloss
  const vis = su(tr(t, Tpasada - 0.5, Tpasada - 0.1)) * (1 - su(tr(t, Tdos + 0.6, Tsegundos + 0.1)));
  if (vis > 0.01) {
    const vx = mez(900, puntaX, su(tr(t, Tpasada - 0.5, Tpasada - 0.1))) + 500 * su(tr(t, Tdos + 0.6, Tsegundos + 0.1));
    tapa(g, vx, 1325, 0.45, 0.95, 0.9 * vis, t, "todo", "cromo");
  }
  sinVista(g);
  // la noche y la luz rosa del gloss; en «dura», las farolas vuelven a pasar
  const luzGloss = 1 - su(tr(t, Tlista, Tlista + 0.5)) * 0.5;
  noche(g, 0.32);
  g.save(); g.globalCompositeOperation = "lighter"; const lg = g.createRadialGradient(540, (1295 - cy) * Z + 960, 10, 540, (1295 - cy) * Z + 960, 500 * Z); lg.addColorStop(0, `rgba(255,190,220,${0.3 * luzGloss})`); lg.addColorStop(1, "rgba(255,150,200,0)"); g.fillStyle = lg; g.fillRect(0, 0, 1080, 1920); g.restore();
  farolas(g, t - Tdura + 0.6, su(tr(t, Tdura - 0.6, Tdura)) * (1 - su(tr(t, Tvolumen, Tvolumen + 0.4))), 1.1);
  const P = (x, y) => [(x - cx) * Z + 540, (y - cy) * Z + 960];
  const [dx, dy] = P(520, 1318);
  destello(g, dx, dy, pulso(t, Tlista + 0.25, 0.22), 300);
  destello(g, P(580, 1320)[0], dy, pulso(t, Tvolumen + 0.35, 0.2), 340);
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,180,210", 0.15);
  marca(g);
}
