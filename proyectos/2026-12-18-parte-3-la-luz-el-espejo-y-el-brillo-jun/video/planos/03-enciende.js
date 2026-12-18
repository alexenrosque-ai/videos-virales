// «Ahora mira el lip gloss de Innata: lo abres, y la tapa se enciende. Esa luz cae justo en tus labios, y su color vuelve.»
// Su cara a oscuras y gris; el gloss entra a su lado. Una sola cámara:
// - «abres»: sube la tapa. «enciende»: la luz rosa se enciende y abre la oscuridad alrededor de su boca.
// - «labios»: la cámara baja a la boca, iluminada. «color»: el gris se va y vuelve el rosa: «su color vuelve».
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca } from "../mundo.js";
import { oscuro } from "./01-tapa.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f3 = v.frase(3), f4 = v.frase(4);
const T0 = f3.inicio, Tgloss = f3.t("gloss"), Tabre = f3.t("abres"), Tenciende = f3.t("enciende"), Tluz = f4.t("luz"), Tlabios = f4.t("labios"), Tcolor = f4.t("color"), Tfin = v.frase(5).inicio;
export const desde = (vv) => vv.frase(3).inicio;
export const momentos = { gloss: Tgloss, abre: Tabre, enciende: Tenciende, labios: Tlabios, color: Tcolor };

export function dibuja(g, t) {
  const luz = su(tr(t, Tenciende - 0.1, Tenciende + 0.3)), abre = su(tr(t, Tabre - 0.1, Tabre + 0.45));
  const acerca = su(tr(t, Tluz - 0.1, Tlabios + 0.3));
  const Z = mez(1.0, 1.9, acerca), cx = mez(540, 500, acerca), cy = mez(1050, 1270, acerca);
  vista(g, Z, cx, cy);
  oscuro(g);
  chicaFrente(g, t, { cierra: pulso(t, T0 + 0.4, 0.08) + pulso(t, Tcolor + 0.6, 0.08) });
  // el gloss, a su lado: entra, se abre y se enciende
  const ent = su(tr(t, Tgloss - 0.3, Tgloss + 0.3));
  const gx = mez(-200, 150, ent), gy = 1420;
  g.save(); g.translate(gx, gy); g.rotate(0.22 + Math.sin(t * 1.6) * 0.03);
  gloss(g, 0, 0, 0.7, { nombre: "innata", cara: "marca", abierto: 0.55 * abre, luz: 0.8 * luz, t, colorTapa: "cromo" });
  g.restore();
  sinVista(g);
  const P = (x, y) => [(x - cx) * Z + 540, (y - cy) * Z + 960];
  const [bx, by] = P(540, 1295);
  // gris y a oscuras hasta que vuelve el color
  const color = su(tr(t, Tcolor - 0.15, Tcolor + 0.3));
  if (color < 0.99) { g.save(); g.globalCompositeOperation = "saturation"; g.fillStyle = `rgba(128,128,128,${1 - color})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  const osc = 0.6 * (1 - 0.5 * color);
  const dg = g.createRadialGradient(bx, by, 0, bx, by, 380 * Z);
  dg.addColorStop(0, `rgba(10,4,8,${osc * (1 - 0.95 * luz)})`); dg.addColorStop(0.4, `rgba(10,4,8,${osc * (1 - 0.7 * luz)})`); dg.addColorStop(1, `rgba(10,4,8,${osc * (1 - 0.15 * luz)})`);
  g.fillStyle = dg; g.fillRect(0, 0, 1080, 1920);
  if (luz > 0) { g.save(); g.globalCompositeOperation = "lighter"; const lg = g.createRadialGradient(bx, by, 10, bx, by, 300 * Z); lg.addColorStop(0, `rgba(255,190,220,${(0.08 + 0.12 * color) * luz})`); lg.addColorStop(1, "rgba(255,120,180,0)"); g.fillStyle = lg; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  const golpe = pulso(t, Tenciende + 0.1, 0.14);
  if (golpe > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,170,210,${0.22 * golpe})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  destello(g, bx + 40, by - 10, pulso(t, Tcolor + 0.2, 0.3), 260);
  const a = su(tr(t, Tenciende, Tenciende + 0.2)) * (1 - su(tr(t, Tluz + 0.3, Tluz + 0.5)));
  if (a > 0.01) k.pastilla(g, 540, 1640, "se enciende", "", "255,214,240", a, 66);
  const b = su(tr(t, Tcolor, Tcolor + 0.2)) * (1 - su(tr(t, Tfin - 0.3, Tfin - 0.05)));
  if (b > 0.01) k.pastilla(g, 540, 1640, "su color vuelve", "", "255,170,215", b, 66);
  velo(g, 0.45);
  marca(g);
}
