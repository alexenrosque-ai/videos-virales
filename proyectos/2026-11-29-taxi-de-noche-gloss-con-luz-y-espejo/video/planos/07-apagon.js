// «Porque tu brillo no se apaga cuando se apaga la luz: lo llevas contigo.»
// La fiesta otra vez, ella de frente con su gloss en la mano. Una sola cámara:
// - «brillo»: sus labios brillan con las luces de la fiesta.
// - «apaga la luz»: las luces de la fiesta se apagan de golpe; todo a oscuras… menos ella: la luz de su gloss sigue
//   encendida y le alumbra los labios.
// - «contigo»: la cámara se acerca al gloss encendido en su mano; destello.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca } from "../mundo.js";
import { pista, haces } from "./06-fiesta.js";

const { suave: su, tramo: tr, mez, entra, pulso } = k;
const f11 = v.frase(11);
const T0 = f11.inicio, Tbrillo = f11.t("brillo"), Tapaga2 = f11.t("apaga", 2), Tluz = f11.t("luz"), Tcontigo = f11.t("contigo"), Tfin = v.frase(12).inicio;
export const desde = (vv) => vv.frase(11).inicio;
export const momentos = { apagon: Tapaga2, contigo: Tcontigo };

export function dibuja(g, t) {
  const apagon = su(tr(t, Tapaga2 - 0.05, Tapaga2 + 0.2));
  const acerca = su(tr(t, Tluz + 0.2, Tcontigo + 0.2));
  const Z = mez(1.0, 1.45, acerca), cx = mez(540, 700, acerca), cy = mez(1080, 1350, acerca);
  vista(g, Z, cx, cy);
  pista(g, t, 1 - apagon);
  chicaFrente(g, t, { gloss: 1, labial: ["#c4405e", "#93263f"], cierra: pulso(t, T0 + 0.5, 0.07) });
  sinVista(g);
  haces(g, t, 1 - apagon);
  // el apagón: todo oscuro…
  if (apagon > 0) { g.fillStyle = `rgba(3,2,8,${0.82 * apagon})`; g.fillRect(0, 0, 1080, 1920); }
  // …menos la luz de su gloss, que le alumbra los labios
  const P = (x, y) => [(x - cx) * Z + 540, (y - cy) * Z + 960];
  const [lx, ly] = P(540, 1295);
  g.save(); g.globalCompositeOperation = "lighter";
  const lg = g.createRadialGradient(lx, ly, 10, lx, ly, 420 * Z); lg.addColorStop(0, `rgba(255,190,220,${0.15 + 0.35 * apagon})`); lg.addColorStop(1, "rgba(255,140,190,0)");
  g.fillStyle = lg; g.fillRect(0, 0, 1080, 1920); g.restore();
  // el gloss encendido en su mano (abajo a la derecha, apuntando a su boca)
  const sube = entra(tr(t, T0 - 0.05, T0 + 0.5));
  const [gx, gy] = P(900, mez(2200, 1700, sube));
  g.save(); g.translate(gx, gy); g.rotate(-0.6);
  gloss(g, 0, 0, 0.75 * Z, { nombre: "innata", cara: "espejo", abierto: 0.35, luz: 0.25 + 0.3 * apagon, t, colorTapa: "cromo" });
  g.restore();
  destello(g, lx - 20, ly + 20, pulso(t, Tbrillo + 0.15, 0.2), 260);
  destello(g, gx - 60, gy - 160 * Z, pulso(t, Tcontigo + 0.25, 0.22), 320);
  velo(g, 0.45);
  marca(g);
}
