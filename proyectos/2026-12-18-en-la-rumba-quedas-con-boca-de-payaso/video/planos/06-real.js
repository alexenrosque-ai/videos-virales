// «Lo abres, y ves tu color real.»
// Ella de frente en la rumba; el gloss de Innata, abierto y encendido, junto a su boca. Una sola cámara:
// - «abres»: la varita entra con su luz rosa encendida y alumbra su boca.
// - «ves»: la varita le pasa por los labios y el corrido se va. «real»: su rojo brilla: «tu color real».
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { tapa, destello } from "#piezas/gloss-luz.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, pista, haces, corrido, GLOSS_ROJO } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f8 = v.frase(8);
const T0 = f8.inicio, Tabres = f8.t("abres"), Tves = f8.t("ves"), Tcolor = f8.t("color"), Treal = f8.t("real"), Tfin = v.frase(9).inicio;
export const desde = (vv) => vv.frase(8).inicio;
export const momentos = { abres: Tabres, ves: Tves, real: Treal };

export function dibuja(g, t) {
  const Z = mez(1.5, 1.8, su(tr(t, T0, Treal + 0.3))), cx = 540, cy = mez(1180, 1260, su(tr(t, T0, Treal)));
  vista(g, Z, cx, cy);
  pista(g, t, 0.5);
  chicaFrente(g, t, { cierra: pulso(t, Treal + 0.5, 0.08), labial: GLOSS_ROJO });
  const pasa = su(tr(t, Tves - 0.15, Tcolor + 0.1));
  // el corrido se va por donde pasa la varita (de derecha a izquierda)
  const wx = mez(700, 410, pasa);
  g.save(); g.beginPath(); g.rect(360, 1150, Math.max(0, wx - 360), 300); g.clip(); corrido(g, 1); g.restore();
  const vis = su(tr(t, T0 - 0.05, Tabres + 0.2)) * (1 - su(tr(t, Tcolor + 0.1, Treal + 0.2)));
  if (vis > 0.01) tapa(g, wx + 320 * (1 - vis), 1290, 0.42, 0.95, 0.7 * vis, t, "todo", "cromo");
  sinVista(g);
  const P = (x, y) => [(x - cx) * Z + 540, (y - cy) * Z + 960];
  const [bx, by] = P(540, 1295);
  // fuera de su boca, la rumba a media luz
  const dg = g.createRadialGradient(bx, by, 0, bx, by, 520 * Z);
  dg.addColorStop(0, "rgba(6,2,10,0)"); dg.addColorStop(0.35, "rgba(6,2,10,0.1)"); dg.addColorStop(1, "rgba(6,2,10,0.55)");
  g.fillStyle = dg; g.fillRect(0, 0, 1080, 1920);
  haces(g, t, 0.2);
  destello(g, bx + 50, by - 15, pulso(t, Treal + 0.1, 0.35), 520);
  const a = su(tr(t, Tabres, Tabres + 0.2)) * (1 - su(tr(t, Tcolor - 0.3, Tcolor - 0.05)));
  if (a > 0.01) k.pastilla(g, 540, 1640, "lo abres", "", "255,214,240", a, 66);
  const b = su(tr(t, Treal, Treal + 0.2)) * (1 - su(tr(t, Tfin - 0.25, Tfin - 0.03)));
  if (b > 0.01) k.pastilla(g, 540, 1640, "tu color real", "", "255,150,180", b, 70);
  velo(g, 0.45);
  marca(g);
}
