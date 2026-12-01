// «¿Cómo cabe una luz entera en la tapa de un lip gloss?»
// En la oscuridad, el gloss de Innata enorme, de frente; la cámara baja hacia la tapa desde el fotograma 0. En «luz»
// la tapa sube un poco y la luz rosa estalla dentro; en «tapa», un destello recorre la tapa encendida.
import * as k from "#kit";
import { v } from "#voz";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { velo, marca, oscuridad } from "../mundo.js";

export const desde = 0;
const { suave: su, tramo: tr, mez, entra, pulso } = k;
const f1 = v.frase(1);
const Tluz = f1.t("luz"), Ttapa = f1.t("tapa"), Tfin = v.frase(2).inicio;
export const momentos = { luz: Tluz, tapa: Ttapa };

export function dibuja(g, t) {
  const luz = su(tr(t, Tluz - 0.08, Tluz + 0.25)), abre = su(tr(t, Tluz - 0.3, Tluz + 0.1));
  oscuridad(g, t, luz, 540, 1000);
  const acerca = entra(tr(t, 0, Ttapa + 0.4));
  const esc = mez(2.6, 2.0, acerca), x = 540, y = mez(1950, 1820, acerca) + Math.sin(t * 1.3) * 8;
  g.save(); g.translate(x, y); g.rotate(0.05 * Math.sin(t * 1.2));
  gloss(g, 0, 0, esc, { nombre: "innata", cara: "marca", abierto: 0.4 * abre, luz: 0.7 * luz, t, colorTapa: "cromo" });
  g.restore();
  k.fogonazo(g, x, y - 300 * esc, t - Tluz, 1500, "255,170,215");
  const recorre = tr(t, Ttapa - 0.1, Ttapa + 0.6);
  if (recorre > 0 && recorre < 1) destello(g, x + mez(-70, 70, recorre) * esc, y - 340 * esc, Math.sin(recorre * Math.PI), 260);
  velo(g, 0.45);
  marca(g);
}
