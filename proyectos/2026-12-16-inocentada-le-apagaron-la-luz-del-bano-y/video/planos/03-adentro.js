// «Pero adentro, a oscuras, ella ya estaba sacando su lip gloss de Innata.»
// Adentro del baño, a oscuras: su cara apenas se adivina. Una sola cámara:
// - «adentro»: cruzamos la puerta (de negro a su cara). «oscuras»: aún más oscuro; solo los ojos brillan.
// - «sacando»: el gloss sube junto a su cara; «Innata»: destello.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, banio } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, pulso } = k;
const f3 = v.frase(3);
const T0 = f3.inicio, Tadentro = f3.t("adentro"), Toscuras = f3.t("oscuras"), Tsacando = f3.t("sacando"), Tinnata = f3.t("innata"), Tfin = v.frase(4).inicio;
export const desde = (vv) => vv.frase(3).inicio;
export const momentos = { adentro: Tadentro, oscuras: Toscuras, saca: Tsacando, innata: Tinnata };

export function cara(g, t, o = {}) { g.save(); g.translate(540, 1000); g.scale(0.95, 0.95); g.translate(-540, -1000); chicaFrente(g, t, o); g.restore(); }

export function dibuja(g, t) {
  const Z = mez(1.15, 1, su(tr(t, T0, Tfin)));
  vista(g, Z, 540, 1050);
  banio(g, t, 0);
  cara(g, t, { cierra: pulso(t, Toscuras + 0.6, 0.1) });
  sinVista(g);
  const osc = mez(0.78, 0.88, su(tr(t, Toscuras - 0.2, Toscuras + 0.3)));
  g.fillStyle = `rgba(4,2,8,${osc})`; g.fillRect(0, 0, 1080, 1920);
  // el gloss sube, apenas visible, y su destello
  const sube = entra(tr(t, Tsacando - 0.3, Tsacando + 0.5));
  if (sube > 0) {
    const gx = mez(-200, 280, sube), gy = mez(2200, 1250, sube);
    g.save(); g.translate(gx, gy); g.rotate(0.16 + Math.sin(t * 1.6) * 0.03);
    gloss(g, 0, 0, 0.8, { nombre: "innata", cara: "marca", abierto: 0, luz: 0, t, colorTapa: "cromo" });
    g.restore();
    g.fillStyle = "rgba(4,2,8,0.45)"; g.fillRect(0, 0, 1080, 1920);
    destello(g, gx - 10, gy - 40, pulso(t, Tinnata + 0.15, 0.2), 300);
  }
  // de negro al entrar
  g.fillStyle = `rgba(0,0,0,${1 - su(tr(t, T0, Tadentro + 0.4))})`; g.fillRect(0, 0, 1080, 1920);
  velo(g, 0.45);
  marca(g);
}
