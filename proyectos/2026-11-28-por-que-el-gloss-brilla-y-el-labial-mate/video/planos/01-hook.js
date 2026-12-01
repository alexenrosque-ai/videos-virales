// «¿Por qué el gloss brilla y el labial mate no? Mismo color, misma luz… y uno parece mojado y el otro no.»
// Los labios gigantes, partidos: a la izquierda con gloss, a la derecha mate. Una sola cámara.
// - Fotograma 0: una franja de luz barre de izquierda a derecha; al pasar por el gloss («brilla») estalla un destello
//   y el reflejo corre por el labio; al pasar por el mate («mate») no pasa nada: la luz se pierde.
// - «Mismo color»: una muestra del mismo rosa sobre cada mitad. «misma luz»: un foco de arriba los ilumina igual.
// - «mojado»: el brillo resbala por el gloss y cae una gotita; el mate, quieto.
import * as k from "#kit";
import { v } from "#voz";
import { destello } from "#piezas/gloss-luz.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { labios, piel, franja, velo, marca, CX, CY } from "../mundo.js";

export const desde = 0;

const { suave: su, tramo: tr, mez, entra, pulso } = k;
const f1 = v.frase(1), f2 = v.frase(2);
const Tgloss = f1.t("gloss"), Tbrilla = f1.t("brilla"), Tmate = f1.t("mate"), Tcolor = f2.t("color"), Tluz = f2.t("luz"), Tmojado = f2.t("mojado"), Tfin = v.frase(3).inicio;
export const momentos = { barre: 0.05, brilla: Tbrilla, mate: Tmate, color: Tcolor, luz: Tluz, mojado: Tmojado };

// la franja de luz: cruza la pantalla de lado a lado, pasando por el gloss en «brilla» y por el mate en «mate»
const barreX = k.claves([[0, 60], [Tbrilla, CX - 230], [Tmate, CX + 230], [Tmate + 0.9, 1400]]);
const ROSA = "201,79,120";

function muestra(g, x, y, al, t, esc = 1) {
  if (al <= 0.01) return;
  g.save(); g.globalAlpha *= Math.min(1, al * 2); g.translate(x, y); g.scale(esc, esc); g.translate(-x, -y);
  g.shadowColor = "rgba(0,0,0,0.45)"; g.shadowBlur = 30; g.shadowOffsetY = 10;
  const r = 66, mg = g.createRadialGradient(x - 18, y - 20, 6, x, y, r);
  mg.addColorStop(0, "#e07197"); mg.addColorStop(1, "#b03d64");
  g.fillStyle = mg; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 1.98); g.fill();
  g.shadowColor = "rgba(0,0,0,0)"; g.strokeStyle = "rgba(255,240,245,0.9)"; g.lineWidth = 6; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.stroke();
  g.restore();
}

export function dibuja(g, t) {
  const Z = mez(1.12, 1.3, su(tr(t, 0, Tfin))), cy = mez(CY - 60, CY - 30, su(tr(t, 0, Tfin)));
  const foco = su(tr(t, Tluz - 0.15, Tluz + 0.3));
  const bx = t < Tmate + 0.9 ? barreX(t) : null;
  vista(g, Z, CX, cy);
  piel(g, t);
  // la luz del foco sobre la piel
  if (foco > 0) { g.save(); g.globalCompositeOperation = "lighter"; const fg = g.createRadialGradient(CX, CY - 200, 0, CX, CY - 200, 800); fg.addColorStop(0, `rgba(255,245,235,${0.22 * foco})`); fg.addColorStop(1, "rgba(255,245,235,0)"); g.fillStyle = fg; g.fillRect(-300, -300, 1680, 2520); g.restore(); }
  const gota = tr(t, Tmojado - 0.1, Tmojado + 1.1);
  labios(g, t, { glIzq: 1, glDer: 0, barre: bx, foco, gota: gota > 0 && gota < 1 ? gota : 0, punto: 0.5 * pulso(t, Tmojado, 0.35) });
  // la línea que parte la imagen en dos
  g.save(); g.globalCompositeOperation = "lighter";
  const lg = g.createLinearGradient(0, CY - 420, 0, CY + 420); lg.addColorStop(0, "rgba(255,240,245,0)"); lg.addColorStop(0.5, "rgba(255,240,245,0.55)"); lg.addColorStop(1, "rgba(255,240,245,0)");
  g.fillStyle = lg; g.fillRect(CX - 2, CY - 420, 4, 840); g.restore();
  sinVista(g);
  if (bx != null) franja(g, (bx - CX) * Z + 540, 1);
  // el destello del gloss en «brilla» y otro en «mojado»
  const p = (x, y) => [(x - CX) * Z + 540, (y - cy) * Z + 960];
  const [dx, dy] = p(CX - 250, CY + 116);
  destello(g, dx, dy, pulso(t, Tbrilla + 0.05, 0.22), 300);
  const [ex, ey] = p(CX - 330, CY - 70);
  destello(g, ex, ey, pulso(t, Tmojado + 0.15, 0.18), 200);
  // los nombres de cada mitad (arriba de los labios) y, en «color», la misma muestra de rosa en las dos
  const nG = entra(tr(t, Tgloss - 0.1, Tgloss + 0.3)), nM = entra(tr(t, Tmate - 0.1, Tmate + 0.3));
  g.save(); g.font = "800 50px Figtree"; g.textBaseline = "alphabetic";
  const yE = 640;
  const wG = 220, wM = 190;
  k.etiqueta(g, 270 - wG / 2, yE + (1 - nG) * 30, "GLOSS", "255,225,150", nG, 50);
  k.etiqueta(g, 810 - wM / 2, yE + (1 - nM) * 30, "MATE", "235,210,215", nM, 50);
  g.restore();
  const mc = entra(tr(t, Tcolor - 0.1, Tcolor + 0.35)) * (1 - su(tr(t, Tfin - 0.5, Tfin - 0.15)));
  // la muestra cae desde los labios y rebota; luego gira para enseñar que es el mismo rosa
  const caeI = tr(t, Tcolor - 0.15, Tcolor + 0.45), caeD = tr(t, Tcolor + 0.05, Tcolor + 0.65);
  const rebote = (u) => (u < 0.7 ? -(1 - k.sale(u / 0.7)) * 260 : -Math.sin(((u - 0.7) / 0.3) * Math.PI) * 30);
  const gira = (u) => 1 + 0.12 * Math.sin(u * Math.PI);
  muestra(g, 270, 1400 + rebote(caeI), mc * (caeI > 0 ? 1 : 0), t, gira(tr(t, Tcolor + 0.5, Tluz)));
  muestra(g, 810, 1400 + rebote(caeD), mc * (caeD > 0 ? 1 : 0), t, gira(tr(t, Tcolor + 0.7, Tluz + 0.2)));
  // el foco: un cono de luz desde arriba
  if (foco > 0) {
    g.save(); g.globalCompositeOperation = "lighter";
    const cg = g.createLinearGradient(0, 0, 0, 1500); cg.addColorStop(0, `rgba(255,248,240,${0.2 * foco})`); cg.addColorStop(1, "rgba(255,248,240,0)");
    g.translate(540, 0); g.rotate(-0.6 * (1 - k.entra(tr(t, Tluz - 0.3, Tluz + 0.6)))); g.translate(-540, 0);
    g.fillStyle = cg; g.beginPath(); g.moveTo(420, 0); g.lineTo(660, 0); g.lineTo(1150, 1500); g.lineTo(-70, 1500); g.closePath(); g.fill();
    g.restore();
  }
  velo(g, 0.3 + 0.2 * foco);
  marca(g);
}
