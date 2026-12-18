// «Primero lo usó para buscar las llaves debajo del carro.»
// Otra vez el garaje: la cámara baja debajo del carro; el haz barre el suelo y en «llaves» las encuentra: brillan.
import * as k from "#kit";
import { v } from "#voz";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca } from "../mundo.js";
import { escenaCarro } from "./01-carro.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f = v.frase(3);
const T0 = f.inicio, Tbuscar = f.t("buscar"), Tllaves = f.t("llaves"), Tcarro = f.t("carro"), Tfin = v.frase(4).inicio;
export const desde = (vv) => vv.frase(3).inicio;
export const momentos = { buscar: Tbuscar, llaves: Tllaves };

export function dibuja(g, t) {
  const sale = su(tr(t, Tcarro - 0.2, Tfin));
  const Z = mez(1.7, 1.2, sale), cx = mez(420, 520, sale), cy = mez(1380, 1250, sale);
  vista(g, Z, cx, cy);
  const barre = mez(0.2, 1, su(tr(t, Tbuscar - 0.3, Tllaves)));
  escenaCarro(g, t, { barre, brillo: pulso(t, Tllaves + 0.1, 0.35) });
  sinVista(g);
  const a = su(tr(t, Tllaves, Tllaves + 0.2)) * (1 - su(tr(t, Tfin - 0.2, Tfin)));
  if (a > 0.01) k.pastilla(g, 540, 1660, "¡las llaves!", "", "255,220,160", a, 66);
  velo(g, 0.45);
  marca(g);
}
