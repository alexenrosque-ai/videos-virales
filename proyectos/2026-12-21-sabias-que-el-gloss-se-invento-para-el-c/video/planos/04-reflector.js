// «Lo abres, y su luz te ilumina los labios como un reflector de cine.»
// Primer plano de ella, de frente, en la pista neón. En «abres», entra la varita con su LED encendido; en «ilumina»,
// un cono de luz rosa cae sobre su boca (como el reflector de la escena 1) y la varita le recorre los labios, que
// quedan rosas y mojados. «reflector»: golpe de luz y «tu propio reflector»; «cine»: destello en los labios.
import * as k from "#kit";
import { v } from "#voz";
import { tapa, destello } from "#piezas/gloss-luz.js";
import { chicaFrente } from "#piezas/chica-frente.js";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca, haces, pista } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f5 = v.frase(5);
const T0 = f5.inicio, Tabres = f5.t("abres"), Tilu = f5.t("ilumina"), Tlab = f5.t("labios"), Tref = f5.t("reflector"), Tcine = f5.t("cine"), Tfin = v.frase(6).inicio;
export const desde = (vv) => vv.frase(5).inicio;
export const momentos = { entra: Tabres, ilumina: Tilu, pasa: Tlab, reflector: Tref, cine: Tcine };

export function dibuja(g, t) {
  pista(g, t, 1);
  haces(g, t, 0.6);
  const Z = mez(1, 1.1, su(tr(t, T0, Tfin)));
  const aplica = su(tr(t, Tilu + 0.1, Tref - 0.1)), cono = su(tr(t, Tilu - 0.15, Tilu + 0.25));
  g.save(); g.translate(540, 1250); g.scale(Z, Z); g.translate(-540, -1250);
  const puntaX = chicaFrente(g, t, { cierra: pulso(t, T0 + 0.25, 0.06), gloss: aplica });
  // el cono de luz rosa sobre la boca, como un reflector
  if (cono > 0) {
    g.save(); g.globalCompositeOperation = "lighter";
    const cg = g.createLinearGradient(0, 0, 0, 1300); cg.addColorStop(0, `rgba(255,235,245,${0.05 * cono})`); cg.addColorStop(1, `rgba(255,170,215,${0.14 * cono})`);
    g.fillStyle = cg; g.beginPath(); g.moveTo(470, -40); g.lineTo(610, -40); g.lineTo(760, 1360); g.lineTo(320, 1360); g.closePath(); g.fill();
    const hg = g.createRadialGradient(540, 1300, 0, 540, 1300, 360); hg.addColorStop(0, `rgba(255,190,225,${0.2 * cono})`); hg.addColorStop(1, "rgba(255,150,200,0)");
    g.fillStyle = hg; g.fillRect(140, 900, 800, 800);
    g.restore();
  }
  // la varita encendida: entra desde abajo a la derecha en «abres» y recorre los labios
  const entra = k.entra(tr(t, Tabres - 0.2, Tilu + 0.1)), sale = su(tr(t, Tcine - 0.1, Tfin - 0.1));
  const bx0 = aplica > 0 ? puntaX : mez(1000, 440, entra), by0 = aplica > 0 ? 1300 + Math.sin(aplica * Math.PI * 2) * 4 : mez(1950, 1300, entra);
  tapa(g, mez(bx0, 1150, sale), mez(by0, 1950, sale), 0.8, 2.35, 0.5 + 0.4 * cono, t);
  destello(g, 570, 1300, pulso(t, Tref + 0.15, 0.16), 260);
  destello(g, 500, 1310, pulso(t, Tcine + 0.15, 0.16), 220);
  g.restore();
  const golpe = pulso(t, Tref + 0.05, 0.14);
  if (golpe > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,190,225,${0.22 * golpe})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  const p = su(tr(t, Tref - 0.05, Tref + 0.2)) * (1 - su(tr(t, Tfin - 0.25, Tfin - 0.05)));
  if (p > 0.01) k.pastilla(g, 540, 1660, "tu propio reflector", "", "255,140,210", p, 72);
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,150,200", 0.2);
  marca(g);
}
