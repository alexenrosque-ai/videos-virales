// «Ella ni se levanta: saca su lip gloss de Innata.»
// En la mesa de la novena, a media luz: ella, de frente, sentada; las demás ya se fueron. Una sola cámara:
// - «ni se levanta»: se queda en su puesto: «ni se levanta».
// - «saca»: el gloss sube junto a su cara; «Innata»: destello.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { velo, marca, fondoSala } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, pulso } = k;
const f3 = v.frase(3);
const T0 = f3.inicio, Tlevanta = f3.t("levanta"), Tsaca = f3.t("saca"), Tinnata = f3.t("innata"), Tfin = v.frase(4).inicio;
export const desde = (vv) => vv.frase(3).inicio;
export const momentos = { levanta: Tlevanta, saca: Tsaca, innata: Tinnata };
export const OSC = 0.55;

export function cara(g, t, o = {}) { g.save(); g.translate(540, 1000); g.scale(0.95, 0.95); g.translate(-540, -1000); chicaFrente(g, t, o); g.restore(); }

export function dibuja(g, t) {
  const Z = mez(1.15, 1, su(tr(t, T0, Tfin)));
  vista(g, Z, 540, 1050);
  fondoSala(g, t);
  cara(g, t, { cierra: pulso(t, Tlevanta + 0.6, 0.1) });
  sinVista(g);
  g.fillStyle = `rgba(20,8,6,${OSC})`; g.fillRect(0, 0, 1080, 1920);
  const n = su(tr(t, Tlevanta - 0.1, Tlevanta + 0.25)) * (1 - su(tr(t, Tsaca - 0.1, Tsaca + 0.2)));
  if (n > 0.01) k.pastilla(g, 540, 1620, "ni se levanta", "", "255,220,160", n, 66);
  // el gloss sube y su destello
  const sube = entra(tr(t, Tsaca - 0.3, Tsaca + 0.5));
  if (sube > 0) {
    const gx = mez(-200, 280, sube), gy = mez(2200, 1250, sube);
    g.save(); g.translate(gx, gy); g.rotate(0.16 + Math.sin(t * 1.6) * 0.03);
    gloss(g, 0, 0, 0.8, { nombre: "innata", cara: "marca", abierto: 0, luz: 0, t, colorTapa: "cromo" });
    g.restore();
    destello(g, gx - 10, gy - 40, pulso(t, Tinnata + 0.15, 0.2), 300);
  }
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,220,160", 0.1);
  marca(g);
}
