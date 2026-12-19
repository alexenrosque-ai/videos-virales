// «¿Qué perfume es ese? Me lo preguntaron tres veces antes de llegar al piso cinco. Piso dos: la señora de las bolsas
//  se me acercó a olerme. Piso tres: el señor de corbata dejó de mirar el celular. Piso cuatro: la chica de los
//  audífonos se los quitó para preguntarme.»
// Dentro del ascensor, una sola cámara. Ella a la derecha, de perfil, y su aroma (cintas rosas y doradas) va hacia la
// gente, a su izquierda. El indicador del piso, arriba en pantalla.
// - frase 1: el globo «¿Qué perfume es ese?» desde el fotograma 0; «tres», «veces»: dos globos más; el piso corre 1→5.
// - «Piso dos»: el piso vuelve a 2 y la cámara va a la señora; «acercó»: se inclina; «olerme»: cierra los ojos y huele.
// - «Piso tres»: al señor; «dejó de mirar»: levanta la vista del celular, sorprendido.
// - «Piso cuatro»: a la chica; «quitó»: se quita los audífonos; «preguntarme»: su globo.
import * as k from "#kit";
import { v } from "#voz";
import { vista, sinVista } from "#piezas/estudio.js";
import { ascensor, indicador, ella, persona, aroma, globo, velo, marca } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f1 = v.frase(1), f2 = v.frase(2), f3 = v.frase(3), f4 = v.frase(4);
const Ttres = f1.t("tres"), Tveces = f1.t("veces"), Tcinco = f1.t("cinco");
const T2 = f2.inicio, Tacerco = f2.t("acerco"), Toler = f2.t("olerme");
const T3 = f3.inicio, Tdejo = f3.t("dejo"), Tcel = f3.t("celular");
const T4 = f4.inicio, Tquito = f4.t("quito"), Tpreg = f4.t("preguntarme"), Tfin = v.frase(5).inicio;
export const desde = 0;
export const momentos = { tres: Ttres, veces: Tveces, cinco: Tcinco, piso2: T2, olerme: Toler, piso3: T3, mira: Tdejo, piso4: T4, quita: Tquito };

// dónde está cada uno (en el mundo)
const ELLA = { x: 820, y: 1000, esc: 0.78 };
const SENORA = { x: 330, y: 1060, esc: 0.95 }, SENOR = { x: -120, y: 990, esc: 1.0 }, CHICA = { x: -560, y: 1080, esc: 0.92 };
const cam = (() => {
  const c = (Z, x, y) => [Z, x, y];
  const claves = [
    [0, c(1.05, 620, 1080)], [Tcinco, c(1.0, 600, 1080)],
    [T2 + 0.1, c(1.0, 600, 1080)], [T2 + 0.9, c(1.22, 520, 1060)], [Toler + 0.6, c(1.3, 500, 1050)],
    [T3 + 0.1, c(1.25, 470, 1050)], [T3 + 0.9, c(1.2, 120, 1030)], [Tcel + 0.4, c(1.26, 90, 1030)],
    [T4 + 0.1, c(1.22, 80, 1030)], [T4 + 0.9, c(1.2, -440, 1050)], [Tfin, c(1.24, -450, 1050)],
  ];
  const Zs = k.claves(claves.map(([t, q]) => [t, Math.log(q[0])])), X = k.claves(claves.map(([t, q]) => [t, q[1]])), Y = k.claves(claves.map(([t, q]) => [t, q[2]]));
  return (t) => [Math.exp(Zs(t)), X(t), Y(t)];
})();

export function dibuja(g, t) {
  const [Z, cx, cy] = cam(t);
  vista(g, Z, cx, cy);
  ascensor(g, t, null);
  // la gente
  const inclina = su(tr(t, Tacerco - 0.2, Tacerco + 0.4)), huele = su(tr(t, Toler - 0.1, Toler + 0.25));
  persona(g, t, CHICA.x, CHICA.y, CHICA.esc, "puntos", { quita: su(tr(t, Tquito - 0.15, Tquito + 0.35)), sorpresa: su(tr(t, Tpreg - 0.2, Tpreg + 0.2)) });
  persona(g, t, SENOR.x, SENOR.y, SENOR.esc, "senor", { mira: su(tr(t, Tdejo - 0.1, Tdejo + 0.35)), sorpresa: su(tr(t, Tdejo + 0.2, Tcel + 0.2)) });
  persona(g, t, SENORA.x, SENORA.y, SENORA.esc, "camiseta", { inclina, huele });
  // el aroma: de ella hacia la izquierda; cada vez llega más lejos
  const largo = mez(mez(mez(560, 900, su(tr(t, T2, Tacerco))), 1350, su(tr(t, T3, Tdejo))), 1800, su(tr(t, T4, Tquito)));
  aroma(g, t, ELLA.x - 120, ELLA.y + 220, 0.9, largo);
  // ella: sonríe cuando le preguntan
  const risa = 0.35 * pulso(t, Ttres + 0.2, 0.5) + 0.35 * pulso(t, Toler + 0.3, 0.5) + 0.4 * pulso(t, Tpreg + 0.4, 0.6);
  ella(g, t, ELLA.x, ELLA.y, ELLA.esc, { risa, pelo: 0.5, luzAl: 0.25 });
  // los globos
  const sale = (t0) => entra(tr(t, t0, t0 + 0.28));
  globo(g, -330, 1330, "¿Qué perfume es ese?", sale(Tpreg), [1, 1], 54);
  sinVista(g);
  // los tres globos de la frase 1, en pantalla (uno por pregunta)
  const fuera = 1 - su(tr(t, T2 - 0.1, T2 + 0.2));
  globo(g, 470, 1190, "¿Qué perfume es ese?", sale(0.05) * fuera, [1, 1], 62);
  globo(g, 400, 1400, "¿Qué perfume es ese?", sale(Ttres) * fuera, [1, 1], 58);
  globo(g, 560, 1610, "¿Qué perfume es ese?", sale(Tveces) * fuera, [1, 1], 58);
  // el indicador del piso, en pantalla: corre 1→5 en la frase 1; luego 2, 3, 4
  let piso = 1 + Math.min(4, Math.floor(4 * tr(t, 0.6, Tcinco + 0.1)));
  let ultimo = Tcinco;
  for (const [n, t0] of [[2, T2], [3, T3], [4, T4]]) if (t >= t0) { piso = n; ultimo = t0; }
  const golpe = pulso(t, ultimo + 0.05, 0.3) + (t < T2 ? 0.6 * pulso(t, Math.floor(4 * tr(t, 0.6, Tcinco + 0.1)) / 4 * (Tcinco - 0.5) + 0.6, 0.15) : 0);
  indicador(g, 540, 720, piso, 1, Math.min(1, golpe));
  velo(g, 0.5);
  marca(g);
}
