// «Ma, son las once de la noche».
// A oscuras. «Ma»: se abre la puerta del pasillo a la izquierda y entra su luz: la hija, en pijama, en el marco, a
// contraluz. A la derecha, la mamá sigue con la cara alumbrada por el gloss. «once»: el reloj, 11:00 p. m.
import * as k from "#kit";
import { v } from "#voz";
import { BOCA_CHICA } from "#piezas/chica-perfil.js";
import { tapa } from "#piezas/gloss-luz.js";
import { velo, marca, mama, hija, oscuro } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra } = k;
const f4 = v.frase(4);
const T0 = f4.inicio, Tonce = f4.t("once");
export const desde = (vv) => vv.frase(4).inicio;
export const momentos = { puerta: T0 + 0.05, once: Tonce };

const ESC = 0.7, MX = 800, MY = 900;
const BX = MX + BOCA_CHICA[0] * 620 * ESC, BY = MY + BOCA_CHICA[1] * 620 * ESC;

export function dibuja(g, t) {
  const ab = entra(tr(t, T0 - 0.05, T0 + 0.45));
  const Z = mez(1.0, 1.12, su(tr(t, T0, T0 + 2.6)));
  g.setTransform(Z, 0, 0, Z, 540 - 540 * Z, 960 - 960 * Z);
  g.fillStyle = "#050307"; g.fillRect(-200, -200, 1480, 2320);
  // la mamá, a la derecha, con su luz del gloss
  mama(g, MX, MY, ESC, { t, pelo: 0.2, gloss: 1, luz: "255,244,250", luzAl: 0.35 });
  tapa(g, BX + 30, BY + 40, 0.48, Math.PI + 0.45, 1, t);
  oscuro(g, 0.9, (BX + 20) * Z + 540 - 540 * Z, (BY + 40) * Z + 960 - 960 * Z, 330, 1);
  // la puerta: el hueco de luz cálida del pasillo, que se abre
  const pw = mez(10, 330, ab);
  const lg = g.createLinearGradient(60, 0, 60 + pw, 0); lg.addColorStop(0, "#ffe2a8"); lg.addColorStop(1, "#f2b56a");
  g.fillStyle = lg; g.fillRect(60, 420, pw, 1300);
  // el chorro de luz en el piso
  g.fillStyle = `rgba(255,214,150,${0.25 * ab})`; g.beginPath(); g.moveTo(60, 1720); g.lineTo(60 + pw, 1720); g.lineTo(140 + pw * 2.2, 2000); g.lineTo(0, 2000); g.closePath(); g.fill();
  g.strokeStyle = "#2a1a12"; g.lineWidth = 18; g.strokeRect(60, 420, 330, 1300);
  // la hija en el marco, a contraluz, en pijama (asoma de lado)
  g.save(); g.beginPath(); g.rect(60, 420, pw, 1300); g.clip();
  hija(g, mez(-100, 230, entra(tr(t, T0 + 0.1, T0 + 0.6))), 860, 0.55, { t, pelo: 0.3, luz: "30,18,14", luzAl: 0.75 });
  g.restore();
  g.setTransform(1, 0, 0, 1, 0, 0);
  const al = su(tr(t, Tonce - 0.1, Tonce + 0.15));
  if (al > 0.01) k.pastilla(g, 540, 1700, "11:00 p. m.", "", "255,224,170", al, 66);
  velo(g, 0.45); marca(g, 0.25);
}
