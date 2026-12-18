// «¡Mamá, eso es para los labios!»
// La hija, de frente, en la sala, con las manos en la cintura. «Mamá»: un golpe de cámara. «labios»: el gloss entra
// junto a su boca y sus labios brillan: «¡es para los labios!».
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, sala } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f = v.frase(6);
const T0 = f.inicio, Teso = f.t("eso"), Tlabios = f.t("labios"), Tfin = v.frase(7).inicio;
export const desde = (vv) => vv.frase(6).inicio;
export const momentos = { mama: T0 + 0.1, labios: Tlabios };

export function dibuja(g, t) {
  const golpe = entra(tr(t, T0, T0 + 0.3)), ac = su(tr(t, Tlabios - 0.5, Tlabios + 0.2));
  const Z = mez(mez(1.0, 1.12, golpe), 1.5, ac), cx = 540, cy = mez(1080, 1220, ac);
  vista(g, Z, cx, cy);
  sala(g, t, 0.8);
  chicaFrente(g, t, { cierra: pulso(t, T0 + 0.9, 0.08), gloss: su(tr(t, Tlabios, Tlabios + 0.3)) });
  const e = entra(tr(t, Teso - 0.1, Tlabios));
  if (e > 0) {
    g.save(); g.translate(mez(1250, 790, e), 1330); g.rotate(-0.25 + Math.sin(t * 1.6) * 0.03);
    gloss(g, 0, 0, 0.45, { nombre: "innata", cara: "marca", abierto: 0, luz: 0, t, colorTapa: "cromo" });
    g.restore();
  }
  sinVista(g);
  const P = (x, y) => [(x - cx) * Z + 540, (y - cy) * Z + 960];
  const [bx, by] = P(540, 1295);
  destello(g, bx + 40, by - 10, pulso(t, Tlabios + 0.2, 0.3), 300);
  const a = su(tr(t, T0 + 0.05, T0 + 0.25)) * (1 - su(tr(t, Tlabios - 0.25, Tlabios - 0.05)));
  if (a > 0.01) k.pastilla(g, 540, 1680, "¡mamá!", "", "255,214,240", a, 72);
  const b = su(tr(t, Tlabios, Tlabios + 0.2)) * (1 - su(tr(t, Tfin - 0.2, Tfin - 0.02)));
  if (b > 0.01) k.pastilla(g, 540, 1680, "¡es para los labios!", "", "255,214,240", b, 62);
  velo(g, 0.45);
  marca(g);
}
