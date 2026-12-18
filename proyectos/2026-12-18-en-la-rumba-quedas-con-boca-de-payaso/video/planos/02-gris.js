// «Con poca luz, tu ojo deja de ver bien el rojo. Los rojos y los rosados se ven oscuros, casi grises.»
// La misma rumba, ella de frente. Una sola cámara:
// - «poca luz»: se apagan los neones. «ojo»: la cámara sube a su ojo. «rojo»: la cámara baja a la boca y el rojo se apaga.
// - «rojos», «rosados»: dos muestras de color, abajo; «oscuros… grises»: todo pasa a gris: «casi grises».
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, pista, haces, corrido, aGris, GLOSS_ROJO } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, claves } = k;
const f3 = v.frase(3), f4 = v.frase(4);
const T0 = f3.inicio, Tpoca = f3.t("poca"), Tojo = f3.t("ojo"), Trojo = f3.t("rojo"), Trojos = f4.t("rojos"), Trosados = f4.t("rosados"), Toscuros = f4.t("oscuros"), Tgrises = f4.t("grises"), Tfin = v.frase(5).inicio;
export const desde = (vv) => vv.frase(3).inicio;
export const momentos = { poca: Tpoca, ojo: Tojo, rojo: Trojo, rojos: Trojos, rosados: Trosados, oscuros: Toscuros, grises: Tgrises };
const camZ = claves([[T0, 1.15], [Tojo - 0.3, 1.15], [Tojo + 0.1, 2.6], [Trojo - 0.3, 2.6], [Trojo + 0.1, 2.2], [Trojos - 0.2, 2.2], [Trojos + 0.3, 1.3]]);
const camY = claves([[T0, 1080], [Tojo - 0.3, 1080], [Tojo + 0.1, 1005], [Trojo - 0.3, 1005], [Trojo + 0.1, 1295], [Trojos - 0.2, 1295], [Trojos + 0.3, 1150]]);
const camX = claves([[T0, 540], [Tojo - 0.3, 540], [Tojo + 0.1, 430], [Trojo - 0.3, 430], [Trojo + 0.1, 560], [Trojos - 0.2, 560], [Trojos + 0.3, 540]]);

export function dibuja(g, t) {
  const Z = camZ(t), cx = camX(t), cy = camY(t);
  const apaga = su(tr(t, Tpoca - 0.1, Tpoca + 0.5));
  vista(g, Z, cx, cy);
  pista(g, t, 1 - 0.7 * apaga);
  chicaFrente(g, t, { cierra: pulso(t, Tojo + 0.5, 0.1), labial: GLOSS_ROJO });
  corrido(g, 1);
  sinVista(g);
  haces(g, t, 0.65 * (1 - 0.85 * apaga));
  g.fillStyle = `rgba(4,2,10,${0.35 * apaga})`; g.fillRect(0, 0, 1080, 1920);
  // el rojo se apaga en «rojo» (a medias), y del todo en «grises»
  const gris = 0.45 * su(tr(t, Trojo - 0.1, Trojo + 0.4)) + 0.55 * su(tr(t, Toscuros - 0.1, Tgrises + 0.3));
  // las muestras de color
  const m1 = su(tr(t, Trojos - 0.1, Trojos + 0.2)), m2 = su(tr(t, Trosados - 0.1, Trosados + 0.2));
  const sale = 1 - su(tr(t, Tfin - 0.25, Tfin - 0.02));
  for (const [x, col, a] of [[380, "#d8264f", m1], [700, "#f06fa0", m2]]) {
    if (a <= 0.01) continue;
    g.save(); g.globalAlpha = a * sale; g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 20;
    g.fillStyle = col; g.beginPath(); g.arc(x, 1380, 110 * (0.6 + 0.4 * k.entra(a)), 0, 7); g.fill();
    g.shadowColor = "transparent"; g.lineWidth = 8; g.strokeStyle = "rgba(255,255,255,0.8)"; g.stroke(); g.restore();
  }
  aGris(g, gris, 0.3);
  const p = su(tr(t, Tpoca, Tpoca + 0.2)) * (1 - su(tr(t, Tojo - 0.3, Tojo - 0.05)));
  if (p > 0.01) k.pastilla(g, 540, 1640, "poca luz", "", "200,200,220", p, 66);
  const r = su(tr(t, Trojo, Trojo + 0.2)) * (1 - su(tr(t, Trojos - 0.3, Trojos - 0.05)));
  if (r > 0.01) k.pastilla(g, 540, 1640, "el rojo se apaga", "", "255,120,140", r, 62);
  if (m1 > 0.01) k.pastilla(g, 380, 1560, "rojo", "", "255,255,255", m1 * sale, 50);
  if (m2 > 0.01) k.pastilla(g, 700, 1560, "rosado", "", "255,255,255", m2 * sale, 50);
  const gg = su(tr(t, Tgrises, Tgrises + 0.2)) * sale;
  if (gg > 0.01) k.pastilla(g, 540, 1700, "casi grises", "", "200,200,200", gg, 66);
  velo(g, 0.45);
  marca(g);
}
