// «El lip gloss de Innata: el brillo con el que naciste.»
// El gloss de Innata con su luz encendida y su espejo, en la oscuridad dorada; debajo, el logo de Innata grande,
// que se enciende en «Innata». (Aquí no va la marca de agua: el logo ya está, grande.)
import * as k from "#kit";
import { v } from "#voz";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { velo, LOGO, REC } from "../mundo.js";
import { golpeLuz } from "#piezas/estudio.js";

export const desde = (vv) => vv.frase(9).inicio;

const { suave: su, tramo: tr, mez, pulso } = k;
const f9 = v.frase(9);
const T0 = f9.inicio, Tbrillo = f9.t("brillo"), Tfin = v.frase(10).inicio;
export const momentos = { logo: T0 + 0.1 };

export function dibuja(g, t) {
  g.fillStyle = "#0b0410"; g.fillRect(0, 0, 1080, 1920);
  const fg = g.createRadialGradient(540, 900, 0, 540, 900, 1000);
  fg.addColorStop(0, "rgba(255,130,185,0.55)"); fg.addColorStop(0.5, "rgba(140,50,100,0.35)"); fg.addColorStop(1, "rgba(15,5,20,0)");
  g.fillStyle = fg; g.fillRect(0, 0, 1080, 1920);
  const llega = k.entra(tr(t, T0 - 0.05, T0 + 0.5));
  const y = mez(1100, 960, llega) + Math.sin((t - T0) * 1.5) * 8;
  gloss(g, 540, y, 0.95, { nombre: "innata", cara: "espejo", abierto: 0.55, luz: 0.45, t, ang: Math.sin((t - T0) * 1.2) * 0.05 });
  // el logo, grande, debajo
  const aparece = su(tr(t, T0, T0 + 0.5));
  const w = 640, h = (w * REC.h) / REC.w;
  g.save(); g.globalAlpha = aparece; g.shadowColor = "rgba(255,190,210,0.6)"; g.shadowBlur = 30;
  g.drawImage(LOGO, REC.x, REC.y, REC.w, REC.h, 540 - w / 2, 1290 + (1 - aparece) * 30, w, h);
  g.restore();
  destello(g, 540 - w / 2 + 70, 1300, pulso(t, Tbrillo, 0.14), 220);
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,150,200", 0.25);
}
