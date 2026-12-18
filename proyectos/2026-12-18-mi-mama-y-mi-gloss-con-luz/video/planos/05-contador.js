// «Y anoche la pillé alumbrando el contador de la luz.»
// El patio de noche: en la pared, el contador de la luz; la mamá, en bata y rulos, lo alumbra con el gloss.
// - «pillé»: la cámara se acerca de golpe. «contador»: los números del contador brillan y la rueda gira.
import * as k from "#kit";
import { v } from "#voz";
import { gloss } from "#piezas/gloss-luz.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, mama, garaje, haz } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f = v.frase(5);
const T0 = f.inicio, Tpille = f.t("pille"), Tcontador = f.t("contador"), Tluz = f.t("luz"), Tfin = v.frase(6).inicio;
export const desde = (vv) => vv.frase(5).inicio;
export const momentos = { pille: Tpille, contador: Tcontador, luz: Tluz };

function contador(g, x, y, t, brillo) {
  g.save(); g.translate(x, y);
  g.fillStyle = "#8d9096"; k.redondo(g, -150, -200, 300, 400, 22); g.fill();
  g.fillStyle = "#6c6f75"; k.redondo(g, -130, -180, 260, 360, 16); g.fill();
  g.fillStyle = "#dfe6ea"; g.beginPath(); g.arc(0, -20, 110, 0, 7); g.fill();
  g.fillStyle = "#1c1c20"; k.redondo(g, -85, -80, 170, 46, 6); g.fill();
  g.font = "bold 36px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
  const n = 4872 + Math.floor(Math.max(0, t - 11.5) * 7);
  g.fillStyle = brillo > 0.05 ? "#fff3c0" : "#e8e8e8"; g.fillText(String(n).padStart(5, "0").split("").join(" "), 0, -56);
  g.save(); g.translate(0, 30); g.scale(1, 0.25); g.rotate(t * 5);
  g.fillStyle = "#b8bcc2"; g.beginPath(); g.arc(0, 0, 80, 0, 7); g.fill(); g.fillStyle = "#c0392b"; g.fillRect(-6, -80, 12, 30); g.restore();
  g.fillStyle = "#2b2b30"; g.font = "bold 22px sans-serif"; g.fillText("kWh", 0, 100);
  if (brillo > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,220,240,${0.25 * brillo})`; g.beginPath(); g.arc(0, -20, 120, 0, 7); g.fill(); g.restore(); }
  g.restore();
}

export function dibuja(g, t) {
  const pi = entra(tr(t, Tpille - 0.05, Tpille + 0.35)), ac = su(tr(t, Tcontador - 0.2, Tluz));
  const Z = mez(mez(1.0, 1.15, pi), 1.3, ac), cx = mez(560, 470, ac), cy = mez(1050, 960, ac);
  vista(g, Z, cx, cy);
  garaje(g);
  g.fillStyle = "#3a3646"; g.fillRect(-1200, -1200, 3480, 2650); // la pared del patio
  contador(g, 330, 880, t, pulso(t, Tcontador + 0.2, 0.5) + 0.4 * su(tr(t, Tcontador, Tcontador + 0.3)));
  const al = su(tr(t, T0 - 0.05, T0 + 0.3));
  haz(g, 520, 1080, 330, 860, 280, al);
  mama(g, 840, 1000, 0.55, { t, luzAl: 0.3 });
  g.save(); g.translate(600, 1150); g.rotate(-0.93);
  gloss(g, 0, 0, 0.34, { nombre: "innata", cara: "marca", abierto: 0.5, luz: al, t, colorTapa: "cromo" });
  g.restore();
  sinVista(g);
  const a = su(tr(t, Tcontador, Tcontador + 0.2)) * (1 - su(tr(t, Tfin - 0.15, Tfin)));
  if (a > 0.01) k.pastilla(g, 540, 1700, "¿el contador de la luz?", "", "255,220,160", a, 60);
  velo(g, 0.45);
  marca(g);
}
