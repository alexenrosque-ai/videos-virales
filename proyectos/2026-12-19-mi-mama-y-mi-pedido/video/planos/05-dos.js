// «Pues pido dos: uno para mí y otro para su tía.»
// La mamá con el celular; «dos»: «x2» grande; «mí»: un gloss vuela a su lado; «tía»: otro gloss con un moño de regalo.
import * as k from "#kit";
import { v } from "#voz";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { velo, marca, mama, sala } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f = v.frase(7);
const T0 = f.inicio, Tdos = f.t("dos"), Tmi = f.t("mi"), Totro = f.t("otro"), Ttia = f.t("tia"), Tfin = v.frase(8).inicio;
export const desde = (vv) => vv.frase(7).inicio;
export const momentos = { dos: Tdos, mi: Tmi, tia: Ttia };

function celular(g, x, y, s) {
  g.save(); g.translate(x, y); g.rotate(-0.2); g.scale(s, s);
  g.fillStyle = "#1d1a22"; k.redondo(g, -70, -130, 140, 260, 22); g.fill();
  g.fillStyle = "#ffe3ef"; k.redondo(g, -60, -116, 120, 232, 14); g.fill();
  g.fillStyle = "#e8357a"; k.redondo(g, -44, 60, 88, 34, 10); g.fill();
  g.fillStyle = "#fff"; g.font = "800 20px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("PEDIR", 0, 78);
  g.fillStyle = "#c45a78"; g.font = "italic 700 28px serif"; g.fillText("innata", 0, -80);
  g.restore();
}
function mono(g, x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = "#ffd34d";
  for (const l of [-1, 1]) { g.beginPath(); g.ellipse(l * 34, 0, 34, 20, l * 0.4, 0, 7); g.fill(); }
  g.beginPath(); g.arc(0, 0, 14, 0, 7); g.fill(); g.restore();
}

export function dibuja(g, t) {
  sala(g, t, 0.85);
  mama(g, 720, 900, 0.72, { t, gloss: 1, risa: 0.6 });
  celular(g, 600, 1220 + Math.sin(t * 2) * 6, 1.1);
  const d = entra(tr(t, Tdos - 0.1, Tdos + 0.3)) * (1 - su(tr(t, Tmi - 0.1, Tmi + 0.15)));
  if (d > 0.01) { g.save(); g.globalAlpha = d; g.translate(330, 760); g.scale(mez(0.4, 1, d), mez(0.4, 1, d)); g.fillStyle = "#e8357a"; g.font = "900 220px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("x2", 0, 0); g.restore(); }
  const a = entra(tr(t, Tmi - 0.2, Tmi + 0.25));
  if (a > 0) { gloss(g, mez(520, 200, a), mez(1200, 1020, a), 0.45, { nombre: "innata", luz: 0.6, t, ang: -0.1 }); destello(g, 200, 800, pulso(t, Tmi + 0.15, 0.25), 160); }
  const b = entra(tr(t, Totro - 0.2, Totro + 0.25));
  if (b > 0) { gloss(g, mez(520, 400, b), mez(1200, 1020, b), 0.45, { nombre: "innata", luz: 0.6, t, ang: 0.1, colorTapa: "negro" }); mono(g, mez(520, 400, b), mez(1200, 1020, b) - 230, 1.4 * su(tr(t, Ttia - 0.2, Ttia + 0.1))); }
  if (a > 0.5) k.pastilla(g, 200, 1350, "mamá", "", "255,214,240", su(tr(t, Tmi, Tmi + 0.2)), 54);
  if (b > 0.5) k.pastilla(g, 410, 1350, "la tía", "", "255,226,180", su(tr(t, Ttia - 0.1, Ttia + 0.1)), 54);
  const p = (txt, a0, a1, c = "255,214,240", tam = 62) => { const al = su(tr(t, a0, a0 + 0.2)) * (1 - su(tr(t, a1 - 0.2, a1))); if (al > 0.01) k.pastilla(g, 540, 1700, txt, "", c, al, tam); };
  p("«pues pido dos»", T0, Tmi);
  p("uno para mí y otro para su tía", Tmi, Tfin + 0.1, "255,226,180", 52);
  velo(g, 0.4);
  marca(g);
}
