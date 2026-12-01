// «En la discoteca, tu amiga te lo pregunta cada cinco minutos.»
// La pista con neón; la amiga de perfil (#piezas/chica-perfil.js) pregunta. Las burbujas «¿Tengo labial en los
// dientes?» se van sumando, una tras otra, hasta cinco en «minutos».
import * as k from "#kit";
import { v } from "#voz";
import { chica } from "#piezas/chica-perfil.js";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca, pista, haces } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra } = k;
const f2 = v.frase(2);
const T0 = f2.inicio, Tamiga = f2.t("amiga"), Tpregunta = f2.t("pregunta"), Tminutos = f2.t("minutos"), Tfin = v.frase(3).inicio;
export const desde = (vv) => vv.frase(2).inicio;
const BURBUJAS = [0, 1, 2, 3, 4].map((i) => ({ t: mez(Tpregunta - 0.1, Tminutos, i / 4), x: [310, 600, 300, 620, 360][i], y: [640, 760, 880, 1000, 1120][i] }));
export const momentos = { amiga: Tamiga, burbujas: BURBUJAS.map((b) => b.t) };

function burbuja(g, x, y, s, al) {
  g.save(); g.globalAlpha *= al; g.translate(x, y); g.scale(s, s);
  g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 20; g.fillStyle = "#ffffff";
  k.redondo(g, -230, -55, 460, 110, 55); g.fill(); g.beginPath(); g.moveTo(150, 40); g.lineTo(220, 95); g.lineTo(110, 52); g.closePath(); g.fill();
  g.shadowBlur = 0; g.fillStyle = "#2b1621"; g.font = "800 36px Figtree"; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText("¿Tengo labial en los dientes?", 0, 2);
  g.restore();
}

export function dibuja(g, t) {
  const Z = mez(1.1, 1.0, su(tr(t, T0, Tfin)));
  g.save(); g.translate(540, 960); g.scale(Z, Z); g.translate(-540, -960);
  pista(g, t);
  // la amiga de perfil, a la derecha, mirando a la izquierda
  const entraA = entra(tr(t, T0 - 0.05, Tamiga + 0.2));
  chica(g, mez(1250, 820, entraA), 1180, 1.25, { t, pelo: 1, risa: 0.15 * Math.max(0, Math.sin(t * 6)), luz: "255,120,200", luzAl: 0.35 });
  g.restore();
  haces(g, t, 0.6);
  // las burbujas, una tras otra
  for (const b of BURBUJAS) { const u = entra(tr(t, b.t - 0.05, b.t + 0.2)); if (u > 0) burbuja(g, b.x, b.y, mez(0.6, 1, u), u); }
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,60,170", 0.25);
  marca(g);
}
