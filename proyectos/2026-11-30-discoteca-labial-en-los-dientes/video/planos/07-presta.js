// «Ahora tu amiga ya no pregunta: te lo pide prestado.»
// La pista con neón y la amiga de perfil, como al principio. Una sola cámara:
// - «amiga»: aparece su burbuja de siempre, «¿Tengo labial en los dientes?»; «no pregunta»: se tacha y se va.
// - «pide»: una burbuja nueva, «¿Me lo prestas?»; «prestado»: el gloss de Innata, encendido, entra desde la
//   izquierda hasta su boca, y a ella le brillan los labios y se ríe.
import * as k from "#kit";
import { v } from "#voz";
import { chica, BOCA_CHICA } from "#piezas/chica-perfil.js";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca, pista, haces } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, sale, pulso } = k;
const f10 = v.frase(10);
const T0 = f10.inicio, Tamiga = f10.t("amiga"), Tno = f10.t("no"), Tpregunta = f10.t("pregunta"), Tpide = f10.t("pide"), Tprestado = f10.t("prestado"), Tfin = v.frase(11).inicio;
export const desde = (vv) => vv.frase(10).inicio;
export const momentos = { burbuja: Tamiga, tacha: Tno, pide: Tpide, prestado: Tprestado };

function burbuja(g, x, y, s, al, texto, tacha = 0) {
  g.save(); g.globalAlpha *= al; g.translate(x, y); g.scale(s, s);
  g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 20; g.fillStyle = "#ffffff";
  k.redondo(g, -300, -66, 600, 132, 66); g.fill(); g.beginPath(); g.moveTo(190, 50); g.lineTo(270, 115); g.lineTo(140, 64); g.closePath(); g.fill();
  g.shadowBlur = 0; g.fillStyle = "#2b1621"; g.font = "800 44px Figtree"; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText(texto, 0, 2);
  if (tacha > 0.01) { g.strokeStyle = "#ff2d4a"; g.lineWidth = 12; g.lineCap = "round"; g.beginPath(); g.moveTo(-270, 18); g.lineTo(-270 + 540 * tacha, -14); g.stroke(); }
  g.restore();
}

export function dibuja(g, t) {
  const Z = mez(1.0, 1.12, su(tr(t, T0, Tfin - 0.3)));
  const llega = entra(tr(t, Tprestado - 0.35, Tprestado + 0.25)), brilla = su(tr(t, Tprestado, Tprestado + 0.4));
  const cx = 800, cy = 1200, esc = 1.3;
  g.save(); g.translate(540, 1100); g.scale(Z, Z); g.translate(-540, -1100);
  pista(g, t);
  chica(g, cx, cy, esc, { t, pelo: 1, gloss: brilla, risa: 0.7 * brilla, luz: "255,150,210", luzAl: 0.3 + 0.4 * brilla });
  // el gloss llega desde la izquierda, encendido, hasta su boca
  const bx = cx + BOCA_CHICA[0] * 620 * esc, by = cy + BOCA_CHICA[1] * 620 * esc;
  if (llega > 0) {
    const gx = mez(-300, bx - 210, llega), gy = mez(1500, by + 120, llega);
    g.save(); g.translate(gx, gy); g.rotate(mez(-0.9, -0.55, llega));
    gloss(g, 0, 0, 0.75, { nombre: "innata", cara: "marca", abierto: 0.5, luz: 0.6, t, colorTapa: "cromo" });
    g.restore();
  }
  g.restore();
  haces(g, t, 0.6);
  // la burbuja de siempre: llega, se tacha y se va
  const b1 = entra(tr(t, Tamiga - 0.15, Tamiga + 0.15)), tacha = su(tr(t, Tno - 0.05, Tpregunta + 0.1)), va = sale(tr(t, Tpregunta + 0.35, Tpregunta + 0.7));
  if (b1 > 0 && va < 1) burbuja(g, 400, 700 - 200 * va, mez(0.6, 1, b1), b1 * (1 - va), "¿Tengo labial en los dientes?", tacha);
  // la burbuja nueva
  const b2 = entra(tr(t, Tpide - 0.2, Tpide + 0.15));
  if (b2 > 0) burbuja(g, 400, 720, mez(0.6, 1.1, b2), b2, "¿Me lo prestas?");
  const P = (x, y) => [(x - 540) * Z + 540, (y - 1100) * Z + 1100];
  destello(g, ...P(bx, by), pulso(t, Tprestado + 0.3, 0.2), 300);
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,60,170", 0.2);
  marca(g);
}
