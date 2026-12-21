// «¡Todos juntos para la foto de las doce!» · «Medianoche del 24: todos apretados frente al arbolito, y mi tío con el celular.»
// Fotograma 0: el visor del celular en la sala, con el arbolito encendido; la familia entra corriendo desde los lados.
// Una sola cámara:
// - «juntos»: ya están todos en el cuadro. «doce»: arriba, la hora «12:00».
// - «24»: la hora cambia a «24 DIC · 12:00». «apretados»: se aprietan y rebotan. «arbolito»: el arbolito chispea.
// - «tío»: la cámara se aleja y el visor queda dentro del celular, que sostiene la mano del tío; «mi tío».
import * as k from "#kit";
import { v } from "#voz";
import { createCanvas } from "@napi-rs/canvas";
import { telefono, reel, LLENA } from "#piezas/celular.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, sala, familia, visor, manoTio, dedosTio } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f1 = v.frase(1), f2 = v.frase(2);
const Tjuntos = f1.t("juntos"), Tdoce = f1.t("doce"), T24 = f2.t("24"), Tapretados = f2.t("apretados"), Tarbolito = f2.t("arbolito"), Ttio = f2.t("tío"), Tcel = f2.t("celular");
export const desde = 0;
export const momentos = { llegan: 0.05, doce: Tdoce, apretados: Tapretados, arbolito: Tarbolito, tio: Ttio };

const lienzo = createCanvas(1080, 1920);
// lo que se ve en el visor (a pantalla completa)
function escena(g, t) {
  const Z = mez(1.0, 1.1, su(tr(t, 0, Ttio))), cy = mez(1000, 1060, su(tr(t, 0, Ttio)));
  vista(g, Z, 540, cy);
  sala(g, t, { chispa: pulso(t, Tarbolito + 0.05, 0.5) });
  familia(g, t, { junta: mez(0.3, 1, entra(tr(t, 0, Tjuntos + 0.5))), aprieta: pulso(t, Tapretados + 0.15, 0.6) });
  sinVista(g);
  const hora = t < Tdoce - 0.1 ? "" : t < T24 ? "12:00" : "24 DIC · 12:00";
  visor(g, t, 1, hora);
}

export function dibuja(g, t) {
  const aleja = su(tr(t, Ttio - 0.1, Tcel + 0.45));
  if (aleja <= 0.001) { escena(g, t); velo(g, 0.45); marca(g); return; }
  const c = lienzo.getContext("2d"); c.setTransform(1, 0, 0, 1, 0, 0); escena(c, t);
  // detrás del celular: la misma sala, desenfocada y más oscura
  g.save(); g.filter = `blur(${Math.round(14 * aleja)}px)`; g.drawImage(lienzo, 0, 0); g.restore();
  g.fillStyle = `rgba(10,4,6,${0.45 * aleja})`; g.fillRect(0, 0, 1080, 1920);
  const esc = mez(LLENA, 0.92, aleja), cy = mez(960, 900, aleja);
  // la mano del tío, que sube desde abajo (la palma detrás del celular, los dedos por los lados)
  const my = cy + 620 * esc + (1 - aleja) * 600, ms = esc * 1.0;
  manoTio(g, 540, my, ms);
  telefono(g, 540, cy, esc, 0, (p) => reel(p, (r) => r.drawImage(lienzo, 0, 0)), aleja);
  dedosTio(g, 540, my, ms);
  const m = su(tr(t, Ttio, Ttio + 0.3));
  if (m > 0.01) k.pastilla(g, 840, 1620, "mi tío", "", "255,214,140", m, 64);
  velo(g, 0.45);
}
