// «Envíaselo a tu amiga que se arregla hasta para dormir.»
// La mamá en la cama, de lado sobre la almohada, con el antifaz subido en la frente y los labios brillando en lo oscuro;
// la lucecita del gloss en la mesita. «amiga»: un corazón y «@tu amiga»; «dormir»: se baja el antifaz. La cámara se aleja.
import * as k from "#kit";
import { v } from "#voz";
import { BOCA_CHICA } from "#piezas/chica-perfil.js";
import { gloss } from "#piezas/gloss-luz.js";
import { velo, marca, mama, oscuro } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, pulso } = k;
const f7 = v.frase(7);
const T0 = f7.inicio, Tamiga = f7.t("amiga"), Tdormir = f7.t("dormir");
export const desde = (vv) => vv.frase(7).inicio;
export const momentos = { cama: T0, amiga: Tamiga, dormir: Tdormir };

function corazon(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(0, 30); g.bezierCurveTo(-60, -10, -40, -60, 0, -30); g.bezierCurveTo(40, -60, 60, -10, 0, 30); g.fillStyle = "#ff6fae"; g.fill(); g.restore(); }

export function dibuja(g, t) {
  const Z = mez(1.25, 1.0, su(tr(t, T0, v.duracion)));
  g.setTransform(Z, 0, 0, Z, 540 - 560 * Z, 960 - 960 * Z);
  g.fillStyle = "#06040a"; g.fillRect(-300, -300, 1680, 2520);
  // la almohada y la cobija
  g.fillStyle = "#3a3350"; k.redondo(g, 120, 760, 820, 420, 160); g.fill();
  g.fillStyle = "#5a2f6e"; g.beginPath(); g.moveTo(-200, 1180); g.quadraticCurveTo(540, 1040, 1300, 1160); g.lineTo(1300, 2300); g.lineTo(-200, 2300); g.closePath(); g.fill();
  // la mamá recostada (la cabeza ladeada sobre la almohada)
  const ESC = 0.68, MX = 600, MY = 900;
  g.save(); g.translate(MX, MY); g.rotate(-0.35); g.translate(-MX, -MY);
  mama(g, MX, MY, ESC, { t, pelo: 0.1, gloss: 1, risa: 0.6, luz: "255,240,250", luzAl: 0.3 });
  // el antifaz: en la frente; en «dormir» baja a los ojos
  const baja = su(tr(t, Tdormir - 0.2, Tdormir + 0.3)), H = 620 * ESC;
  g.save(); g.translate(MX - 0.12 * H, MY + mez(-0.33, -0.15, baja) * H);
  g.fillStyle = "#e86aa6"; k.redondo(g, -0.16 * H, -0.05 * H, 0.3 * H, 0.1 * H, 0.05 * H); g.fill();
  g.strokeStyle = "#e86aa6"; g.lineWidth = 0.02 * H; g.beginPath(); g.moveTo(0.14 * H, 0); g.lineTo(0.3 * H, 0.02 * H); g.stroke();
  g.restore();
  g.restore();
  // la mesita con el gloss encendido
  gloss(g, 930, 1080, 0.32, { nombre: "innata", abierto: 1, luz: 1, t });
  const BX = MX + BOCA_CHICA[0] * 620 * ESC, BY = MY + BOCA_CHICA[1] * 620 * ESC;
  g.setTransform(1, 0, 0, 1, 0, 0);
  oscuro(g, 0.75, 540, 1000, 900, 0.85);
  g.setTransform(Z, 0, 0, Z, 540 - 560 * Z, 960 - 960 * Z);
  g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, BX + 20, BY + 40, 120, "255,170,220", 0.35); g.restore();
  g.setTransform(1, 0, 0, 1, 0, 0);
  const c = entra(tr(t, Tamiga - 0.15, Tamiga + 0.35));
  if (c > 0.01) { corazon(g, 820, 620 - 20 * Math.sin(t * 3), 1.4 * c * (1 + 0.08 * pulso(t, Tamiga + 0.4, 0.3))); k.pastilla(g, 540, 1700, "@tu amiga", "", "255,190,225", c, 64); }
  velo(g, 0.45); marca(g, 0.3);
}
