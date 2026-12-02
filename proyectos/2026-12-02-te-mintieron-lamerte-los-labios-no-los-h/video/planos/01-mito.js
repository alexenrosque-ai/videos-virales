// «Te mintieron: lamerte los labios no los hidrata, los reseca más.»
// Fotograma 0: los labios grandes, algo secos; en «mintieron» cae un sello rojo «MITO». Una sola cámara:
// - «lamerte»: la punta de la lengua pasa de un lado a otro por el labio de abajo y lo deja mojado y brillante.
// - «hidrata»: brillan un momento; «reseca»: el brillo se va en vapor, se escapan gotitas y salen más grietas.
import * as k from "#kit";
import { v } from "#voz";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca, piel, labios } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, sale, azar } = k;
const f1 = v.frase(1);
const T0 = 0, Tmintieron = f1.t("mintieron"), Tlames = f1.t("lamerte"), Tpeor = f1.t("reseca") - 0.05, Tevapora = f1.t("reseca") - 0.25, Tlleva = f1.t("reseca") + 0.1, Tquedaba = f1.t("mas"), Tfin = v.frase(2).inicio;
export const desde = 0;
export const momentos = { mito: Tmintieron, lame: Tlames, evapora: Tevapora, lleva: Tlleva, quedaba: Tquedaba };
const az = azar(21);
const VAPOR = Array.from({ length: 22 }, () => ({ x: 200 + az() * 680, d: az() * 0.8, r: 30 + az() * 50 }));
const GOTAS = Array.from({ length: 8 }, (_, i) => ({ x: 280 + i * 75 + az() * 30, d: i * 0.12 }));

// la punta de la lengua, saliendo de entre los labios (y: la línea entre los labios) y apoyada en el de abajo
function lengua(g, x, y, s) {
  if (s <= 0.01) return;
  g.save(); g.translate(x, y); g.scale(s, s);
  // la boca entreabierta
  g.fillStyle = "#4a0f1f"; g.beginPath(); g.ellipse(0, 4, 135, 22, 0, 0, Math.PI * 1.98); g.fill();
  // la lengua: sale de la boca y cae sobre el labio de abajo
  const lg = g.createLinearGradient(0, 0, 0, 150); lg.addColorStop(0, "#c4475f"); lg.addColorStop(0.5, "#ec7086"); lg.addColorStop(1, "#d65a72");
  g.fillStyle = lg; g.beginPath(); g.moveTo(-105, 6); g.bezierCurveTo(-115, 95, -60, 150, 0, 150); g.bezierCurveTo(60, 150, 115, 95, 105, 6); g.closePath(); g.fill();
  g.strokeStyle = "rgba(140,30,55,0.55)"; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 20); g.quadraticCurveTo(4, 80, 0, 128); g.stroke();
  g.globalCompositeOperation = "lighter"; g.fillStyle = "rgba(255,225,235,0.4)"; g.beginPath(); g.ellipse(-38, 70, 30, 46, 0.2, 0, Math.PI * 1.98); g.fill();
  g.restore();
}

export function dibuja(g, t) {
  const Z = mez(1.05, 1.3, su(tr(t, Tpeor - 0.2, Tpeor + 0.4)));
  const pasa = tr(t, Tlames - 0.35, Tlames + 0.55);              // la lengua de izquierda a derecha
  const moja = su(tr(t, Tlames - 0.25, Tlames + 0.55)) * (1 - su(tr(t, Tevapora - 0.1, Tlleva + 0.3)));
  const seco = mez(0.55, 1, su(tr(t, Tlleva, Tquedaba + 0.3)));
  g.save(); g.translate(540, 1080); g.scale(Z, Z); g.translate(-540, -1080);
  piel(g, t);
  labios(g, 540, 1080, 950, { seco: seco * (1 - 0.6 * moja), gloss: 0.6 * moja, t });
  // la lengua, por el labio de abajo
  if (pasa > 0 && pasa < 1) { const u = su(pasa); lengua(g, mez(300, 780, u), 1092, 1.45 * Math.sin(Math.min(1, pasa * 4) * Math.PI / 2) * Math.sin(Math.min(1, (1 - pasa) * 4) * Math.PI / 2)); }
  // el vapor que sube
  const ev = tr(t, Tevapora - 0.2, Tlleva + 0.9);
  if (ev > 0 && ev < 1) {
    g.save(); g.globalCompositeOperation = "lighter";
    for (const p of VAPOR) { const u = tr(ev, p.d * 0.5, p.d * 0.5 + 0.55); if (u <= 0 || u >= 1) continue; const y = mez(1100, 700, sale(u)), r = p.r * (0.6 + u), a = 0.22 * Math.sin(u * Math.PI);
      const vg = g.createRadialGradient(p.x, y, 0, p.x, y, r); vg.addColorStop(0, `rgba(255,255,255,${a})`); vg.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = vg; g.fillRect(p.x - r, y - r, 2 * r, 2 * r); }
    g.restore();
  }
  // las gotitas que se lleva
  for (const p of GOTAS) {
    const u = tr(t, Tlleva + p.d - 0.1, Tlleva + p.d + 0.9); if (u <= 0 || u >= 1) continue;
    const x = p.x, y = mez(1080, 760, sale(u)), r = 13, al = Math.sin(u * Math.PI);
    g.save(); g.globalAlpha *= al; const gg = g.createRadialGradient(x - 4, y - 4, 1, x, y, r * 1.4); gg.addColorStop(0, "rgba(255,255,255,0.95)"); gg.addColorStop(0.45, "rgba(150,210,255,0.85)"); gg.addColorStop(1, "rgba(60,140,230,0.6)");
    g.fillStyle = gg; g.beginPath(); g.moveTo(x, y - r * 2.2); g.quadraticCurveTo(x + r * 1.15, y - r * 0.2, x, y + r); g.quadraticCurveTo(x - r * 1.15, y - r * 0.2, x, y - r * 2.2); g.fill(); g.restore();
  }
  g.restore();
  // «Peor»: un golpe rojo suave
  const golpe = k.pulso(t, Tpeor + 0.05, 0.12);
  if (golpe > 0.01) { g.fillStyle = `rgba(200,30,60,${0.18 * golpe})`; g.fillRect(0, 0, 1080, 1920); }
  // «mintieron»: el sello «MITO» cae y se queda arriba
  const sello = entra(tr(t, Tmintieron - 0.1, Tmintieron + 0.25)), quita = su(tr(t, Tlames - 0.3, Tlames));
  if (sello > 0.01 && quita < 0.99) { g.save(); g.globalAlpha *= 1 - quita; g.translate(540, 700); g.rotate(-0.12); const s = mez(2.2, 1, sello); g.scale(s, s);
    g.strokeStyle = "#e0213f"; g.lineWidth = 12; k.redondo(g, -230, -80, 460, 160, 22); g.stroke(); g.fillStyle = "#e0213f"; g.font = "900 120px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("MITO", 0, 6); g.restore(); }
  velo(g, 0.45);
  marca(g);
}
