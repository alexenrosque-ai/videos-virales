// «Parte 3: la luz, el espejo y el brillo… juntos en una tapa.»
// Fotograma 0: a oscuras, el lip gloss de Innata en el centro, con un brillo tenue; arriba, «Parte 3». Una sola cámara:
// - «luz»: la tapa sube y se enciende: «la luz».
// - «espejo»: el gloss gira y enseña su espejo: «el espejo».
// - «brillo»: estalla un destello en el gloss: «el brillo».
// - «juntos en una tapa»: las tres palabras se juntan en la tapa y la cámara entra a su luz.
import * as k from "#kit";
import { v } from "#voz";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f1 = v.frase(1);
const Tluz = f1.t("luz"), Tespejo = f1.t("espejo"), Tbrillo = f1.t("brillo"), Tjuntos = f1.t("juntos"), Ttapa = f1.t("tapa"), Tfin = v.frase(2).inicio;
export const desde = 0;
export const momentos = { luz: Tluz, espejo: Tespejo, brillo: Tbrillo, juntos: Tjuntos };

export function oscuro(g) {
  const bg = g.createRadialGradient(540, 1100, 50, 540, 1100, 1200); bg.addColorStop(0, "#2a1222"); bg.addColorStop(1, "#07030a");
  g.fillStyle = bg; g.fillRect(-1200, -1200, 3480, 4320);
}

export function dibuja(g, t) {
  const luz = su(tr(t, Tluz - 0.1, Tluz + 0.35)), abre = su(tr(t, Tluz - 0.25, Tluz + 0.3));
  const entra = su(tr(t, Tjuntos, Tfin)), Z = mez(1, 2.2, entra), cx = 540, cy = mez(1120, 760, entra);
  vista(g, Z, cx, cy);
  oscuro(g);
  const giro = tr(t, Tespejo - 0.35, Tespejo + 0.05), ancho = Math.abs(Math.cos(giro * Math.PI)), cara = giro < 0.5 ? "marca" : "espejo";
  g.save(); g.translate(540, 1200); g.rotate(Math.sin(t * 1.4) * 0.03); g.scale(Math.max(0.03, ancho), 1);
  gloss(g, 0, 0, 1.3, { nombre: "innata", cara, abierto: 0.45 * abre, luz: 0.15 + mez(0.85, 0.4, su(tr(t, Tespejo - 0.4, Tespejo))) * luz, t, colorTapa: "cromo" });
  g.restore();
  sinVista(g);
  const P = (x, y) => [(x - cx) * Z + 540, (y - cy) * Z + 960];
  const [gx, gy] = P(540, 1200), [tx, ty] = P(540, 700);
  destello(g, gx + 10, gy - 80, pulso(t, Tbrillo + 0.1, 0.3), 480);
  destello(g, gx - 30, gy + 160, 0.25 + 0.1 * Math.sin(t * 3), 140);
  // la parte 3
  const p3 = 1 - su(tr(t, Tluz - 0.3, Tluz));
  if (p3 > 0.01) k.pastilla(g, 540, 1640, "Parte 3", "", "255,214,240", p3, 96);
  // las tres piezas, que luego se juntan en la tapa
  const junta = su(tr(t, Tjuntos - 0.1, Ttapa + 0.1)), fuera = 1 - su(tr(t, Ttapa, Tfin - 0.1));
  for (const [i, [txt, T, x, y]] of [["la luz", Tluz, 250, 1560], ["el espejo", Tespejo, 830, 1560], ["el brillo", Tbrillo, 540, 1720]].entries()) {
    const a = su(tr(t, T, T + 0.25)) * fuera;
    if (a > 0.01) k.pastilla(g, mez(x, tx, junta), mez(y, ty + (i - 1) * 70, junta), txt, "", "255,214,240", a, mez(64, 46, junta));
  }
  velo(g, 0.45);
  marca(g);
}
