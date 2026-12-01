// La insignia de una serie («PARTE 1 · ASÍ SE CAE TU PELO») y un calendario que pasa meses (pieza compartida).
//   import { insignia, calendarioMeses } from "#piezas/serie.js";
//   insignia(g, 1, "ASÍ SE CAE TU PELO", al);            // en pantalla (sin vista), arriba, bajo los subtítulos
//   calendarioMeses(g, x, y, s, ["ENERO","FEBRERO","MARZO","ABRIL"], u);  // u: 0..1 por los meses (pasa la hoja)
import * as k from "#kit";

export function insignia(g, n, titulo, al = 1, y = 610) {
  if (al <= 0.01) return;
  g.save(); g.globalAlpha *= al;
  g.font = "900 46px Figtree"; const w1 = g.measureText(`PARTE ${n}`).width + 50;
  g.font = "800 40px Figtree"; const w2 = g.measureText(titulo).width + 50;
  const W = w1 + w2, x0 = 540 - W / 2;
  g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 24; g.shadowOffsetY = 8;
  g.fillStyle = "#0B9B79"; k.redondo(g, x0, y - 40, w1, 80, 40); g.fill();
  g.fillStyle = "rgba(4,12,10,0.85)"; k.redondo(g, x0 + w1 - 30, y - 34, w2 + 30, 68, 34); g.fill();
  g.shadowColor = "rgba(0,0,0,0)";
  g.fillStyle = "#ffffff"; g.textBaseline = "middle"; g.textAlign = "center";
  g.font = "900 46px Figtree"; g.fillText(`PARTE ${n}`, x0 + w1 / 2, y + 2);
  g.font = "800 40px Figtree"; g.fillText(titulo, x0 + w1 + w2 / 2 - 5, y + 2);
  g.restore();
}
export function calendarioMeses(g, x, y, s, meses, u) {
  const n = meses.length, f = Math.min(n - 1, u * (n - 1)), i = Math.floor(f), p = f - i;
  g.save(); g.translate(x, y); g.scale(s, s);
  const hoja = (txt, giro) => {
    g.save(); if (giro) { g.translate(0, -230); g.scale(1, Math.cos(giro * Math.PI)); g.translate(0, 230); }
    g.shadowColor = "rgba(0,0,0,0.45)"; g.shadowBlur = 40; g.shadowOffsetY = 20;
    g.fillStyle = "#f6f2ea"; k.redondo(g, -230, -230, 460, 460, 30); g.fill(); g.shadowColor = "rgba(0,0,0,0)";
    g.fillStyle = "#c8352a"; k.redondo(g, -230, -230, 460, 110, 30); g.fill(); g.fillRect(-230, -170, 460, 50);
    g.fillStyle = "#fff"; g.font = "900 64px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 0, -172);
    g.fillStyle = "rgba(0,0,0,0.12)"; for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) g.fillRect(-200 + c * 68, -90 + r * 72, 56, 58);
    g.restore();
  };
  hoja(meses[Math.min(n - 1, i + 1)], 0);
  if (p < 0.5 || i + 1 >= n) hoja(meses[i], i + 1 < n ? p : 0);
  for (const xx of [-120, 120]) { g.fillStyle = "#555"; k.redondo(g, xx - 12, -270, 24, 70, 12); g.fill(); }
  g.restore();
}
