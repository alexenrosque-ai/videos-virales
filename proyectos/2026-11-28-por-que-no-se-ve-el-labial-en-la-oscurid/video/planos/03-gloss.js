// «Y ese brillo te lo da el lip gloss de Innata, que además trae una luz en la tapa y un espejo en el envase.
//  Lo abres, se enciende, te miras… y tus labios brillan.»
// El gloss de Innata (#piezas/gloss-luz.js), enorme, en la oscuridad, con una sola cámara:
// - «Por eso»: llega flotando desde abajo, con la cara de la marca.
// - «luz en la tapa»: la base de la tapa se enciende un instante. «espejo»: el gloss gira y enseña su espejo.
// - «abres»: la tapa sube; «enciende»: el LED se enciende y lo baña de luz rosa.
// - «te miras»: en el espejo aparecen sus labios, en grises; «color»: vuelven a rojo.
import * as k from "#kit";
import { v } from "#voz";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { chicaFrente } from "#piezas/chica-frente.js";
import { velo, marca, NEON } from "../mundo.js";
import { golpeLuz } from "#piezas/estudio.js";

export const desde = (vv) => vv.frase(5).inicio;

const { suave: su, tramo: tr, mez, pulso, azar } = k;
const f5 = v.frase(5), f6 = v.frase(6);
const T0 = f5.inicio, TluzT = f5.t("luz"), Tespejo = f5.t("espejo"), Tabres = f6.t("abres"), Tenciende = f6.t("enciende"), Tmiras = f6.t("miras"), Tcolor = f6.t("brillan"), Tfin = v.frase(7).inicio;
export const momentos = { llega: T0 + 0.1, luzTapa: TluzT, gira: Tespejo - 0.2, abre: Tabres, enciende: Tenciende, miras: Tmiras, color: Tcolor };

const ROJO = ["#ff1f3d", "#b0081f"];
const azP = azar(55);
const MOTAS = Array.from({ length: 40 }, () => ({ x: azP() * 1080, y: azP() * 1920, r: 2 + azP() * 4, f: azP() * 6, v: 15 + azP() * 30 }));

export function dibuja(g, t) {
  const abre = su(tr(t, Tabres - 0.15, Tabres + 0.35)), luz = su(tr(t, Tenciende - 0.08, Tenciende + 0.25));
  // el fondo: la oscuridad, con un resplandor ciruela que se vuelve rosa con la luz
  g.fillStyle = "#07030c"; g.fillRect(0, 0, 1080, 1920);
  const fg = g.createRadialGradient(540, 1050, 0, 540, 1050, 1000);
  fg.addColorStop(0, `rgba(${mez(70, 255, luz)},${mez(25, 110, luz)},${mez(70, 170, luz)},${0.4 + 0.3 * luz})`); fg.addColorStop(1, "rgba(10,4,16,0)");
  g.fillStyle = fg; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalCompositeOperation = "lighter";
  for (const m of MOTAS) { const y = ((m.y - (t - T0) * m.v) % 1920 + 1920) % 1920; g.fillStyle = `rgba(236,196,110,${0.2 + 0.25 * Math.max(0, Math.sin(t * 2 + m.f))})`; g.beginPath(); g.arc(m.x, y, m.r, 0, Math.PI * 1.98); g.fill(); }
  g.restore();
  // el gloss: llega, se mece; en «espejo» gira (se estrecha y vuelve a abrirse con la cara del espejo)
  const llega = k.entra(tr(t, T0 - 0.05, T0 + 0.7));
  const giro = tr(t, Tespejo - 0.35, Tespejo + 0.15), ancho = Math.abs(Math.cos(giro * Math.PI));
  const cara = giro < 0.5 ? "marca" : "espejo";
  const acerca = su(tr(t, T0 + 0.5, Tespejo - 0.4)) * (1 - su(tr(t, Tespejo - 0.4, Tabres)));
  const esc = mez(1.25, 1.05, abre) * mez(1, 1.15, su(tr(t, Tmiras - 0.3, Tmiras + 0.3))) * (1 + 0.18 * acerca);
  const x = 540, y = mez(1800, mez(1150, 1230, abre), llega) + Math.sin((t - T0) * 1.5) * 10;
  const meceA = Math.sin((t - T0) * 1.8) * 0.09 * (1 - abre);
  g.save(); g.translate(x, y); g.rotate(meceA); g.scale(Math.max(0.03, ancho), 1);
  gloss(g, 0, 0, esc, { nombre: "innata", cara, abierto: 0.6 * abre, luz: 0.5 * luz, t, colorTapa: "cromo" });
  g.restore();
  destello(g, x + mez(-90, 90, tr(t, f5.t("Innata") - 0.1, f5.t("Innata") + 0.5)), y + 40, pulso(t, f5.t("Innata") + 0.2, 0.25), 260);
  // «luz en la tapa»: la base de la tapa se enciende un instante
  const avisa = pulso(t, TluzT + 0.15, 0.18) * (1 - abre);
  if (avisa > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, x, y - 205 * esc, 220, "blanca", avisa); g.restore(); }
  // «te miras»: en el espejo, sus labios (primero en grises; en «color», rojos)
  const mira = su(tr(t, Tmiras - 0.2, Tmiras + 0.3)), vuelve = su(tr(t, Tcolor - 0.1, Tcolor + 0.4));
  if (mira > 0 && cara === "espejo") {
    const mx = x - 50 * esc, my = y - 152 * esc, mw = 100 * esc, mh = 328 * esc;
    g.save(); g.beginPath(); g.rect(mx, my, mw, mh); g.clip();
    g.globalAlpha = mira;
    g.translate(x, my + mh * 0.45); g.scale(mw / 260, mw / 260); g.translate(-540, -1295);
    chicaFrente(g, t, { labial: ROJO });
    g.restore();
    // sin color hasta «color»
    if (vuelve < 1) {
      g.save(); g.beginPath(); g.rect(mx, my, mw, mh); g.clip();
      g.globalAlpha = mira * (1 - vuelve); g.globalCompositeOperation = "saturation"; g.fillStyle = "rgb(128,128,128)"; g.fillRect(mx, my, mw, mh);
      g.restore();
    }
    // el reflejo del espejo, encima
    g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,255,255,${0.12 * mira})`; g.fillRect(mx, my, mw, mh); g.restore();
    destello(g, x + 20, my + mh * 0.45, pulso(t, Tcolor + 0.35, 0.12), 200);
  }
  // el golpe de luz en «enciende»
  const golpe = pulso(t, Tenciende + 0.1, 0.14);
  if (golpe > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,170,210,${0.45 * golpe})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  velo(g, 0.45);
  golpeLuz(g, t, T0, "236,196,110", 0.2);
  marca(g);
}
