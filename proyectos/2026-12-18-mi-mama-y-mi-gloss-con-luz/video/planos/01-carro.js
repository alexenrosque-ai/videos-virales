// «¿Qué hace mi mamá con mi gloss con luz?»
// Fotograma 0: de noche, en el garaje; la mamá en rulos y bata, agachada junto al carro, alumbra debajo con el gloss
// encendido. «gloss»: «¡mi gloss!». «luz»: la cámara baja al haz de luz debajo del carro.
import * as k from "#kit";
import { v } from "#voz";
import { gloss } from "#piezas/gloss-luz.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, mama, garaje, carro, haz, llaves } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, claves } = k;
const f1 = v.frase(1);
const Tmama = f1.t("mama"), Tgloss = f1.t("gloss"), Tluz = f1.t("luz"), Tfin = v.frase(2).inicio;
export const desde = 0;
export const momentos = { gloss: Tgloss, luz: Tluz };

// la escena del carro (la usa también la frase de las llaves). barre: hacia dónde apunta el haz (0 derecha .. 1 izquierda)
export function escenaCarro(g, t, { barre = 0.5, brillo = 0 } = {}) {
  garaje(g);
  carro(g, 380, 1240, 1.0);
  llaves(g, 170, 1430, 0.9);
  const hx = 700, hy = 1405, tx = mez(520, 120, barre), ty = 1420;
  haz(g, hx, hy, tx, ty, 220, 1);
  // la luz en el suelo, donde cae el haz
  g.save(); g.globalCompositeOperation = "lighter"; const fg = g.createRadialGradient(tx + 60, ty + 10, 5, tx + 60, ty + 10, 220); fg.addColorStop(0, "rgba(255,220,235,0.4)"); fg.addColorStop(1, "rgba(255,200,225,0)"); g.fillStyle = fg; g.fillRect(tx - 200, ty - 200, 520, 400); g.restore();
  if (brillo > 0.01) k.brillo(g, 190, 1420, 160 * brillo, "blanca", brillo);
  mama(g, 870, 1190, 0.5, { t, luzAl: 0.25 });
  // el gloss en su mano, tumbado, la tapa hacia el carro
  g.save(); g.translate(hx + 60, hy - 5); g.rotate(-Math.PI / 2 + 0.05 + (barre - 0.5) * 0.15);
  gloss(g, 0, 0, 0.42, { nombre: "innata", cara: "marca", abierto: 0.5, luz: 1, t, colorTapa: "cromo" });
  g.restore();
  g.fillStyle = "#e3a888"; g.beginPath(); g.ellipse(hx + 100, hy + 5, 40, 30, 0, 0, 7); g.fill();
}

const camZ = claves([[0, 1.05], [Tluz - 0.2, 1.05], [Tluz + 0.3, 1.5]]);
export function dibuja(g, t) {
  const Z = camZ(t), u = tr(Z, 1.05, 1.5), cx = mez(560, 470, u), cy = mez(1180, 1360, u);
  vista(g, Z, cx, cy);
  escenaCarro(g, t, { barre: 0.45 + 0.1 * Math.sin(t * 2) });
  sinVista(g);
  const a = su(tr(t, Tgloss, Tgloss + 0.2)) * (1 - su(tr(t, Tfin - 0.2, Tfin)));
  if (a > 0.01) k.pastilla(g, 540, 1660, "¡mi gloss!", "", "255,214,240", a, 70);
  velo(g, 0.45);
  marca(g);
}
