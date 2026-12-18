// «Mi lip gloss de Innata: se enciende la luz de la tapa,»
// El bolso a oscuras, desde arriba (como acabó la escena 1). «gloss»: el gloss cae dentro, el último, encima de todo.
// «enciende»/«luz»: su luz se prende y alumbra el bolso de rosa. «tapa»: la tapa se entreabre.
import * as k from "#kit";
import { v } from "#voz";
import { vista, sinVista } from "#piezas/estudio.js";
import { destello } from "#piezas/gloss-luz.js";
import { velo, marca, bolsoLleno, glossEnBolso, caida } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f = v.frase(7);
const T0 = f.inicio, Tgloss = f.t("gloss"), Tinnata = f.t("innata"), Tenciende = f.t("enciende"), Tluz = f.t("luz"), Ttapa = f.t("tapa"), Tespejo = f.t("espejo");
export const desde = (vv) => vv.frase(7).inicio;
export const momentos = { cae: Tgloss + 0.15, luz: Tenciende + 0.1, tapa: Ttapa };

export function dibuja(g, t) {
  const prende = su(tr(t, Tenciende - 0.05, Tluz + 0.1));
  vista(g, mez(1.12, 1.3, su(tr(t, T0, Tespejo))), 540, 1000);
  bolsoLleno(g, t, 0.15 + 0.35 * prende);
  const d = caida(t, Tgloss - 0.25);
  if (d.u > 0) {
    g.save(); g.globalAlpha = d.al;
    glossEnBolso(g, t, 560, 1000 - 220 * (1 - d.u), 0.62 * d.esc, 1.05 + (1 - d.u) * 0.6, prende, 0.35 * su(tr(t, Ttapa - 0.1, Ttapa + 0.3)));
    g.restore();
  }
  g.fillStyle = `rgba(6,2,14,${0.45 * (1 - prende)})`; g.fillRect(-600, -600, 2280, 3120);
  sinVista(g);
  destello(g, 540, 1000, pulso(t, Tluz, 0.25), 320);
  const p = (txt, a0, a1, c = "255,214,240", tam = 62) => { const a = su(tr(t, a0, a0 + 0.2)) * (1 - su(tr(t, a1 - 0.2, a1))); if (a > 0.01) k.pastilla(g, 540, 1620, txt, "", c, a, tam); };
  p("mi lip gloss de Innata", Tinnata, Tenciende);
  p("luz en la tapa", Tluz, Tespejo + 0.2, "255,214,240", 66);
  velo(g, 0.45);
  marca(g);
}
