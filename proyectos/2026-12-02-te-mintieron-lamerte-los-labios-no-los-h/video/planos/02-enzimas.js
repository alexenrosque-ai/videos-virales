// «La saliva no es agua: trae enzimas para empezar a digerir la comida.»
// Dentro de una gota de saliva enorme, brillante, con burbujitas. Una sola cámara:
// - «agua»: la gota tiembla y por dentro se ve turbia, no transparente como el agua.
// - «enzimas»: aparecen las enzimas (bolitas moradas con boca) nadando dentro, una tras otra.
// - «digerir la comida»: entra una galleta; las enzimas la muerden y se parte en trocitos.
import * as k from "#kit";
import { v } from "#voz";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca, enzima } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, sale, azar } = k;
const f2 = v.frase(2);
const T0 = f2.inicio, Tagua = f2.t("agua"), Tenzimas = f2.t("enzimas"), Tdigerir = f2.t("digerir"), Tcomida = f2.t("comida"), Tfin = v.frase(3).inicio;
export const desde = (vv) => vv.frase(2).inicio;
const az = azar(15);
const ENZ = Array.from({ length: 9 }, (_, i) => ({ t: Tenzimas - 0.15 + i * 0.07, a: az() * 6.28, r: 150 + az() * 230, v: 0.4 + az() * 0.5, s: 52 + az() * 24 }));
const BURB = Array.from({ length: 30 }, () => ({ x: (az() - 0.5) * 780, y: (az() - 0.5) * 980, r: 6 + az() * 18, v: 20 + az() * 50 }));
const MIGAS = Array.from({ length: 10 }, () => ({ dx: (az() - 0.5) * 2, dy: (az() - 0.5) * 2, r: 10 + az() * 18, gira: az() * 6 }));
export const momentos = { agua: Tagua, enzimas: ENZ.map((e) => e.t), muerde: Tdigerir + 0.2 };
const C = [540, 1100];

export function dibuja(g, t) {
  g.fillStyle = "#1b0a14"; g.fillRect(0, 0, 1080, 1920);
  const tiembla = Math.sin((t - Tagua) * 30) * 10 * k.pulso(t, Tagua + 0.1, 0.25);
  // la gota
  g.save(); g.translate(C[0] + tiembla, C[1]);
  const gg = g.createRadialGradient(-150, -250, 40, 0, 0, 620); gg.addColorStop(0, "rgba(240,250,255,0.85)"); gg.addColorStop(0.5, "rgba(190,215,230,0.55)"); gg.addColorStop(1, "rgba(150,175,200,0.35)");
  g.fillStyle = gg; g.beginPath(); g.moveTo(0, -660); g.bezierCurveTo(330, -330, 470, -50, 470, 160); g.bezierCurveTo(470, 440, 250, 560, 0, 560); g.bezierCurveTo(-250, 560, -470, 440, -470, 160); g.bezierCurveTo(-470, -50, -330, -330, 0, -660); g.fill();
  g.save(); g.clip();
  // turbia por dentro
  const turbia = su(tr(t, Tagua - 0.2, Tagua + 0.4));
  g.fillStyle = `rgba(230,220,200,${0.25 * turbia})`; g.fillRect(-600, -700, 1200, 1300);
  for (const b of BURB) { const y = ((b.y - t * b.v) % 1100 + 1100) % 1100 - 550; g.strokeStyle = "rgba(255,255,255,0.55)"; g.lineWidth = 3; g.beginPath(); g.arc(b.x, y, b.r, 0, Math.PI * 1.98); g.stroke(); }
  // la galleta que entra y se parte
  const entraG = entra(tr(t, Tdigerir - 0.5, Tdigerir)), parte = su(tr(t, Tdigerir + 0.15, Tcomida + 0.5));
  if (entraG > 0) {
    const gx = mez(700, 0, entraG), gy = 200;
    if (parte < 0.05) { g.fillStyle = "#e3b46b"; k.redondo(g, gx - 110, gy - 110, 220, 220, 26); g.fill(); g.fillStyle = "#b98439"; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(gx - 60 + (i % 3) * 60, gy - 60 + Math.floor(i / 3) * 60, 9, 0, Math.PI * 1.98); g.fill(); } }
    else for (const m of MIGAS) { g.save(); g.translate(gx + m.dx * 220 * parte, gy + m.dy * 220 * parte); g.rotate(m.gira * parte); g.fillStyle = "#e3b46b"; k.redondo(g, -m.r, -m.r, m.r * 2, m.r * 2, 6); g.fill(); g.restore(); }
  }
  // las enzimas
  for (const e of ENZ) {
    const u = entra(tr(t, e.t, e.t + 0.3)); if (u <= 0) continue;
    const va = t > Tdigerir - 0.2 ? su(tr(t, Tdigerir - 0.2, Tdigerir + 0.3)) : 0;
    const a = e.a + t * e.v, x = mez(Math.cos(a) * e.r, Math.cos(a) * 160, va), y = mez(Math.sin(a) * e.r * 1.2, 200 + Math.sin(a) * 140, va);
    enzima(g, x, y, e.s * u, Math.atan2(200 - y, -x) * va + (1 - va) * (a + 1.57), 0.5 + 0.5 * Math.sin(t * 14 + e.a), u);
  }
  g.restore();
  g.strokeStyle = "rgba(255,255,255,0.6)"; g.lineWidth = 5; g.stroke();
  g.globalCompositeOperation = "lighter"; g.fillStyle = "rgba(255,255,255,0.4)"; g.beginPath(); g.ellipse(-210, -230, 60, 120, 0.5, 0, Math.PI * 1.98); g.fill();
  g.restore();
  if (t > Tenzimas - 0.2) k.pastilla(g, 540, 640, "enzimas", "en tu saliva", "190,120,255", entra(tr(t, Tenzimas, Tenzimas + 0.3)), 70);
  velo(g, 0.45);
  golpeLuz(g, t, T0, "200,230,255", 0.15);
  marca(g);
}
