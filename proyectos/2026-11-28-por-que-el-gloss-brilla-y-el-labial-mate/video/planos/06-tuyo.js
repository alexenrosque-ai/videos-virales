// «Porque ese brillo no es un truco: es el tuyo, y el gloss solo lo resalta.»
// Ella de frente (#piezas/chica-frente.js) sobre el fondo dorado. La cámara se acerca a su boca:
// - «truco»: parpadea, tranquila.
// - «tuyo»: un brillo cálido sale de ella (su brillo).
// - «gloss»: entra la varita con su luz y le pasa el gloss de lado a lado; «resalta»: destello.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { tapa, destello } from "#piezas/gloss-luz.js";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { velo, marca, fondoDorado } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f9 = v.frase(9);
const T0 = f9.inicio, Ttruco = f9.t("truco"), Ttuyo = f9.t("tuyo"), Tgloss = f9.t("gloss"), Tresalta = f9.t("resalta"), Tfin = v.frase(10).inicio;
export const desde = (vv) => vv.frase(9).inicio;
const Tpasa0 = Tgloss - 0.1, Tpasa1 = Tresalta + 0.35;
export const momentos = { tuyo: Ttuyo, entraVarita: Tgloss - 0.6, resalta: Tresalta };

export function dibuja(g, t) {
  fondoDorado(g, t, 0.3);
  const acerca = su(tr(t, T0, Tgloss));
  const Z = mez(1.0, 1.55, acerca), cx = 540, cy = mez(1080, 1210, acerca);
  const pasa = su(tr(t, Tpasa0, Tpasa1));
  vista(g, Z, cx, cy);
  // su brillo: un halo cálido que sale de ella en «tuyo»
  const suyo = su(tr(t, Ttuyo - 0.2, Ttuyo + 0.5));
  if (suyo > 0) k.brillo(g, 540, 1050, 1500, "255,220,170", 0.45 * suyo);
  const puntaX = chicaFrente(g, t, { gloss: pasa, cierra: pulso(t, Ttruco + 0.1, 0.07) });
  // la varita: entra desde la derecha, pasa por los labios y se va
  const entraV = entra(tr(t, Tgloss - 0.6, Tpasa0)), saleV = su(tr(t, Tpasa1, Tfin - 0.25));
  if (entraV > 0 && saleV < 1) {
    const vx = mez(1500, puntaX, entraV) + saleV * 900, vy = 1300 - Math.sin(pasa * Math.PI * 3) * 6;
    tapa(g, vx, vy, 0.62, 0.9, 0.85, t, "todo", "cromo");
  }
  sinVista(g);
  destello(g, (CX0 - cx) * Z + 540, (1300 - cy) * Z + 960, pulso(t, Tresalta + 0.2, 0.2), 320);
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,220,170", 0.25);
  marca(g);
}
const CX0 = 560;
