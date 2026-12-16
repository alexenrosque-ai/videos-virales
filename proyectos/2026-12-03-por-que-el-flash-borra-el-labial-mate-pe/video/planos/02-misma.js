// «Es la misma luz, pero no les hace lo mismo a tus labios.»
// Los labios gigantes, partidos: a la izquierda mate, a la derecha con gloss. Arriba, el flash del celular.
// - «misma luz»: el flash dispara y baja la misma luz sobre las dos mitades.
// - «no les hace lo mismo»: la mitad mate se queda plana y pálida; en la del gloss, el punto de luz se enciende.
import * as k from "#kit";
import { v } from "#voz";
import { destello } from "#piezas/gloss-luz.js";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { labios, piel, velo, marca, CX, CY } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f2 = v.frase(2);
const T0 = f2.inicio, Tmisma = f2.t("misma"), Tluz = f2.t("luz"), Tno = f2.t("no"), Tmismo = f2.t("mismo"), Tlabios = f2.t("labios"), Tfin = v.frase(3).inicio;
export const desde = (vv) => vv.frase(2).inicio;
export const momentos = { flash: Tmisma, luz: Tluz, distinto: Tmismo };

export function dibuja(g, t) {
  const Z = mez(0.9, 1.0, su(tr(t, T0, Tfin)));
  vista(g, Z, 540, 1000);
  piel(g, t, 1);
  const punto = su(tr(t, Tmismo - 0.1, Tmismo + 0.3));
  labios(g, t, { glIzq: 0, glDer: 1, foco: su(tr(t, Tluz - 0.1, Tluz + 0.2)), punto, luz: 1 });
  // la mitad mate se lava: un velo pálido encima
  const lava = su(tr(t, Tmismo - 0.1, Tlabios + 0.2));
  if (lava > 0.01) {
    g.save(); g.beginPath(); g.rect(CX - 520, CY - 300, 520, 620); g.clip(); g.globalCompositeOperation = "screen";
    const lg = g.createRadialGradient(CX - 230, CY + 20, 40, CX - 230, CY + 20, 280); lg.addColorStop(0, `rgba(235,205,205,${0.32 * lava})`); lg.addColorStop(0.7, `rgba(235,205,205,${0.18 * lava})`); lg.addColorStop(1, "rgba(235,205,205,0)");
    g.fillStyle = lg; g.fillRect(CX - 520, CY - 300, 520, 620); g.restore();
  }
  // la raya que parte las dos mitades
  g.save(); g.strokeStyle = "rgba(255,255,255,0.75)"; g.lineWidth = 5; g.setLineDash([18, 14]); g.beginPath(); g.moveTo(CX, CY - 420); g.lineTo(CX, CY + 420); g.stroke(); g.restore();
  sinVista(g);
  // el flash, arriba, y la misma luz que baja a las dos mitades
  const dispara = pulso(t, Tmisma + 0.05, 0.25), haz = su(tr(t, Tmisma - 0.05, Tluz + 0.2));
  if (haz > 0.01) {
    g.save(); g.globalCompositeOperation = "lighter";
    for (const x of [300, 780]) { const lg = g.createLinearGradient(540, 640, x, 1100); lg.addColorStop(0, `rgba(255,255,250,${0.32 * haz})`); lg.addColorStop(1, "rgba(255,255,250,0)"); g.fillStyle = lg; g.beginPath(); g.moveTo(520, 660); g.lineTo(560, 660); g.lineTo(x + 170, 1150); g.lineTo(x - 170, 1150); g.closePath(); g.fill(); }
    g.restore();
  }
  g.save(); g.fillStyle = "#1c1d22"; k.redondo(g, 470, 560, 140, 90, 22); g.fill();
  g.fillStyle = `rgba(255,${Math.round(mez(220, 255, dispara))},170,${0.7 + 0.3 * dispara})`; g.beginPath(); g.arc(540, 605, 16 + 10 * dispara, 0, Math.PI * 1.98); g.fill(); g.restore();
  k.brillo(g, 540, 605, 500, "255,255,250", dispara);
  const e = su(tr(t, Tmismo - 0.05, Tmismo + 0.3));
  if (e > 0.01) { k.pastilla(g, 300, 1450, "plano", "", "255,255,255", e, 68); k.pastilla(g, 780, 1450, "brilla", "", "255,170,215", e, 68); }
  destello(g, 540 + 170 * Z, 1000 + (CY + 116 - 1000) * Z, pulso(t, Tmismo + 0.1, 0.25), 380);
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,255,255", 0.15);
  marca(g);
}
