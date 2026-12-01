// «Este lip gloss esconde un secreto en la tapa. Lo abres… y se enciende.»
// La oscuridad con el gloss de Innata, enorme. Una sola cámara:
// - Fotograma 0: el gloss entra desde abajo girando sobre sí mismo (marca, espejo, marca) y frena de frente.
// - «secreto»: la cámara se acerca a la tapa y un brillo la recorre.
// - «abres»: la tapa sube y asoma la varita. «enciende»: la luz rosa estalla y baña todo.
import * as k from "#kit";
import { v } from "#voz";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { velo, marca, oscuridad } from "../mundo.js";

export const desde = 0;
const { suave: su, tramo: tr, mez, entra, pulso } = k;
const f1 = v.frase(1), f2 = v.frase(2);
const Tsecreto = f1.t("secreto"), Ttapa = f1.t("tapa"), Tabres = f2.t("abres"), Tenciende = f2.t("enciende"), Tfin = v.frase(3).inicio;
export const momentos = { entra: 0, secreto: Tsecreto, abre: Tabres, enciende: Tenciende };

export function dibuja(g, t) {
  const abre = su(tr(t, Tabres - 0.1, Tabres + 0.5)), luz = su(tr(t, Tenciende - 0.06, Tenciende + 0.2));
  oscuridad(g, t, luz, 540, 900);
  // entra girando rápido y frena: una vuelta y media
  const llega = entra(tr(t, 0, 1.2)), vueltas = 1.5 * (1 - llega);
  const ancho = Math.cos(vueltas * Math.PI * 2), cara = Math.cos(vueltas * Math.PI) > 0 ? "marca" : "espejo";
  // la cámara: se acerca a la tapa en «secreto», vuelve un poco al abrir
  const acerca = su(tr(t, Tsecreto - 0.3, Ttapa + 0.2)) * (1 - 0.6 * su(tr(t, Tabres - 0.2, Tabres + 0.5)));
  const esc = mez(1.55, 2.1, acerca) * mez(1, 0.92, abre);
  const x = 540, y = mez(1750, 1200, llega) + acerca * 330 + abre * 90;
  g.save(); g.translate(x, y); g.rotate(0.06 * Math.sin(t * 1.3)); g.scale(Math.max(0.03, Math.abs(ancho)), 1);
  gloss(g, 0, 0, esc, { nombre: "innata", cara, abierto: 0.7 * abre, luz: 0.6 * luz, t, colorTapa: "cromo" });
  g.restore();
  // «secreto»: un brillo recorre la tapa de lado a lado
  const recorre = tr(t, Tsecreto - 0.1, Tsecreto + 0.7);
  if (recorre > 0 && recorre < 1) destello(g, x + mez(-70, 70, recorre) * esc, y - 330 * esc, Math.sin(recorre * Math.PI), 240);
  // «enciende»: el estallido de luz rosa
  k.fogonazo(g, x, y - 260 * esc * 0.92, t - Tenciende, 1400, "255,170,215");
  const golpe = pulso(t, Tenciende + 0.06, 0.12);
  if (golpe > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,190,225,${0.35 * golpe})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  velo(g, 0.45);
  marca(g);
}
