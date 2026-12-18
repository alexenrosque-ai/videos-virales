// «Realidad con Innata: sacas tu lip gloss, lo abres, y se enciende la luz de la tapa.»
// El mismo baño a oscuras. «Realidad con Innata»: su texto. «sacas»: el gloss sube desde abajo. «abres»: se abre.
// «enciende»/«luz»: la luz de la tapa se prende y le alumbra la cara de rosa.
import * as k from "#kit";
import { v } from "#voz";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { chicaFrente } from "#piezas/chica-frente.js";
import { velo, marca, banoReal, luzRosa } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f = v.frase(6);
const T0 = f.inicio, Tinnata = f.t("innata"), Tsacas = f.t("sacas"), Tabres = f.t("abres"), Tenciende = f.t("enciende"), Tluz = f.t("luz"), Tfin = v.frase(7).inicio;
export const desde = (vv) => vv.frase(6).inicio;
export const momentos = { innata: Tinnata, sacas: Tsacas, abres: Tabres, luz: Tenciende + 0.1 };

export function dibuja(g, t) {
  const prende = su(tr(t, Tenciende - 0.05, Tluz + 0.1));
  const z = mez(1.0, 1.08, su(tr(t, T0, Tfin)));
  g.save(); g.translate(540, 1100); g.scale(z, z); g.translate(-540, -1100);
  banoReal(g, t, prende);
  g.save(); g.translate(-130, 0);
  chicaFrente(g, t, { cierra: pulso(t, Tabres + 0.3, 0.06) });
  g.restore();
  g.fillStyle = `rgba(5,3,10,${0.72 - 0.45 * prende})`; g.fillRect(-600, -600, 2280, 3120);
  const gx = 700, gy = mez(2600, 1450, entra(tr(t, Tsacas - 0.15, Tsacas + 0.35)));
  luzRosa(g, gx, gy - 300, prende, 900);
  g.save(); g.translate(gx, gy); g.rotate(-0.12);
  gloss(g, 0, 0, 0.8, { nombre: "innata", cara: "marca", abierto: 0.5 * su(tr(t, Tabres - 0.1, Tabres + 0.3)), luz: 0.9 * prende, t, colorTapa: "cromo" });
  g.restore();
  g.restore();
  destello(g, 700, 1180, pulso(t, Tluz, 0.25), 320);
  const p = (txt, a0, a1, c = "255,214,240", tam = 60) => { const a = su(tr(t, a0, a0 + 0.2)) * (1 - su(tr(t, a1 - 0.2, a1))); if (a > 0.01) k.pastilla(g, 540, 1720, txt, "", c, a, tam); };
  p("REALIDAD CON INNATA", T0 + 0.1, Tenciende, "255,214,240", 58);
  p("luz en la tapa", Tluz, Tfin + 0.1, "255,214,240", 64);
  velo(g, 0.45);
  marca(g);
}
