// «Y el lip gloss de Innata, con luz, que ya aman. Juntos, en un solo combo.»
// La mesa, casi a oscuras. Una sola cámara:
// - «gloss»: el gloss de Innata entra; «luz»: se abre y su luz se enciende y alumbra la mesa.
// - «juntos»: la cámara se aleja y el tarro, tapado con su tela, llega a su lado. «combo»: un contraluz dorado: «en un solo combo».
import * as k from "#kit";
import { v } from "#voz";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, mesaTrabajo, brillosCaen, mantequilla } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f3 = v.frase(3), f4 = v.frase(4);
const T0 = f3.inicio, Tgloss = f3.t("gloss"), Tinnata = f3.t("innata"), Tluz = f3.t("luz"), Tjuntos = f4.t("juntos"), Tcombo = f4.t("combo"), Tfin = v.frase(5).inicio;
export const desde = (vv) => vv.frase(3).inicio;
export const momentos = { gloss: Tgloss, luz: Tluz, juntos: Tjuntos, combo: Tcombo };

export function dibuja(g, t) {
  const aleja = su(tr(t, Tjuntos - 0.3, Tjuntos + 0.6));
  const Z = mez(1.35, 1.0, aleja), cx = mez(620, 540, aleja), cy = mez(1080, 1150, aleja);
  vista(g, Z, cx, cy);
  const luz = su(tr(t, Tluz - 0.1, Tluz + 0.25));
  mesaTrabajo(g, t, 0.25 + 0.35 * luz, 700, 1150);
  const llegaM = entra(tr(t, Tjuntos - 0.1, Tjuntos + 0.5));
  if (llegaM > 0) mantequilla(g, mez(-300, 350, llegaM), 1330, 0.85, { t, tela: 0.62 });
  const ent = entra(tr(t, Tgloss - 0.3, Tgloss + 0.3));
  g.save(); g.translate(mez(1350, mez(640, 760, aleja), ent), 1150); g.rotate(-0.08 + Math.sin(t * 1.5) * 0.03);
  gloss(g, 0, 0, 0.75, { nombre: "innata", cara: "marca", abierto: 0.45 * su(tr(t, Tinnata, Tluz)), luz: 0.85 * luz, t, colorTapa: "cromo" });
  g.restore();
  sinVista(g);
  const golpe = pulso(t, Tluz + 0.05, 0.14);
  if (golpe > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,170,210,${0.2 * golpe})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  // el contraluz dorado del combo
  const cl = su(tr(t, Tcombo - 0.15, Tcombo + 0.3));
  if (cl > 0.01) {
    g.save(); g.globalCompositeOperation = "lighter";
    const rg = g.createRadialGradient(540, 820, 40, 540, 820, 900); rg.addColorStop(0, `rgba(255,214,150,${0.4 * cl})`); rg.addColorStop(1, "rgba(255,190,120,0)");
    g.fillStyle = rg; g.fillRect(0, 0, 1080, 1920); g.restore();
  }
  brillosCaen(g, t, 0.5 + 0.4 * cl);
  destello(g, 560, 1100, pulso(t, Tcombo + 0.2, 0.3), 380);
  const a = su(tr(t, Tinnata, Tinnata + 0.2)) * (1 - su(tr(t, Tluz - 0.25, Tluz - 0.05)));
  if (a > 0.01) k.pastilla(g, 540, 1700, "el lip gloss de Innata", "", "255,214,240", a, 58);
  const b = su(tr(t, Tluz, Tluz + 0.2)) * (1 - su(tr(t, Tjuntos - 0.25, Tjuntos - 0.05)));
  if (b > 0.01) k.pastilla(g, 540, 1700, "con luz", "", "255,214,240", b, 70);
  const c = su(tr(t, Tcombo, Tcombo + 0.2)) * (1 - su(tr(t, Tfin - 0.25, Tfin - 0.03)));
  if (c > 0.01) k.pastilla(g, 540, 1700, "en un solo combo", "", "255,226,180", c, 64);
  velo(g, 0.45);
  marca(g);
}
