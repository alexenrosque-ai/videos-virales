// «Pide el tuyo, que vienen cinco tonos.»
// Fondo rosa liso: los cinco glosses entran uno a uno, cada uno de su tono; «cinco»: se encienden todos y aparece «5 tonos».
import * as k from "#kit";
import { v } from "#voz";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { velo, marca } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f = v.frase(6);
const T0 = f.inicio, Tvienen = f.t("vienen"), Tcinco = f.t("cinco"), Tfin = v.frase(7).inicio;
export const desde = (vv) => vv.frase(6).inicio;
export const momentos = { cinco: Tcinco };
const TONOS = [0, -22, 18, -45, 35]; // giro de tono sobre el rosa del gloss

export function dibuja(g, t) {
  const bg = g.createRadialGradient(540, 900, 50, 540, 900, 1300); bg.addColorStop(0, "#8a3a62"); bg.addColorStop(1, "#2a0e1e");
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  const on = su(tr(t, Tcinco - 0.1, Tcinco + 0.3));
  for (let i = 0; i < 5; i++) {
    const e = entra(tr(t, T0 + i * 0.22, T0 + i * 0.22 + 0.45));
    if (e <= 0) continue;
    const x = 150 + i * 195, y = mez(1600, 980, e) + Math.sin(t * 2 + i) * 10 + (i % 2) * 90;
    g.save(); g.filter = `hue-rotate(${TONOS[i]}deg)`;
    gloss(g, x, y, 0.55, { nombre: "innata", cara: "marca", abierto: 0, luz: 0.8 * on, t, colorTapa: i % 2 ? "negro" : "cromo", ang: (i - 2) * 0.05 });
    g.restore(); g.filter = "none";
    destello(g, x, y - 230, pulso(t, Tcinco + i * 0.06, 0.25), 140);
  }
  const p = (txt, a0, a1, c, tam) => { const a = su(tr(t, a0, a0 + 0.2)) * (1 - su(tr(t, a1 - 0.2, a1))); if (a > 0.01) k.pastilla(g, 540, 1650, txt, "", c, a, tam); };
  p("«pide el tuyo»", T0, Tcinco);
  p("5 tonos", Tcinco - 0.05, Tfin + 0.1, "255,226,180", 96);
  velo(g, 0.35);
  marca(g);
}
