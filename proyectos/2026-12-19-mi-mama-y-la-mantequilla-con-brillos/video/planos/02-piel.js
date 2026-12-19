// «Es mantequilla corporal con brillos, para la piel.»
// El frasco grande, abierto, sobre un fondo cálido; «brillos»: la crema suelta brillitos dorados; «piel»: una mano
// (un brazo) pasa y queda brillando.
import * as k from "#kit";
import { v } from "#voz";
import { destello } from "#piezas/gloss-luz.js";
import { velo, marca, mantequilla } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f = v.frase(5);
const T0 = f.inicio, Tcorp = f.t("corporal"), Tbrillos = f.t("brillos"), Tpiel = f.t("piel"), Tfin = v.frase(6).inicio;
export const desde = (vv) => vv.frase(5).inicio;
export const momentos = { corporal: Tcorp, brillos: Tbrillos, piel: Tpiel };

export function brillitos(g, t, x, y, r, n, al, semilla = 1) {
  if (al <= 0.01) return;
  g.save(); g.globalCompositeOperation = "lighter";
  for (let i = 0; i < n; i++) {
    const a = (i * 2.399 + semilla) % 6.283, d = r * Math.sqrt(((i * 0.618 + semilla * 0.3) % 1));
    const tw = 0.3 + 0.7 * Math.max(0, Math.sin(t * 6 + i * 1.3));
    g.fillStyle = `rgba(255,${200 + (i % 4) * 12},${120 + (i % 3) * 40},${al * tw})`;
    const s = 3 + (i % 3) * 2; g.fillRect(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.8 - (t * 20 + i * 7) % 60 * al, s, s);
  }
  g.restore();
}

export function brazo(g, x, y, s, ang, brillo, t, manga = null) {
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
  const bg = g.createLinearGradient(0, -60, 0, 60); bg.addColorStop(0, "#f1c4a4"); bg.addColorStop(1, "#d99a78");
  g.fillStyle = bg; g.beginPath(); g.moveTo(-600, -70); g.bezierCurveTo(-200, -80, 100, -62, 200, -50);
  g.bezierCurveTo(260, -45, 300, -20, 300, 0); g.bezierCurveTo(300, 25, 260, 48, 200, 50); g.bezierCurveTo(100, 60, -200, 80, -600, 80); g.closePath(); g.fill();
  if (brillo > 0.01) {
    g.save(); g.clip(); g.globalCompositeOperation = "lighter";
    g.fillStyle = `rgba(255,220,160,${0.25 * brillo})`; g.fillRect(-600, -80, 900, 160);
    for (let i = 0; i < 90; i++) { const px = -580 + ((i * 97) % 860), py = -60 + ((i * 53) % 120); const tw = Math.max(0, Math.sin(t * 6 + i)); g.fillStyle = `rgba(255,240,200,${brillo * tw})`; g.fillRect(px, py, 4, 4); }
    g.restore();
  }
  // la mano: la palma y los dedos juntos
  g.fillStyle = "#e8b090"; g.beginPath(); g.ellipse(330, 0, 70, 58, 0, 0, 7); g.fill();
  g.beginPath(); g.ellipse(410, -6, 70, 34, 0.05, 0, 7); g.fill();
  if (manga) { g.fillStyle = manga; g.beginPath(); g.moveTo(-620, -95); g.lineTo(-120, -90); g.quadraticCurveTo(-90, 0, -120, 100); g.lineTo(-620, 105); g.closePath(); g.fill(); }
  g.restore();
}

export function dibuja(g, t) {
  const bg = g.createRadialGradient(540, 980, 50, 540, 980, 1200); bg.addColorStop(0, "#f2c9a0"); bg.addColorStop(1, "#7a4a3a");
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  const e = entra(tr(t, T0 - 0.05, T0 + 0.4));
  const sc = mez(0.85, 1.05, e) + 0.03 * su(tr(t, T0, Tfin));
  mantequilla(g, 500, 1080, sc * 1.4, { t, abierto: 1 });
  const b = su(tr(t, Tbrillos - 0.1, Tbrillos + 0.3));
  brillitos(g, t, 540, 860, 420, 140, b, 1);
  destello(g, 680, 820, pulso(t, Tbrillos + 0.05, 0.3), 300);
  const p = entra(tr(t, Tpiel - 0.3, Tpiel + 0.2));
  if (p > 0) { brazo(g, mez(-700, 180, p), 1480, 1, -0.08, su(tr(t, Tpiel, Tpiel + 0.4)), t); destello(g, 380, 1460, pulso(t, Tpiel + 0.3, 0.3), 220); }
  const q = (txt, a0, a1, c = "255,214,240", tam = 62) => { const a = su(tr(t, a0, a0 + 0.2)) * (1 - su(tr(t, a1 - 0.2, a1))); if (a > 0.01) k.pastilla(g, 540, 1700, txt, "", c, a, tam); };
  q("mantequilla corporal", Tcorp - 0.1, Tbrillos);
  q("con brillos", Tbrillos, Tpiel, "255,226,180", 70);
  q("para la piel", Tpiel, Tfin + 0.1);
  velo(g, 0.4);
  marca(g);
}
