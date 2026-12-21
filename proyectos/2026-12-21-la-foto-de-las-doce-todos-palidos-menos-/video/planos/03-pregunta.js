// «Mamá, ¿por qué todos salimos pálidos y vos salís brillando?»
// Corta a la hija, de frente y grande, en la sala (desenfocada detrás), que sube el celular con la foto. Una sola cámara
// que se acerca despacio:
// - «Mamá»: el celular sube a su lado, con la foto. «pálidos»: en la foto, un aro gris a los pálidos.
// - «brillando»: el punto de luz en los labios de la mamá, en la foto; «¿por qué?».
import * as k from "#kit";
import { v } from "#voz";
import { createCanvas } from "@napi-rs/canvas";
import { destello } from "#piezas/gloss-luz.js";
import { telefono, reel } from "#piezas/celular.js";
import { velo, marca, sala, persona, fotoFamilia, LABIOS } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f5 = v.frase(5);
const T0 = f5.inicio, Tpq = f5.t("por"), Tpalidos = f5.t("pálidos"), Tbrillando = f5.t("brillando");
const Tfin = v.frase(6).inicio;
export const desde = (vv) => vv.frase(5).inicio;
export const momentos = { sube: T0 + 0.2, palidos: Tpalidos, brillando: Tbrillando };

const fondo = createCanvas(1080, 1920), foto = createCanvas(1080, 1920);
export function dibuja(g, t) {
  // la sala, desenfocada
  const f = fondo.getContext("2d"); f.setTransform(1.3, 0, 0, 1.3, -200, -250); sala(f, t, { luz: 0.8 });
  g.save(); g.filter = "blur(12px)"; g.drawImage(fondo, 0, 0); g.restore();
  g.fillStyle = "rgba(10,4,6,0.3)"; g.fillRect(0, 0, 1080, 1920);
  const Z = mez(1, 1.06, su(tr(t, T0, Tfin)));
  g.save(); g.translate(540, 1200); g.scale(Z, Z); g.translate(-540, -1200);
  // la hija, grande, a la izquierda; mira la foto (las cejas suben con la pregunta)
  persona(g, 300, 1150, 2.2, { tipo: "hija", sonrie: mez(0.6, 0.1, su(tr(t, Tpq - 0.2, Tpq + 0.3))), cierra: pulso(t, T0 + 1.6, 0.12) });
  g.restore();
  // el celular con la foto, que sube a la derecha
  const sube = entra(tr(t, T0 - 0.05, T0 + 0.55));
  const c = foto.getContext("2d"); c.setTransform(1, 0, 0, 1, 0, 0); fotoFamilia(c, t, 1);
  const cx = 830, cy = mez(2300, 1080, sube), esc = 0.6;
  telefono(g, cx, cy, esc, mez(0.3, 0.1, sube), (p) => reel(p, (r) => r.drawImage(foto, 0, 0)), 1);
  // en la foto: los pálidos y el brillo
  const P = (x, y) => [cx + (x - 540) * esc * 0.6 * Math.cos(0.1) - (y - 960) * esc * 0.6 * Math.sin(0.1), cy + (x - 540) * esc * 0.6 * Math.sin(0.1) + (y - 960) * esc * 0.6 * Math.cos(0.1)];
  const [bx, by] = P(LABIOS.x, LABIOS.y);
  const pa = su(tr(t, Tpalidos - 0.1, Tpalidos + 0.3)) * (1 - su(tr(t, Tbrillando - 0.2, Tbrillando)));
  if (pa > 0.01) k.pastilla(g, cx, cy + 420, "pálidos", "", "225,225,230", pa, 58);
  destello(g, bx, by, pulso(t, Tbrillando + 0.1, 0.35), 340);
  const b = su(tr(t, Tbrillando - 0.05, Tbrillando + 0.3)) * (1 - su(tr(t, Tfin - 0.25, Tfin - 0.05)));
  if (b > 0.01) k.pastilla(g, cx, cy + 420, "brillando", "", "255,170,215", b, 62);
  const q = su(tr(t, Tpq - 0.1, Tpq + 0.25)) * (1 - su(tr(t, Tfin - 0.25, Tfin - 0.05)));
  if (q > 0.01) k.pastilla(g, 300, 700, "¿por qué?", "", "255,255,255", q, 84);
  velo(g, 0.45);
  marca(g);
}
