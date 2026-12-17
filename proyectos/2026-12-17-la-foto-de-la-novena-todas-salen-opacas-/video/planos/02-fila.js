// «Justo antes de la foto, todas corren al baño a mirarse, y se arma la fila.»
// El pasillo de la casa, con la guirnalda: la puerta del baño a la izquierda (con luz adentro). Una sola cámara:
// - «corren al baño»: entran corriendo desde la derecha las amigas, de perfil, una detrás de otra.
// - «mirarse»: la primera golpea la puerta (ocupado).
// - «fila»: quedan en fila, impacientes, y la fila sigue fuera de cuadro: «la fila del baño».
import * as k from "#kit";
import { v } from "#voz";
import { chica } from "#piezas/chica-perfil.js";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { velo, marca, sala, puerta } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, pulso } = k;
const f2 = v.frase(2);
const T0 = f2.inicio, Tcorren = f2.t("corren"), Tbano = f2.t("bano"), Tmirarse = f2.t("mirarse"), Tfila = f2.t("fila"), Tfin = v.frase(3).inicio;
export const desde = (vv) => vv.frase(2).inicio;
export const momentos = { corren: Tcorren, mirarse: Tmirarse, fila: Tfila };
export const CALIDA = "255,220,160";
const DX = 250, DY = 1120;

// el torso de perfil (mirando a la izquierda)
export function cuerpo(g, x, y, s, color) {
  const cx = x + 40 * s, cy = y + 420 * s;
  const tg = g.createLinearGradient(cx - 260 * s, 0, cx + 260 * s, 0); tg.addColorStop(0, color); tg.addColorStop(1, "rgba(10,5,15,0.9)");
  g.fillStyle = tg; g.beginPath(); g.moveTo(cx - 70 * s, cy);
  g.bezierCurveTo(cx - 120 * s, cy + 60 * s, cx - 230 * s, cy + 90 * s, cx - 250 * s, cy + 260 * s);
  g.lineTo(cx - 270 * s, cy + 1400 * s); g.lineTo(cx + 290 * s, cy + 1400 * s); g.lineTo(cx + 270 * s, cy + 260 * s);
  g.bezierCurveTo(cx + 250 * s, cy + 90 * s, cx + 150 * s, cy + 50 * s, cx + 90 * s, cy); g.closePath(); g.fill();
}
// la fila: [x, y, escala, color, desfase]
const FILA = [[520, 960, 0.56, "#2f6f8f", 0], [750, 990, 0.56, "#9a3046", 1.1], [980, 1010, 0.56, "#b0782a", 2.3]];

export function dibuja(g, t) {
  const Z = mez(1.05, 1.12, su(tr(t, T0, Tfin)));
  vista(g, Z, 600, 1000);
  sala(g, t, 0.8, 1900, 800);
  g.fillStyle = "#1c0e0a"; g.fillRect(-600, 1640, 2280, 1000);
  puerta(g, DX, DY, CALIDA, 0.7);
  // las amigas, que llegan corriendo una detrás de otra
  for (const [i, [x, y, s, c, ph]] of FILA.entries()) {
    const a = entra(tr(t, T0 + 0.2 + i * 0.35, Tcorren + 0.35 + i * 0.35));
    const corre = 1 - su(tr(t, Tcorren + 0.2 + i * 0.35, Tcorren + 0.6 + i * 0.35));
    const imp = su(tr(t, Tfila - 0.2, Tfila + 0.2));
    const xx = x + mez(800, 0, a), yy = y - 18 * Math.abs(Math.sin(t * 12 + ph)) * corre - 10 * Math.abs(Math.sin(t * 7 + ph)) * imp;
    cuerpo(g, xx, yy, s, c);
    chica(g, xx, yy, s, { t, risa: 0.1, luz: CALIDA, luzAl: 0.2, pelo: 0.3 + corre });
  }
  sinVista(g);
  const P = (x, y) => [(x - 600) * Z + 540, (y - 1000) * Z + 960];
  // toc toc en la puerta: ocupado
  const toc = su(tr(t, Tmirarse - 0.1, Tmirarse + 0.2)) * (1 - su(tr(t, Tfila - 0.3, Tfila)));
  if (toc > 0.01) { const [px, py] = P(DX, DY - 180); k.pastilla(g, px, py, "¡ocupado!", "", "255,220,160", toc, 60); }
  const f = su(tr(t, Tfila - 0.15, Tfila + 0.25));
  if (f > 0.01) { const [px, py] = P(750, 1560); k.pastilla(g, px, py, "la fila del baño", "", "255,255,255", f, 64); }
  velo(g, 0.45);
  golpeLuz(g, t, T0, CALIDA, 0.1);
  marca(g);
}
