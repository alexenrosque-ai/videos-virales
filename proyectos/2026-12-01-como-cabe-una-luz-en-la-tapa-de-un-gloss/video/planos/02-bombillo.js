// «Un bombillo de los de siempre no cabría: es enorme y quema. Casi toda la energía que gasta se le va en calor, no
//  en luz.»
// La oscuridad, el gloss pequeño abajo a la derecha. Una sola cámara:
// - «bombillo»: un bombillo encendido baja desde arriba, colgando; «no cabría»: baja sobre la tapa, choca y rebota.
// - «enorme»: se queda al lado, el doble de alto que el gloss; «quema»: se pone al rojo y salen ondas de calor; el
//   gloss se aparta.
// - «calor»: la cámara se acerca al bombillo; las ondas suben por todas partes. «luz»: apenas un rayito amarillo.
import * as k from "#kit";
import { v } from "#voz";
import { gloss } from "#piezas/gloss-luz.js";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca, oscuridad, bombillo } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, sale, pulso } = k;
const f2 = v.frase(2), f3 = v.frase(3);
const T0 = f2.inicio, Tbombillo = f2.t("bombillo"), Tcabria = f2.t("cabria"), Tenorme = f2.t("enorme"), Tquema = f2.t("quema");
const Tenergia = f3.t("energia"), Tcalor = f3.t("calor"), Tluz = f3.t("luz"), Tfin = v.frase(4).inicio;
export const desde = (vv) => vv.frase(2).inicio;
const Tchoca = Tcabria + 0.25;
export const momentos = { baja: Tbombillo, choca: Tchoca, quema: Tquema, calor: Tcalor, luz: Tluz };

export function dibuja(g, t) {
  oscuridad(g, t, 0.15, 540, 900);
  const acerca = su(tr(t, Tenergia - 0.2, Tcalor + 0.3));
  const Z = mez(1, 1.35, acerca), cx = mez(540, 420, acerca), cy = mez(960, 900, acerca);
  g.save(); g.translate(540, 960); g.scale(Z, Z); g.translate(-cx, -cy);
  // el gloss, abajo a la derecha; se aparta en «quema»
  const aparta = su(tr(t, Tquema - 0.1, Tquema + 0.5));
  const gx = mez(700, 880, aparta), gy = 1350, ga = mez(0, 0.25, aparta);
  g.save(); g.translate(gx, gy); g.rotate(ga + Math.sin(t * 1.4) * 0.02); gloss(g, 0, 0, 0.8, { nombre: "innata", cara: "marca", t, colorTapa: "cromo" }); g.restore();
  // el bombillo: baja, choca contra la tapa y rebota, y se queda a la izquierda, enorme
  const baja = entra(tr(t, Tbombillo - 0.2, Tchoca));
  const rebota = tr(t, Tchoca, Tchoca + 0.6), sube = Math.sin(rebota * Math.PI) * 120 * (1 - rebota) * (rebota > 0 && rebota < 1 ? 1 : 0);
  const alLado = su(tr(t, Tchoca + 0.3, Tenorme + 0.2));
  const s = mez(1.25, 1.6, su(tr(t, Tenorme - 0.1, Tenorme + 0.5)));
  const bx = mez(gx - 10, 400, alLado), by = mez(mez(-700, gy - 330 - 318 * s, baja) - sube, 900, alLado);
  const calor = su(tr(t, Tquema - 0.1, Tquema + 0.4));
  // el cable del que cuelga
  g.strokeStyle = "#2a2a30"; g.lineWidth = 8; g.beginPath(); g.moveTo(bx, by - 300 * s); g.lineTo(bx, by - 2000); g.stroke();
  bombillo(g, bx, by, s, { enc: 1, calor, t });
  // «luz»: apenas un rayito amarillo
  const rayo = su(tr(t, Tluz - 0.05, Tluz + 0.3));
  if (rayo > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; g.strokeStyle = `rgba(255,240,150,${0.9 * rayo})`; g.lineWidth = 6; g.lineCap = "round"; g.shadowColor = "rgba(255,230,120,0.9)"; g.shadowBlur = 16; g.beginPath(); g.moveTo(bx + 180 * s, by + 40 * s); g.lineTo(bx + 180 * s + 220 * rayo, by + 40 * s + 60 * rayo); g.stroke(); g.restore(); }
  g.restore();
  // el golpe al chocar
  const golpe = pulso(t, Tchoca + 0.02, 0.1);
  if (golpe > 0.01) { g.fillStyle = `rgba(255,255,255,${0.12 * golpe})`; g.fillRect(0, 0, 1080, 1920); }
  // «calor»: la pantalla se calienta
  const caliente = su(tr(t, Tcalor - 0.2, Tcalor + 0.4)) * (1 - su(tr(t, Tluz, Tluz + 0.4)) * 0.5);
  if (caliente > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,70,20,${0.16 * caliente})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,200,120", 0.15);
  marca(g);
}
