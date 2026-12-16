// «El labial mate es áspero: reparte esa luz para todos lados, y el color se ve lavado.»
// De muy cerca, la superficie del labial mate, cortada de lado: una capa rosa llena de picos. Una sola cámara:
// - «mate»: la cámara entra a la superficie de los labios (la lupa). «áspero»: los picos se marcan.
// - «reparte»: los rayos del flash bajan rectos, chocan con los picos y salen rebotados para todos lados.
// - «lavado»: abajo, la muestra del color se va poniendo pálida: «lavado».
import * as k from "#kit";
import { v } from "#voz";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra } = k;
const f5 = v.frase(5);
const T0 = f5.inicio, Tmate = f5.t("mate"), Taspero = f5.t("aspero"), Treparte = f5.t("reparte"), Tlados = f5.t("lados"), Tcolor = f5.t("color"), Tlavado = f5.t("lavado"), Tfin = v.frase(6).inicio;
export const desde = (vv) => vv.frase(5).inicio;
export const momentos = { mate: Tmate, aspero: Taspero, reparte: Treparte, lavado: Tlavado };
const SY = 1180;
// el perfil áspero: picos al azar
const az = k.azar(12), PICOS = Array.from({ length: 23 }, (_, i) => ({ x: -20 + i * 50, h: 30 + az() * 70 }));
const RAYOS = Array.from({ length: 9 }, (_, i) => ({ x: 150 + i * 98, a: -Math.PI / 2 + (az() - 0.5) * 2.6, d: az() * 0.3 }));
function perfil(g, marcar) {
  g.beginPath(); g.moveTo(-40, 1920); g.lineTo(-40, SY);
  for (const p of PICOS) { g.lineTo(p.x, SY - p.h * marcar); g.lineTo(p.x + 25, SY + 10); }
  g.lineTo(1120, SY); g.lineTo(1120, 1920); g.closePath();
}
const alturaEn = (x, marcar) => { const i = Math.max(0, Math.min(PICOS.length - 1, Math.round((x + 20) / 50))); return SY - PICOS[i].h * marcar * 0.6; };

export function dibuja(g, t) {
  const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#1a0f22"); bg.addColorStop(1, "#0b060f");
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  const entraLupa = entra(tr(t, T0, Tmate + 0.4)), marcar = mez(0.35, 1, su(tr(t, Taspero - 0.1, Taspero + 0.4)));
  g.save(); g.translate(540, SY); const z = mez(0.85, 1, entraLupa); g.scale(z, z); g.translate(-540, -SY); g.globalAlpha = entraLupa;
  // la capa del labial mate
  const lv = su(tr(t, Tcolor - 0.1, Tlavado + 0.4));
  const cg = g.createLinearGradient(0, SY - 100, 0, 1700); cg.addColorStop(0, mez(0, 1, lv) > 0 ? `rgb(${Math.round(mez(196, 222, lv))},${Math.round(mez(72, 150, lv))},${Math.round(mez(110, 170, lv))})` : "#c4486e"); cg.addColorStop(1, "#5c1a33");
  perfil(g, marcar); g.fillStyle = cg; g.fill();
  g.save(); perfil(g, marcar); g.clip(); g.fillStyle = "rgba(255,255,255,0.06)"; for (let i = 0; i < 300; i++) { const x = (i * 97) % 1080, y = SY + ((i * 53) % 500); g.fillRect(x, y, 4, 4); } g.restore();
  g.strokeStyle = "rgba(255,200,220,0.7)"; g.lineWidth = 4; perfil(g, marcar); g.stroke();
  g.restore();
  // los rayos del flash: bajan rectos y rebotan para todos lados
  const baja = tr(t, Treparte - 0.5, Treparte + 0.1), rebota = tr(t, Treparte + 0.1, Tlados + 0.2);
  if (baja > 0) {
    g.save(); g.lineCap = "round";
    for (const r of RAYOS) {
      const yh = alturaEn(r.x, marcar), u = Math.min(1, Math.max(0, (baja - r.d * 0.5) / 0.7));
      g.strokeStyle = `rgba(255,250,225,${0.85 * (1 - 0.5 * lv)})`; g.lineWidth = 7;
      g.beginPath(); g.moveTo(r.x, 640); g.lineTo(r.x, mez(640, yh, u)); g.stroke();
      if (rebota > 0 && u >= 1) {
        const L = 320 * su(Math.min(1, rebota * 1.4)), ex = r.x + Math.cos(r.a) * L, ey = yh + Math.sin(r.a) * L;
        g.strokeStyle = `rgba(255,250,225,${0.6 * (1 - 0.4 * lv)})`; g.lineWidth = 5; g.beginPath(); g.moveTo(r.x, yh); g.lineTo(ex, ey); g.stroke();
        const a = r.a; g.beginPath(); g.moveTo(ex, ey); g.lineTo(ex - 26 * Math.cos(a - 0.5), ey - 26 * Math.sin(a - 0.5)); g.moveTo(ex, ey); g.lineTo(ex - 26 * Math.cos(a + 0.5), ey - 26 * Math.sin(a + 0.5)); g.stroke();
      }
    }
    g.restore();
  }
  // el flash arriba
  const fon = su(tr(t, Treparte - 0.6, Treparte - 0.4));
  g.save(); g.fillStyle = "#1c1d22"; k.redondo(g, 470, 560, 140, 90, 22); g.fill(); g.fillStyle = `rgba(255,250,220,${0.4 + 0.6 * fon})`; g.beginPath(); g.arc(540, 605, 20, 0, Math.PI * 1.98); g.fill(); g.restore();
  k.brillo(g, 540, 605, 300, "255,255,250", 0.6 * fon);
  const a1 = su(tr(t, Taspero - 0.1, Taspero + 0.2));
  if (a1 > 0.01) k.pastilla(g, 540, 1330, "áspero", "", "255,214,230", a1, 66);
  // la muestra del color, abajo, que se lava
  const m = su(tr(t, Tcolor - 0.2, Tcolor + 0.1));
  if (m > 0.01) {
    g.save(); g.globalAlpha = m; g.fillStyle = `rgb(${Math.round(mez(176, 230, lv))},${Math.round(mez(48, 170, lv))},${Math.round(mez(88, 190, lv))})`; k.redondo(g, 340, 1560, 400, 130, 40); g.fill(); g.restore();
    const l = su(tr(t, Tlavado - 0.05, Tlavado + 0.25)); if (l > 0.01) k.pastilla(g, 540, 1760, "lavado", "", "255,255,255", l, 62);
  }
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,210,230", 0.15);
  marca(g);
}
