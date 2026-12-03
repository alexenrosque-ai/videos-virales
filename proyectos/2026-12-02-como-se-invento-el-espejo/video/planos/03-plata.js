// «Pero el espejo de hoy nació en 1835: un químico alemán cubrió un vidrio con una capa finísima de plata.»
// Una mesa de laboratorio a la luz de una lámpara. Una sola cámara:
// - Al empezar: la lámina de vidrio, transparente, llega a la mesa y la fecha «1835» aparece encima, grande.
// - «químico»: entra un frasco de vidrio con un líquido plateado; «vidrio»: sobre la mesa, una lámina de vidrio
//   transparente (ya está). «cubrió… capa»: el frasco se inclina y la plata se extiende por el vidrio de un lado al otro.
// - «finísima»: una cota marca lo delgada que es. «plata»: el vidrio ya es un espejo y brilla.
import * as k from "#kit";
import { v } from "#voz";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra } = k;
const f4 = v.frase(4);
const T0 = f4.inicio, Tnacio = f4.t("nacio"), Tano = f4.t("1835"), Tquimico = f4.t("quimico"), Tcubrio = f4.t("cubrio"), Tvidrio = f4.t("vidrio"), Tcapa = f4.t("capa"), Tfinisima = f4.t("finisima"), Tplata = f4.t("plata"), Tfin = v.frase(5).inicio;
export const desde = (vv) => vv.frase(4).inicio;
export const momentos = { ano: Tano, frasco: Tquimico, vierte: Tcubrio, plata: Tplata };

// la lámina, en perspectiva sobre la mesa: esquinas
const L = [[200, 1180], [880, 1180], [1000, 1420], [80, 1420]];
const punto = (u, w) => { const top = [mez(L[0][0], L[1][0], u), L[0][1]], bot = [mez(L[3][0], L[2][0], u), L[3][1]]; return [mez(top[0], bot[0], w), mez(top[1], bot[1], w)]; };

export function dibuja(g, t) {
  // la mesa y la luz
  const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#1a1210"); bg.addColorStop(0.55, "#2c1d15"); bg.addColorStop(0.56, "#4a3022"); bg.addColorStop(1, "#24160f"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalCompositeOperation = "lighter"; const rg = g.createRadialGradient(540, 900, 50, 540, 900, 1000); rg.addColorStop(0, "rgba(255,210,140,0.35)"); rg.addColorStop(1, "rgba(255,200,120,0)"); g.fillStyle = rg; g.fillRect(0, 0, 1080, 1920); g.restore();
  // la fecha
  const fecha = entra(tr(t, T0 + 0.1, Tnacio)) * (1 - su(tr(t, Tquimico, Tquimico + 0.4)));
  if (fecha > 0.01) { g.save(); g.globalAlpha *= fecha; g.translate(540, 820); const s = mez(1.6, 1, fecha); g.scale(s, s); g.font = "900 230px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#f2e6d0"; g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 30; g.fillText("1835", 0, 0); g.restore(); }
  // la lámina de vidrio
  const vid = entra(tr(t, T0 - 0.05, T0 + 0.7));
  if (vid > 0) {
    g.save(); g.globalAlpha *= vid; g.translate(0, (1 - vid) * 300);
    g.beginPath(); g.moveTo(...L[0]); g.lineTo(...L[1]); g.lineTo(...L[2]); g.lineTo(...L[3]); g.closePath();
    g.fillStyle = "rgba(190,225,235,0.25)"; g.fill(); g.strokeStyle = "rgba(220,245,255,0.8)"; g.lineWidth = 4; g.stroke();
    // la plata que se extiende
    const ext = su(tr(t, Tcapa - 0.2, Tfinisima + 0.3));
    if (ext > 0) {
      g.save(); g.beginPath(); g.moveTo(...L[0]); g.lineTo(...punto(ext, 0)); g.lineTo(...punto(ext, 1)); g.lineTo(...L[3]); g.closePath(); g.clip();
      const sg = g.createLinearGradient(80, 1180, 1000, 1420); sg.addColorStop(0, "#d9dde4"); sg.addColorStop(0.4, "#ffffff"); sg.addColorStop(0.6, "#aeb4bf"); sg.addColorStop(1, "#eef1f5"); g.fillStyle = sg; g.fillRect(0, 1100, 1080, 400);
      const brillo = su(tr(t, Tplata - 0.1, Tplata + 0.4));
      if (brillo > 0) { g.globalCompositeOperation = "lighter"; const d = mez(-200, 1300, tr(t, Tplata, Tplata + 0.8)); const lg = g.createLinearGradient(d - 120, 0, d + 120, 0); lg.addColorStop(0, "rgba(255,255,255,0)"); lg.addColorStop(0.5, `rgba(255,255,255,${0.7 * brillo})`); lg.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = lg; g.fillRect(0, 1100, 1080, 400); }
      g.restore();
    }
    g.restore();
  }
  // el frasco que vierte la plata
  const fr = entra(tr(t, Tquimico - 0.3, Tquimico + 0.3)), inclina = su(tr(t, Tcubrio - 0.2, Tcapa)), retira = su(tr(t, Tfinisima + 0.2, Tplata + 0.2));
  if (fr > 0 && retira < 1) {
    const ext = su(tr(t, Tcapa - 0.2, Tfinisima + 0.3)), fx = mez(1300, 760, fr) + mez(0, -480, ext) + retira * 700, fy = 930 - 60 * inclina;
    g.save(); g.translate(fx, fy); g.rotate(mez(0, -1.1, inclina));
    g.fillStyle = "rgba(200,230,240,0.35)"; g.strokeStyle = "rgba(230,250,255,0.9)"; g.lineWidth = 5;
    g.beginPath(); g.moveTo(-30, -170); g.lineTo(-30, -70); g.lineTo(-110, 90); g.quadraticCurveTo(-120, 120, -80, 120); g.lineTo(80, 120); g.quadraticCurveTo(120, 120, 110, 90); g.lineTo(30, -70); g.lineTo(30, -170); g.closePath(); g.fill(); g.stroke();
    const lq = g.createLinearGradient(-100, 40, 100, 120); lq.addColorStop(0, "#c8ccd4"); lq.addColorStop(0.5, "#ffffff"); lq.addColorStop(1, "#9aa0ab"); g.fillStyle = lq; g.beginPath(); g.moveTo(-90, 50); g.lineTo(90, 50); g.lineTo(110, 95); g.quadraticCurveTo(115, 118, 80, 118); g.lineTo(-80, 118); g.quadraticCurveTo(-115, 118, -110, 95); g.closePath(); g.fill();
    g.restore();
    // el chorro
    if (inclina > 0.6 && ext < 1) { g.save(); g.strokeStyle = "rgba(235,240,248,0.95)"; g.lineWidth = 12; g.lineCap = "round"; g.beginPath(); const sx = fx - 150, sy = fy - 90; g.moveTo(sx, sy); g.quadraticCurveTo(sx - 30, sy + 150, sx - 20, 1250); g.stroke(); g.restore(); }
  }
  // «finísima»: la cota
  const cota = entra(tr(t, Tfinisima - 0.1, Tfinisima + 0.3));
  if (cota > 0) k.pastilla(g, 540, 1560 - 200, "una capa", "finísima de plata", "220,225,235", cota, 70);
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,220,170", 0.15);
  marca(g);
}
