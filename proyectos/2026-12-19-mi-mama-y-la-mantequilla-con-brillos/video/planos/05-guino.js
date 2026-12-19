// «Y a mí me lo regalan, ¿cierto?» «Comenta "quiero" y te avisamos antes que a nadie.»
// La mamá de perfil con el combo en las manos; «cierto»: guiña el ojo. Luego el comentario «quiero» entra y suena la
// campanita en «avisamos».
import * as k from "#kit";
import { v } from "#voz";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, mama, cocina, mantequilla } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f8 = v.frase(8), f9 = v.frase(9);
const T0 = f8.inicio, Tregalan = f8.t("regalan"), Tcierto = f8.t("cierto"), T9 = f9.inicio, Tquiero = f9.t("quiero"), Tavisamos = f9.t("avisamos"), Tnadie = f9.t("nadie");
export const desde = (vv) => vv.frase(8).inicio;
export const momentos = { regalan: Tregalan, cierto: Tcierto, quiero: Tquiero, avisamos: Tavisamos };

function campana(g, x, y, s, ang) {
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s); g.fillStyle = "#ffd34d";
  g.beginPath(); g.moveTo(-50, 40); g.bezierCurveTo(-50, -60, 50, -60, 50, 40); g.lineTo(62, 55); g.lineTo(-62, 55); g.closePath(); g.fill();
  g.beginPath(); g.arc(0, 66, 14, 0, 7); g.fill(); g.beginPath(); g.arc(0, -52, 10, 0, 7); g.fill(); g.restore();
}

export function dibuja(g, t) {
  const zf = su(tr(t, Tregalan - 0.3, Tcierto)) * (1 - su(tr(t, T9 - 0.1, T9 + 0.4)));
  vista(g, mez(1, 1.6, zf), mez(540, 600, zf), mez(960, 900, zf));
  cocina(g);
  const gu = pulso(t, Tcierto + 0.05, 0.35);
  mama(g, 700, 880, 0.72, { t, risa: Math.max(0.3, gu) });
  mantequilla(g, 420, 1330, 0.55, { t, abierto: 0 });
  g.save(); g.translate(560, 1320); g.rotate(0.15); gloss(g, 0, 0, 0.36, { nombre: "innata", luz: 0.5, t }); g.restore();
  
  destello(g, 470, 1180, pulso(t, Tregalan + 0.1, 0.3), 200);
  // el moño de regalo en «regalan»
  const r = entra(tr(t, Tregalan - 0.1, Tregalan + 0.25));
  if (r > 0) { g.save(); g.translate(480, 1180); g.scale(r, r); g.fillStyle = "#e8357a"; for (const l of [-1, 1]) { g.beginPath(); g.ellipse(l * 40, 0, 42, 24, l * 0.4, 0, 7); g.fill(); } g.beginPath(); g.arc(0, 0, 16, 0, 7); g.fill(); g.restore(); }
  sinVista(g);
  velo(g, 0.45);
  marca(g);
  // el comentario «quiero»
  const c = entra(tr(t, Tquiero - 0.2, Tquiero + 0.2));
  if (c > 0) {
    g.save(); g.globalAlpha = Math.min(1, c * 1.4); g.translate(540, mez(1650, 1520, c));
    g.fillStyle = "rgba(255,255,255,0.96)"; k.redondo(g, -330, -80, 660, 160, 80); g.fill();
    g.fillStyle = "#e592b4"; g.beginPath(); g.arc(-255, 0, 44, 0, 7); g.fill();
    g.fillStyle = "#222"; g.font = "700 40px Figtree"; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText("tú", -190, -30);
    g.font = "900 78px Figtree"; g.fillStyle = "#e8357a"; g.fillText("quiero", -190, 24);
    g.restore();
  }
  const b = entra(tr(t, Tavisamos - 0.15, Tavisamos + 0.2));
  if (b > 0) campana(g, 860, 1500, b * 1.1, Math.sin((t - Tavisamos) * 22) * 0.3 * Math.max(0, 1 - (t - Tavisamos)));
  const q = (txt, a0, a1, cc = "255,214,240", tam = 62) => { const a = su(tr(t, a0, a0 + 0.2)) * (1 - su(tr(t, a1 - 0.2, a1))); if (a > 0.01) k.pastilla(g, 540, 1720, txt, "", cc, a, tam); };
  q("«¿y a mí me lo regalan?»", Tregalan - 0.2, T9);
  q("te avisamos antes que a nadie", Tavisamos, 99, "255,226,180", 52);
}
