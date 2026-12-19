// «¡Mamá, es para el pelo!»
// La hija (izquierda, mirando a la derecha) y la mamá (derecha); «pelo»: la mamá le rocía el pelo a ella, el pelo brilla.
import * as k from "#kit";
import { v } from "#voz";
import { destello } from "#piezas/gloss-luz.js";
import { velo, marca, mama, hija, sala, perfume } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f = v.frase(5);
const T0 = f.inicio, Tpelo = f.t("pelo"), Tfin = v.frase(6).inicio;
export const desde = (vv) => vv.frase(5).inicio;
export const momentos = { mama: T0, pelo: Tpelo };

export function dibuja(g, t) {
  sala(g, t, 0.8);
  const r = su(tr(t, Tpelo - 0.15, Tpelo + 0.3));
  hija(g, 300, 900, 0.62, { t, pelo: 0.5 + 0.5 * r, risa: 0.6 * r });
  mama(g, 800, 920, 0.62, { t, risa: 0.4 });
  perfume(g, 620, mez(1300, 1060, entra(tr(t, Tpelo - 0.5, Tpelo - 0.1))), 0.75, -0.3, r * (1 - su(tr(t, Tpelo + 0.6, Tfin))));
  if (r > 0.01) {
    g.save(); g.globalCompositeOperation = "lighter";
    for (let i = 0; i < 60; i++) { const tw = Math.max(0, Math.sin(t * 6 + i)); g.fillStyle = `rgba(255,220,240,${r * tw})`; g.fillRect(150 + ((i * 53) % 260), 650 + ((i * 97) % 480), 5, 5); }
    g.restore();
  }
  destello(g, 380, 760, pulso(t, Tpelo + 0.15, 0.3), 280);
  k.pastilla(g, 540, 1700, "«¡es para el pelo!»", "", "255,214,240", su(tr(t, T0, T0 + 0.2)), 68);
  velo(g, 0.45);
  marca(g);
}
