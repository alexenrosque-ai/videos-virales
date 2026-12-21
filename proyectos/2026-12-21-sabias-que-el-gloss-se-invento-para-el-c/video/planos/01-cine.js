// «¿Sabías que el gloss se inventó para el cine?» «Hace casi cien años, un maquillador de Hollywood lo creó para que
// las actrices se vieran jugosas en pantalla.»
// Película vieja en blanco y negro. Se enciende el foco (fogonazo) sobre una actriz de los años treinta frente al telón,
// y la cámara se le acerca. «cien años»: «1930». «maquillador»: entra la mano con el pincel y le pasa el gloss por los
// labios (la cámara entra a la boca). «Hollywood»: «Hollywood». «jugosas»: le brillan los labios, «¡jugosas!».
// «pantalla»: la cámara se aleja y era una pantalla de cine, con el público delante.
import * as k from "#kit";
import { v } from "#voz";
import { createCanvas } from "@napi-rs/canvas";
import { destello } from "#piezas/gloss-luz.js";
import { velo, actriz, escenario, haz, pincel, salaCine, publico, peliculaVieja } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f1 = v.frase(1), f2 = v.frase(2);
const Tcine = f1.t("cine"), Tcien = f2.t("cien"), Tmaq = f2.t("maquillador"), Tholly = f2.t("hollywood"), Tjug = f2.t("jugosas"), Tpant = f2.t("pantalla"), Tfin = v.frase(3).inicio;
export const desde = 0;
export const momentos = { foco: 0.05, cine: Tcine, cien: Tcien, maquillador: Tmaq, jugosas: Tjug, pantalla: Tpant };

const F = createCanvas(1080, 1920);
// lo que pasa en la película (en su propio lienzo)
function pelicula(t) {
  const f = F.getContext("2d"); f.setTransform(1, 0, 0, 1, 0, 0);
  const luz = su(tr(t, 0.02, 0.3));
  escenario(f, t, luz);
  haz(f, 540, -100, 540, 1100, 420, luz);
  // la cámara: se acerca a su cara y luego a su boca mientras le ponen el gloss
  const acerca = su(tr(t, 0, Tcien)), boca = su(tr(t, Tmaq - 0.2, Tmaq + 0.6)) * (1 - su(tr(t, Tjug + 0.5, Tpant)));
  const Z = mez(mez(0.9, 1.04, acerca), 1.55, boca), cy = mez(mez(1080, 1040, acerca), 1260, boca);
  f.save(); f.translate(540, 960); f.scale(Z, Z); f.translate(-540, -cy);
  const pasa = su(tr(t, Tmaq + 0.2, Tjug - 0.15));
  const px = actriz(f, t, 540, 1295, 1, { gloss: pasa, cierra: pulso(t, 1.2, 0.12) + pulso(t, Tholly + 0.6, 0.12) });
  // la mano del maquillador con el pincel
  const entraM = su(tr(t, Tmaq - 0.25, Tmaq + 0.2)), saleM = su(tr(t, Tjug - 0.1, Tjug + 0.35));
  if (entraM > 0.001 && saleM < 0.999) pincel(f, px + (1 - entraM) * 700 + saleM * 800, 1290 - (1 - entraM) * 200, -0.45, 1);
  // los labios brillan
  for (const [dx, dy, d] of [[-60, 1282, 0], [50, 1300, 0.12], [5, 1268, 0.25]]) destello(f, 540 + dx, dy, pulso(t, Tjug + 0.15 + d, 0.22), 190);
  f.restore();
  k.fogonazo(f, 540, 300, t - 0.02, 1300, "255,250,235");
}

export function dibuja(g, t) {
  pelicula(t);
  // «pantalla»: era una pantalla de cine
  const aleja = su(tr(t, Tpant - 0.15, Tpant + 0.6)), S = mez(1, 0.7, aleja), cy = mez(960, 860, aleja);
  if (aleja > 0.001) {
    salaCine(g, aleja);
    g.save(); g.shadowColor = `rgba(230,230,240,${0.45 * aleja})`; g.shadowBlur = 80;
    g.fillStyle = "#ddd"; g.fillRect(540 - 540 * S - 8, cy - 960 * S - 8, 1080 * S + 16, 1920 * S + 16); g.restore();
  }
  g.drawImage(F, 540 - 540 * S, cy - 960 * S, 1080 * S, 1920 * S);
  if (aleja > 0.001) { g.save(); g.globalAlpha = aleja; publico(g); g.restore(); }
  peliculaVieja(g, t, 1);
  // las pastillas (en color sobre la película)
  const p1 = su(tr(t, Tcien - 0.05, Tcien + 0.2)) * (1 - su(tr(t, Tholly - 0.25, Tholly - 0.05)));
  if (p1 > 0.01) k.pastilla(g, 540, 1660, "1930", "", "255,214,140", p1, 96);
  const p2 = su(tr(t, Tholly - 0.05, Tholly + 0.2)) * (1 - su(tr(t, Tjug - 0.25, Tjug - 0.05)));
  if (p2 > 0.01) k.pastilla(g, 540, 1660, "Hollywood", "", "255,214,140", p2, 80);
  const p3 = su(tr(t, Tjug - 0.05, Tjug + 0.2)) * (1 - su(tr(t, Tfin - 0.25, Tfin - 0.05)));
  if (p3 > 0.01) k.pastilla(g, 540, 1660, "¡jugosas!", "", "255,170,215", p3, 84);
  velo(g, 0.45);
}
