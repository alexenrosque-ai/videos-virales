// «El lip gloss de Innata, con su propia luz. El brillo con el que naciste.»
// En la oscuridad, el lip gloss de Innata grande, de frente. «Innata»: destello en la marca. «luz»: se abre la tapa y
// se enciende la luz LED, que alumbra todo de rosa. «naciste»: el logo de Innata y chispitas.
import * as k from "#kit";
import { v } from "#voz";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { velo, LOGO, REC } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra, azar } = k;
const f6 = v.frase(6);
const T0 = f6.inicio, Tinn = f6.t("Innata"), Tluz = f6.t("luz"), Tnac = f6.t("naciste"), Tbrillo = f6.t("brillo");
export const desde = (vv) => vv.frase(6).inicio;
export const momentos = { llega: T0, innata: Tinn, luz: Tluz, brillo: Tbrillo, naciste: Tnac };
const az = azar(77), CH = Array.from({ length: 30 }, () => ({ a: az() * 6.28, r: 120 + az() * 380, f: az() * 6, s: 3 + az() * 6 }));

export function dibuja(g, t) {
  const luz = su(tr(t, Tluz - 0.15, Tluz + 0.25));
  const bg = g.createRadialGradient(540, 900, 50, 540, 900, 1100); bg.addColorStop(0, `rgba(${Math.round(mez(20, 90, luz))},${Math.round(mez(12, 30, luz))},${Math.round(mez(24, 70, luz))},1)`); bg.addColorStop(1, "#030205");
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  const ll = entra(tr(t, T0, T0 + 0.6));
  const y = mez(1600, 1200, ll) - 40 * su(tr(t, Tbrillo - 0.3, Tbrillo + 0.3));
  gloss(g, 540, y, 0.75, { nombre: "innata", abierto: su(tr(t, Tluz - 0.35, Tluz + 0.1)), luz, t, ang: 0.08 * Math.sin(t * 1.2) });
  destello(g, 540, y + 40, pulso(t, Tinn + 0.15, 0.35), 280);
  // chispitas que salen de la luz
  const ch = su(tr(t, Tnac - 0.2, Tnac + 0.3));
  if (ch > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; for (const c of CH) { const r = c.r * (0.6 + 0.4 * ch); const a = ch * (0.5 + 0.5 * Math.sin(t * 6 + c.f)); g.fillStyle = `rgba(255,200,235,${a})`; g.beginPath(); g.arc(540 + Math.cos(c.a) * r, y - 200 + Math.sin(c.a) * r * 0.7, c.s, 0, 7); g.fill(); } g.restore(); }
  // el logo grande
  const lg = su(tr(t, Tbrillo - 0.2, Tbrillo + 0.3));
  if (lg > 0.01) { const w = 520, h = (w * REC.h) / REC.w; g.save(); g.globalAlpha = lg; g.shadowColor = "rgba(255,150,210,0.7)"; g.shadowBlur = 30; g.drawImage(LOGO, REC.x, REC.y, REC.w, REC.h, 540 - w / 2, 1460, w, h); g.restore(); }
  const al = su(tr(t, Tluz - 0.1, Tluz + 0.15)) * (1 - su(tr(t, Tbrillo - 0.3, Tbrillo)));
  if (al > 0.01) k.pastilla(g, 540, 1700, "con su propia luz", "", "255,214,240", al, 62);
  velo(g, 0.45);
}
