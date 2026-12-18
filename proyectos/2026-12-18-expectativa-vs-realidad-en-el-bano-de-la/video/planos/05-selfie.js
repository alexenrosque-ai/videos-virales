// «El lip gloss de Innata: el brillo con el que naciste. Envíaselo a la amiga que siempre te alumbra con el celular.»
// La selfie de las dos: la pantalla del celular, con ellas dos dentro, los labios brillando. «naciste»: el flash de la foto.
// «Envíaselo»: abajo, «Gloss con luz LED y espejo · Envío gratis a toda Colombia».
import * as k from "#kit";
import { v } from "#voz";
import { destello } from "#piezas/gloss-luz.js";
import { chicaFrente } from "#piezas/chica-frente.js";
import { chica } from "#piezas/chica-perfil.js";
import { velo, marca, banoReal, luzRosa, torsoAmiga } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f9 = v.frase(9), f10 = v.frase(10);
const T0 = f9.inicio, Tgloss = f9.t("gloss"), Tbrillo = f9.t("brillo"), Tnaciste = f9.t("naciste"), T10 = f10.inicio, Tcelular = f10.t("celular"), Tfin = v.duracion;
export const desde = (vv) => vv.frase(9).inicio;
export const momentos = { foto: Tnaciste + 0.1, envia: T10 };

export function dibuja(g, t) {
  g.fillStyle = "#12081a"; g.fillRect(0, 0, 1080, 1920);
  // el celular: la pantalla con la selfie
  const X0 = 150, Y0 = 560, W = 780, H = 1060, en = entra(tr(t, T0 - 0.1, T0 + 0.35));
  g.save(); g.translate(540, 1090); g.scale(mez(0.85, 1, en), mez(0.85, 1, en)); g.translate(-540, -1090);
  g.fillStyle = "#1d1d24"; k.redondo(g, X0 - 26, Y0 - 26, W + 52, H + 52, 70); g.fill();
  g.save(); k.redondo(g, X0, Y0, W, H, 50); g.clip();
  g.save(); g.translate(540, 1090); g.scale(0.62, 0.62); g.translate(-540, -1090);
  banoReal(g, t, 1);
  g.restore();
  g.save(); g.translate(400, 1110); g.scale(0.52, 0.52); g.translate(-540, -1060);
  chicaFrente(g, t, { cierra: pulso(t, Tnaciste + 0.1, 0.08), gloss: 1 });
  g.restore();
  torsoAmiga(g, 755, 1010, 0.5);
  chica(g, 740, 1010, 0.5, { gloss: 1, t, luz: "255,150,200", luzAl: 0.35, pelo: 0.1, risa: 0.6 });
  luzRosa(g, 540, 1250, 0.7, 700);
  destello(g, 400, 1240, pulso(t, Tbrillo + 0.1, 0.25), 180);
  destello(g, 610, 1120, pulso(t, Tbrillo + 0.3, 0.25), 150);
  // el flash
  const fl = pulso(t, Tnaciste + 0.1, 0.25);
  if (fl > 0.01) { g.fillStyle = `rgba(255,255,255,${0.85 * fl})`; g.fillRect(X0, Y0, W, H); }
  g.restore();
  // el botón de la cámara
  g.strokeStyle = "rgba(255,255,255,0.9)"; g.lineWidth = 8; g.beginPath(); g.arc(540, Y0 + H - 90, 48, 0, 7); g.stroke();
  g.fillStyle = `rgba(255,255,255,${0.7 + 0.3 * fl})`; g.beginPath(); g.arc(540, Y0 + H - 90, mez(36, 28, fl), 0, 7); g.fill();
  g.restore();
  const p = (txt, a0, a1, y, c = "255,214,240", tam = 56) => { const a = su(tr(t, a0, a0 + 0.2)) * (1 - su(tr(t, a1 - 0.2, a1))); if (a > 0.01) k.pastilla(g, 540, y, txt, "", c, a, tam); };
  p("el brillo con el que naciste", Tbrillo, T10, 1730, "255,226,180", 56);
  p("Gloss con luz LED y espejo", T10, Tfin + 1, 1700, "255,214,240", 56);
  p("Envío gratis a toda Colombia", T10 + 0.4, Tfin + 1, 1790, "255,226,180", 52);
  velo(g, 0.45);
  marca(g);
}
