// «Y hoy un espejo cabe a lo largo del envase del lip gloss de Innata.»
// El gloss en la oscuridad rosa, encendido. Una sola cámara:
// - «giras»: el gloss gira sobre sí mismo; la cara de la marca da paso a la del espejo.
// - «envase»: un brillo recorre el espejo de arriba abajo.
// - «espejo»: la cámara se acerca y en el espejo aparecen sus labios.
import * as k from "#kit";
import { v } from "#voz";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { chicaFrente } from "#piezas/chica-frente.js";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca, oscuridad } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, pulso } = k;
const f4 = v.frase(6);
const T0 = f4.inicio, Tgiras = f4.t("espejo") - 0.1, Tenvase = f4.t("largo"), Tespejo = f4.t("envase"), Tfin = v.frase(7).inicio;
export const desde = (vv) => vv.frase(6).inicio;
export const momentos = { gira: Tgiras, envase: Tenvase, espejo: Tespejo };

export function dibuja(g, t) {
  oscuridad(g, t, 0.55, 540, 1100);
  const lejos = su(tr(t, f4.t("gloss") - 0.2, f4.t("innata") + 0.3));
  const giro = tr(t, Tgiras - 0.1, Tgiras + 0.55), ancho = Math.abs(Math.cos(giro * Math.PI)), cara = giro < 0.5 ? "marca" : "espejo";
  const acerca = su(tr(t, Tespejo - 0.6, Tespejo + 0.3));
  const esc = mez(1.5, 2.1, acerca) * mez(1, 0.8, lejos), x = 540, y = mez(1200, 1130, acerca) + Math.sin(t * 1.5) * 8;
  g.save(); g.translate(x, y); g.rotate(0.05 * Math.sin(t * 1.2)); g.scale(Math.max(0.03, ancho), 1);
  gloss(g, 0, 0, esc, { nombre: "innata", cara, abierto: 0.35, luz: 0.4, t, colorTapa: "cromo" });
  g.restore();
  const mx = x - 50 * esc, my = y - 152 * esc, mw = 100 * esc, mh = 328 * esc;
  // «envase»: un brillo recorre el espejo de arriba abajo
  const baja = tr(t, Tenvase - 0.1, Tenvase + 0.6);
  if (cara === "espejo" && baja > 0 && baja < 1) destello(g, x, my + mh * baja, Math.sin(baja * Math.PI), 220);
  // «espejo»: sus labios en el espejo
  const mira = su(tr(t, Tespejo - 0.15, Tespejo + 0.35));
  if (mira > 0 && cara === "espejo") {
    g.save(); g.beginPath(); g.rect(mx, my, mw, mh); g.clip(); g.globalAlpha *= mira;
    g.translate(x, my + mh * 0.5); g.scale(mw / 230, mw / 230); g.translate(-540, -1280);
    chicaFrente(g, t, { gloss: 1 });
    g.restore();
    g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,220,235,${0.12 * mira})`; g.fillRect(mx, my, mw, mh); g.restore();
    destello(g, x + 20, my + mh * 0.52, pulso(t, Tespejo + 0.4, 0.15), 200);
  }
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,170,215", 0.15);
  marca(g);
}
