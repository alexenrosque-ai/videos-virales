// «Lo abres, se prende la luz en la tapa, y te miras en el espejo del envase.»
// La demostración: el gloss de Innata, grande en el centro, sobre la sala cálida. Una sola cámara:
// - «abres»: la tapa sube. «prende»: la luz de la tapa se enciende: «se prende la luz».
// - «miras»: el gloss gira y enseña su espejo, con la cara de la hija dentro: «el espejo del envase».
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { velo, marca, sala } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f = v.frase(7);
const T0 = f.inicio, Tabres = f.t("abres"), Tprende = f.t("prende"), Tmiras = f.t("miras"), Tespejo = f.t("espejo"), Tfin = v.frase(8).inicio;
export const desde = (vv) => vv.frase(7).inicio;
export const momentos = { abres: Tabres, prende: Tprende, miras: Tmiras, espejo: Tespejo };

export function dibuja(g, t) {
  sala(g, t, 0.6);
  g.fillStyle = "rgba(10,4,4,0.35)"; g.fillRect(0, 0, 1080, 1920);
  const sube = entra(tr(t, T0 - 0.1, T0 + 0.4)), abre = su(tr(t, Tabres - 0.1, Tabres + 0.4)), luz = su(tr(t, Tprende - 0.05, Tprende + 0.25));
  const giro = tr(t, Tmiras - 0.1, Tmiras + 0.25), ancho = Math.abs(Math.cos(giro * Math.PI)), cara = giro < 0.5 ? "marca" : "espejo";
  const esc = 1.2, gx = 540, gy = mez(1500, 1120, sube);
  g.save(); g.translate(gx, gy); g.rotate(Math.sin(t * 1.6) * 0.03); g.scale(Math.max(0.03, ancho), 1);
  gloss(g, 0, 0, esc, { nombre: "innata", cara, abierto: 0.45 * abre, luz: 0.9 * luz, t, colorTapa: "cromo" });
  g.restore();
  const mira = su(tr(t, Tmiras + 0.15, Tmiras + 0.5));
  if (mira > 0 && cara === "espejo") {
    const mx = gx - 50 * esc, my = gy - 152 * esc, mw = 100 * esc, mh = 328 * esc;
    g.save(); g.beginPath(); g.rect(mx, my, mw, mh); g.clip(); g.globalAlpha *= mira;
    g.translate(gx, my + mh * 0.5); g.scale(mw / 230, mw / 230); g.translate(-540, -1295); chicaFrente(g, t, { gloss: 1 }); g.restore();
    g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,200,225,${0.15 * mira})`; g.fillRect(mx, my, mw, mh); g.restore();
    destello(g, gx + 10, my + mh * 0.35, pulso(t, Tespejo + 0.2, 0.15), 200);
  }
  const golpe = pulso(t, Tprende + 0.05, 0.14);
  if (golpe > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,170,210,${0.2 * golpe})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  const a = su(tr(t, Tabres, Tabres + 0.2)) * (1 - su(tr(t, Tprende - 0.25, Tprende - 0.05)));
  if (a > 0.01) k.pastilla(g, 540, 1680, "lo abres", "", "255,214,240", a, 66);
  const b = su(tr(t, Tprende, Tprende + 0.2)) * (1 - su(tr(t, Tmiras - 0.25, Tmiras - 0.05)));
  if (b > 0.01) k.pastilla(g, 540, 1680, "se prende la luz", "", "255,214,240", b, 64);
  const c = su(tr(t, Tespejo, Tespejo + 0.2)) * (1 - su(tr(t, Tfin - 0.25, Tfin - 0.03)));
  if (c > 0.01) k.pastilla(g, 540, 1680, "el espejo del envase", "", "255,214,240", c, 60);
  velo(g, 0.45);
  marca(g);
}
