// «Cita a media luz: él se levanta un momento… y ella tiene dos minutos para retocarse.»
// Fotograma 0: la mesa de un restaurante a media luz, una vela encendida; ella sentada enfrente, él de espaldas en
// primer plano. Una sola cámara que se acerca a ella despacio:
// - «levanta»: él se levanta y sale de cuadro por arriba a la izquierda.
// - «dos minutos»: junto a ella aparece «2:00» y empieza la cuenta atrás.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, vela, restaurante, mesa, luzVela, elEspalda } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra } = k;
const f1 = v.frase(1);
const Tlevanta = f1.t("levanta"), Tmomento = f1.t("momento"), Tdos = f1.t("dos"), Tretocarse = f1.t("retocarse"), Tfin = v.frase(2).inicio;
export const desde = 0;
export const momentos = { levanta: Tlevanta, reloj: Tdos };

// ella: la pieza en su sitio (x 540, labios en y ~1300), escalada desde su boca
export function ella(g, t, s = 0.62, opts = {}) {
  g.save(); g.translate(540, 1300); g.scale(s, s); g.translate(-540, -1300); chicaFrente(g, t, opts); g.restore();
}
export const VELA = [770, 1720, 1.15];
// la cuenta atrás que empieza en «dos minutos»
export function reloj(g, t, x, y, al = 1) {
  const quedan = Math.max(0, 120 - Math.max(0, t - Tdos - 0.3)), m = Math.floor(quedan / 60), s = Math.floor(quedan % 60);
  k.pastilla(g, x, y, `${m}:${String(s).padStart(2, "0")}`, "", "255,214,140", al, 96);
}

export function dibuja(g, t) {
  const Z = mez(1, 1.12, su(tr(t, 0, Tfin))), cy = mez(1250, 1230, su(tr(t, 0, Tfin)));
  vista(g, Z, 540, cy);
  restaurante(g, t);
  ella(g, t, 0.62, { cierra: k.pulso(t, 3.9, 0.1) });
  mesa(g, 1560);
  vela(g, ...VELA, t, 2);
  luzVela(g, VELA[0], VELA[1] - 300, t, 1, 1000);
  // él: de espaldas en primer plano; en «levanta» se levanta y sale por arriba
  const sube = entra(tr(t, Tlevanta - 0.1, Tmomento + 0.3));
  if (sube < 1) elEspalda(g, mez(230, -260, sube), mez(1380, -500, sube), mez(1.35, 1.5, sube));
  sinVista(g);
  // «dos minutos»: la cuenta atrás
  const r = su(tr(t, Tdos - 0.15, Tdos + 0.25));
  if (r > 0.01) reloj(g, t, 860, 660 + 30 * (1 - r), r);
  velo(g, 0.45);
  marca(g);
}
