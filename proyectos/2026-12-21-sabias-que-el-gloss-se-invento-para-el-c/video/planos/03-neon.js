// «Cien años después, el lip gloss de Innata trae su propia luz.»
// Desde la oscuridad del estudio, en «Cien»: fogonazo y el blanco y negro se vuelve color neón: la pista de una
// discoteca, con haces que barren. «100 años después». El gloss de Innata llega flotando desde abajo con su marca
// («Innata»: destello); en «luz», la tapa sube y el LED se enciende: golpe de luz rosa.
import * as k from "#kit";
import { v } from "#voz";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca, haces, pista, peliculaVieja } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f4 = v.frase(4);
const T0 = f4.inicio, Tcien = f4.t("cien"), Tgloss = f4.t("gloss"), Tinn = f4.t("innata"), Tluz = f4.t("luz"), Tfin = v.frase(5).inicio;
export const desde = (vv) => vv.frase(4).inicio;
export const momentos = { color: Tcien, llega: Tgloss - 0.3, innata: Tinn, luz: Tluz };

export function dibuja(g, t) {
  const color = su(tr(t, Tcien - 0.05, Tcien + 0.4));
  pista(g, t, color);
  haces(g, t, color);
  const llega = k.entra(tr(t, Tgloss - 0.45, Tgloss + 0.35));
  const abre = su(tr(t, Tluz - 0.1, Tluz + 0.3)), luz = su(tr(t, Tluz, Tluz + 0.25));
  const x = 540, y = mez(2300, 1080, llega) + Math.sin((t - T0) * 1.5) * 10;
  const Z = mez(1, 1.08, su(tr(t, Tgloss, Tfin)));
  // el resplandor rosa del LED
  if (luz > 0) {
    g.save(); g.globalCompositeOperation = "lighter";
    const fg = g.createRadialGradient(x, y - 300, 0, x, y - 300, 1000); fg.addColorStop(0, `rgba(255,130,190,${0.35 * luz})`); fg.addColorStop(1, "rgba(255,110,170,0)");
    g.fillStyle = fg; g.fillRect(0, 0, 1080, 1920); g.restore();
  }
  if (llega > 0) gloss(g, x, y, 1.15 * Z, { nombre: "innata", abierto: 0.6 * abre, luz: 0.55 * luz, t, ang: Math.sin((t - T0) * 1.8) * 0.07 * (1 - abre) });
  destello(g, x + mez(-60, 60, tr(t, Tinn - 0.1, Tinn + 0.5)), y + 40, pulso(t, Tinn + 0.2, 0.22), 260);
  const golpe = pulso(t, Tluz + 0.08, 0.14);
  if (golpe > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,170,210,${0.45 * golpe})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  // antes de «Cien», sigue la película vieja a oscuras; en «Cien», fogonazo y color
  if (color < 1) { g.fillStyle = `rgba(0,0,0,${0.62 * (1 - color)})`; g.fillRect(0, 0, 1080, 1920); }
  peliculaVieja(g, t, 1 - color);
  golpeLuz(g, t, Tcien, "255,120,210", 0.4);
  const p = su(tr(t, Tcien + 0.1, Tcien + 0.35)) * (1 - su(tr(t, Tgloss - 0.1, Tgloss + 0.1)));
  if (p > 0.01) k.pastilla(g, 540, 1660, "100 años después", "", "255,140,210", p, 76);
  velo(g, 0.45);
  if (color > 0.5) marca(g);
}
