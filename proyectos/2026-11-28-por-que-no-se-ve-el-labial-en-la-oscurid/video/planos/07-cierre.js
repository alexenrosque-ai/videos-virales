// «Envíaselo a tu amiga que siempre se retoca a oscuras.»
// La pista a oscuras, con haces de colores; ella de perfil (#piezas/chica-perfil.js), retocándose con la luz del
// gloss, que le ilumina la cara; la cámara se aleja despacio y reposa.
import * as k from "#kit";
import { v } from "#voz";
import { chica, BOCA_CHICA } from "#piezas/chica-perfil.js";
import { tapa } from "#piezas/gloss-luz.js";
import { velo, marca, haces } from "../mundo.js";
import { golpeLuz } from "#piezas/estudio.js";

export const desde = "enviaselo";

const { suave: su, tramo: tr, mez } = k;
const f10 = v.frase(10);
const T0 = f10.inicio, Tamiga = f10.t("amiga"), Tfin = v.duracion;
export const momentos = { amiga: Tamiga };
const CAB = { x: 640, y: 900 };

function cuerpo(g) {
  // hombros y un top oscuro con brillos, para que la cabeza no flote
  const x = CAB.x + 0.05 * 620, y = CAB.y + 0.62 * 620;
  g.save(); g.translate(x, y);
  g.scale(0.9, 0.9);
  const pg = g.createLinearGradient(0, -60, 0, 300); pg.addColorStop(0, "#b9775a"); pg.addColorStop(0.35, "#c98a6b"); pg.addColorStop(1, "#e7b293");
  g.fillStyle = pg; g.beginPath(); g.moveTo(-80, -60); g.quadraticCurveTo(-90, 80, -190, 170); g.quadraticCurveTo(-290, 260, -280, 1500); g.lineTo(330, 1500); g.quadraticCurveTo(320, 180, 230, 120); g.quadraticCurveTo(110, 70, 80, -60); g.closePath(); g.fill();
  g.strokeStyle = "rgba(150,80,60,0.35)"; g.lineWidth = 6; g.beginPath(); g.moveTo(-150, 190); g.quadraticCurveTo(-60, 160, 20, 200); g.stroke();
  const tg = g.createLinearGradient(-300, 200, 330, 600); tg.addColorStop(0, "#f6dc93"); tg.addColorStop(0.5, "#c99a45"); tg.addColorStop(1, "#6a4a1a");
  g.fillStyle = tg; g.beginPath(); g.moveTo(-290, 300); g.quadraticCurveTo(0, 250, 320, 290); g.lineTo(330, 1500); g.lineTo(-300, 1500); g.closePath(); g.fill();
  g.restore();
}

export function dibuja(g, t) {
  const Z = mez(1, 0.82, su(tr(t, T0, Tfin - 0.6)));
  g.fillStyle = "#07030d"; g.fillRect(0, 0, 1080, 1920);
  haces(g, t, 0.55);
  g.save(); g.translate(540, 1100); g.scale(Z, Z); g.translate(-540, -1100);
  chica(g, CAB.x, CAB.y, 1, { capa: "cara", gloss: 1, luzAl: 0.55, t, pelo: 0.5 });
  cuerpo(g);
  chica(g, CAB.x, CAB.y, 1, { capa: "pelo", t, pelo: 0.5 });
  // la varita encendida junto a sus labios, que se mueve un poco (se retoca)
  const bx = CAB.x + BOCA_CHICA[0] * 620, by = CAB.y + BOCA_CHICA[1] * 620;
  const r = Math.sin((t - T0) * 6) * 6;
  tapa(g, bx - 14 + r, by + 4, 0.55, -0.95, 0.8, t);
  g.restore();
  velo(g, 0.45);
  golpeLuz(g, t, T0, "170,80,255", 0.2);
  marca(g);
}
