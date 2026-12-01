// «Porque tu brillo no se pierde entre las luces de la pista: lo llevas contigo.»
// La pista vista de lejos: muchas luces de colores dando vueltas. En medio, el gloss de Innata encendido.
// - «brillo»: el gloss se enciende más y la cámara se acerca a él.
// - «luces de la pista»: las luces giran a su alrededor y se apagan un poco; él sigue igual de brillante.
// - «contigo»: la tapa se cierra con un destello y el gloss queda quieto, con su luz en la tapa.
import * as k from "#kit";
import { v } from "#voz";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca, pista, haces, NEON } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, pulso, azar } = k;
const f11 = v.frase(11);
const T0 = f11.inicio, Tbrillo = f11.t("brillo"), Tluces = f11.t("luces"), Tpista = f11.t("pista"), Tllevas = f11.t("llevas"), Tcontigo = f11.t("contigo"), Tfin = v.frase(12).inicio;
export const desde = (vv) => vv.frase(11).inicio;
export const momentos = { brillo: Tbrillo, luces: Tluces, cierra: Tcontigo };
const az = azar(77);
const LUCES = Array.from({ length: 26 }, (_, i) => ({ a: az() * 6.28, r: 260 + az() * 520, v: 0.4 + az() * 0.5, tam: 50 + az() * 70, c: NEON[i % 4], y: (az() - 0.5) * 0.6 }));

export function dibuja(g, t) {
  const acerca = su(tr(t, Tbrillo - 0.2, Tpista)), cierra = su(tr(t, Tllevas, Tcontigo + 0.3));
  const apagan = su(tr(t, Tluces - 0.2, Tpista + 0.2));
  pista(g, t, mez(1, 0.5, apagan));
  // las luces de la pista giran alrededor
  g.save(); g.globalCompositeOperation = "lighter";
  for (const L of LUCES) {
    const a = L.a + (t - T0) * L.v * mez(0.6, 1.6, apagan), r = L.r * mez(1.2, 0.9, acerca);
    const x = 540 + Math.cos(a) * r, y = 1080 + Math.sin(a) * r * 0.75 + L.y * 400;
    const al = mez(0.55, 0.22, apagan), lg = g.createRadialGradient(x, y, 0, x, y, L.tam);
    lg.addColorStop(0, `rgba(${L.c},${al})`); lg.addColorStop(1, `rgba(${L.c},0)`); g.fillStyle = lg; g.fillRect(x - L.tam, y - L.tam, 2 * L.tam, 2 * L.tam);
  }
  g.restore();
  haces(g, t, mez(0.7, 0.3, apagan));
  // el gloss en medio, encendido
  const esc = mez(1.0, 1.45, acerca), luz = mez(0.55, 0.85, su(tr(t, Tbrillo - 0.1, Tbrillo + 0.4))) * (1 - su(tr(t, Tllevas + 0.1, Tcontigo + 0.2)));
  const x = 540, y = 1180 + Math.sin(t * 1.5) * 10;
  g.save(); g.translate(x, y); g.rotate(0.05 * Math.sin(t * 1.2));
  gloss(g, 0, 0, esc, { nombre: "innata", cara: "marca", abierto: mez(0.55, 0, cierra), luz, t, colorTapa: "cromo" });
  g.restore();
  destello(g, x, y - 300 * esc, pulso(t, Tbrillo + 0.2, 0.2), 320);
  destello(g, x + 20, y - 200 * esc, pulso(t, Tcontigo + 0.35, 0.2), 300);
  velo(g, 0.45);
  golpeLuz(g, t, T0, "170,80,255", 0.2);
  marca(g);
}
