// «Y el lip gloss de Innata va más allá: trae su propia luz en la tapa y un espejo en el tubo.
//  Lo abres, se enciende, te miras… y el brillo aparece.»
// El gloss de Innata (#piezas/gloss-luz.js), enorme, sobre el fondo dorado de la marca. Una sola cámara:
// - «Y el lip gloss»: llega desde abajo con la cara de la marca. «tapa»: la base de la tapa se enciende.
// - «espejo»: gira y enseña el espejo a lo largo del tubo.
// - «abres»: la tapa sube; «enciende»: el LED se enciende y lo baña de luz rosa.
// - «te miras»: en el espejo, sus labios, sin gloss; «brillo»: el gloss pasa y el punto de luz aparece.
import * as k from "#kit";
import { v } from "#voz";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { chicaFrente } from "#piezas/chica-frente.js";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca, fondoDorado } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f6 = v.frase(6), f7 = v.frase(7);
const T0 = f6.inicio, Tinnata = f6.t("innata"), Ttapa = f6.t("tapa"), Tespejo = f6.t("espejo"), Talla = f6.t("alla"), Tabres = f7.t("abres"), Tenciende = f7.t("enciende"), Tmiras = f7.t("miras"), Tbrillo = f7.t("brillo"), Taparece = f7.t("aparece");
export const desde = (vv) => vv.frase(6).inicio;
export const momentos = { salta: Talla, llega: T0 + 0.1, luzTapa: Ttapa, gira: Tespejo - 0.2, abre: Tabres, enciende: Tenciende, miras: Tmiras, brillo: Tbrillo };

export function dibuja(g, t) {
  const abre = su(tr(t, Tabres - 0.15, Tabres + 0.4)), luz = su(tr(t, Tenciende - 0.08, Tenciende + 0.25));
  fondoDorado(g, t, luz);
  const llega = entra(tr(t, T0 - 0.05, T0 + 0.8));
  const giro = tr(t, Tespejo - 0.35, Tespejo + 0.15), ancho = Math.abs(Math.cos(giro * Math.PI));
  const cara = giro < 0.5 ? "marca" : "espejo";
  const esc = mez(1.6, 1.4, abre) * mez(1, 1.35, su(tr(t, Tmiras - 0.35, Tmiras + 0.3)));
  const x = 540, y = mez(2300, mez(1120, 1260, abre), llega) + Math.sin((t - T0) * 1.5) * 10 - 90 * Math.sin(Math.PI * su(tr(t, Talla - 0.3, Talla + 0.6)));
  const meceA = (Math.sin((t - T0) * 1.8) * 0.08 + 0.12 * Math.sin(Math.PI * su(tr(t, Talla - 0.3, Talla + 0.6)))) * (1 - abre);
  // la sombra suave en el suelo
  g.save(); g.globalAlpha *= 0.35 * llega; const sg = g.createRadialGradient(540, 1560, 10, 540, 1560, 260); sg.addColorStop(0, "rgba(60,25,10,0.8)"); sg.addColorStop(1, "rgba(60,25,10,0)"); g.translate(540, 1560); g.scale(1, 0.22); g.translate(-540, -1560); g.fillStyle = sg; g.fillRect(200, 1200, 680, 720); g.restore();
  g.save(); g.translate(x, y); g.rotate(meceA); g.scale(Math.max(0.03, ancho), 1);
  gloss(g, 0, 0, esc, { nombre: "innata", cara, abierto: 0.6 * abre, luz: 0.42 * luz, t, colorTapa: "cromo" });
  g.restore();
  destello(g, x + 40, y - 60, pulso(t, Tinnata + 0.15, 0.22), 280);
  // «luz en la tapa»: la base de la tapa se enciende un instante
  const avisa = pulso(t, Ttapa, 0.25) * (1 - abre);
  if (avisa > 0.01) k.brillo(g, x, y - 205 * esc, 300, "255,220,235", avisa);
  // «te miras»: en el espejo, sus labios; en «brillo», el gloss pasa y brillan
  const mira = su(tr(t, Tmiras - 0.25, Tmiras + 0.3)), pasa = su(tr(t, Tbrillo - 0.2, Taparece + 0.1));
  if (mira > 0 && cara === "espejo") {
    const mx = x - 50 * esc, my = y - 152 * esc, mw = 100 * esc, mh = 328 * esc;
    g.save(); g.beginPath(); g.rect(mx, my, mw, mh); g.clip();
    g.globalAlpha *= mira;
    g.translate(x, my + mh * 0.48); g.scale(mw / 250, mw / 250); g.translate(-540, -1295);
    chicaFrente(g, t, { gloss: pasa });
    g.restore();
    g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,255,255,${0.1 * mira})`; g.fillRect(mx, my, mw, mh); g.restore();
    destello(g, x + 10, my + mh * 0.5, pulso(t, Taparece + 0.15, 0.18), 220);
  }
  const golpe = pulso(t, Tenciende + 0.1, 0.14);
  if (golpe > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,180,215,${0.22 * golpe})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,220,170", 0.12);
  marca(g);
}
