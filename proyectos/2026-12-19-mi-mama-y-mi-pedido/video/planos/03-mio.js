// «Ah no, este tono me queda divino. Este es mío.»
// La mamá de perfil, feliz, con los labios brillantes; «divino»: destellos; «mío»: abraza el gloss contra el pecho y sale un corazón.
import * as k from "#kit";
import { v } from "#voz";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, mama, sala } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f = v.frase(5);
const T0 = f.inicio, Ttono = f.t("tono"), Tdivino = f.t("divino"), Tmio = f.t("mio"), Tfin = v.frase(6).inicio;
export const desde = (vv) => vv.frase(5).inicio;
export const momentos = { divino: Tdivino, mio: Tmio };

function corazon(g, x, y, s, al) {
  g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha *= al; g.fillStyle = "#ff5c8a";
  g.beginPath(); g.moveTo(0, 30); g.bezierCurveTo(-60, -10, -40, -60, 0, -30); g.bezierCurveTo(40, -60, 60, -10, 0, 30); g.fill(); g.restore();
}

export function dibuja(g, t) {
  vista(g, mez(1.25, 1.1, su(tr(t, T0, Tfin))), 560, 980);
  sala(g, t, 0.85);
  const abraza = su(tr(t, Tmio - 0.35, Tmio + 0.1));
  mama(g, 660, 920, 0.75, { t, gloss: 1, luzAl: 0.3, risa: 0.5 + 0.4 * su(tr(t, Tdivino, Tdivino + 0.3)) });
  const gx = mez(360, 600, abraza), gy = mez(1000, 1430, abraza), ang = mez(-0.35, 0.25, abraza);
  g.save(); g.translate(gx, gy); g.rotate(ang + Math.sin(t * 1.6) * 0.03);
  gloss(g, 0, 0, 0.42, { nombre: "innata", cara: abraza > 0.5 ? "marca" : "espejo", abierto: 0.45 * (1 - abraza), luz: 0.7 * (1 - abraza), t, colorTapa: "cromo" });
  g.restore();
  sinVista(g);
  destello(g, 330, 1060, pulso(t, Tdivino + 0.05, 0.3), 280);
  destello(g, 450, 1150, pulso(t, Tdivino + 0.25, 0.3), 180);
  const h = entra(tr(t, Tmio - 0.1, Tmio + 0.3));
  if (h > 0) { corazon(g, 820, mez(620, 520, h), mez(0.6, 1.3, h), 1); corazon(g, 900, mez(760, 680, h), mez(0.3, 0.7, h), 0.8); }
  const p = (txt, a0, a1, c = "255,214,240", tam = 62) => { const a = su(tr(t, a0, a0 + 0.2)) * (1 - su(tr(t, a1 - 0.2, a1))); if (a > 0.01) k.pastilla(g, 540, 1700, txt, "", c, a, tam); };
  p("«me queda divino»", Ttono, Tmio - 0.1);
  p("«este es mío»", Tmio - 0.1, Tfin + 0.1, "255,226,180", 76);
  velo(g, 0.45);
  marca(g);
}
