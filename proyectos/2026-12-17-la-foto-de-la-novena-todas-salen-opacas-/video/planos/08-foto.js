// «Frente al pesebre, entre buñuelos y villancicos, la que brilla en la foto es ella.»
// La foto ya tomada, como una foto impresa (borde blanco, un poco ladeada), sobre la mesa. Una sola cámara que se aleja:
// - «pesebre»: destello en la estrella del pesebre. «buñuelos»: destello en el plato. «villancicos»: suben notas.
// - «brilla»: en la foto, sus labios brillan: «ella».
import * as k from "#kit";
import { v } from "#voz";
import { destello } from "#piezas/gloss-luz.js";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca } from "../mundo.js";
import { grupo, GRUPO } from "./01-foto.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f8 = v.frase(8);
const T0 = f8.inicio, Tpesebre = f8.t("pesebre"), Tbunuelos = f8.t("bunuelos"), Tvillancicos = f8.t("villancicos"), Tbrilla = f8.t("brilla"), Tella = f8.t("ella"), Tfin = v.frase(9).inicio;
export const desde = (vv) => vv.frase(8).inicio;
export const momentos = { pesebre: Tpesebre, bunuelos: Tbunuelos, villancicos: Tvillancicos, brilla: Tbrilla };

function nota(g, x, y, s, al) {
  g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha *= al; g.fillStyle = "#fff3d6";
  g.beginPath(); g.ellipse(0, 0, 22, 16, -0.4, 0, Math.PI * 1.98); g.fill();
  g.fillRect(16, -90, 7, 90); g.beginPath(); g.moveTo(23, -90); g.quadraticCurveTo(60, -70, 48, -30); g.quadraticCurveTo(50, -60, 23, -66); g.fill();
  g.restore();
}

export function dibuja(g, t) {
  // la mesa de madera detrás de la foto
  const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#4a2a16"); bg.addColorStop(1, "#24130a");
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  g.strokeStyle = "rgba(0,0,0,0.18)"; g.lineWidth = 4; for (let y = 60; y < 1920; y += 140) { g.beginPath(); g.moveTo(0, y); g.lineTo(1080, y + 30); g.stroke(); }
  const s = mez(1.1, 0.8, su(tr(t, T0, T0 + 1.2))), ang = mez(0, -0.05, su(tr(t, T0, T0 + 1.2)));
  // la foto: el grupo, ya con flash, con su borde blanco
  g.save(); g.translate(540, 1000); g.rotate(ang); g.scale(s, s);
  g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 40; g.fillStyle = "#fbf8f2"; g.fillRect(-540 - 36, -760 - 36, 1080 + 72, 1560 + 150); g.shadowBlur = 0;
  g.beginPath(); g.rect(-540, -760, 1080, 1560); g.clip();
  g.translate(-540, -1000 - 260);
  grupo(g, t, 1, { cierra: 0 });
  g.save(); g.globalCompositeOperation = "screen"; g.fillStyle = "rgba(255,250,245,0.06)"; g.fillRect(-600, -600, 2280, 3120); g.restore();
  g.restore();
  // dónde quedan las cosas de la foto en pantalla
  const F = (x, y) => { const X = (x - 540) * s, Y = (y - 1260) * s; return [540 + X * Math.cos(ang) - Y * Math.sin(ang), 1000 + X * Math.sin(ang) + Y * Math.cos(ang)]; };
  const [ex, ey] = F(540, 700 - 350), [px, py] = F(250, 1700), [lx, ly] = F(GRUPO[2][0], GRUPO[2][1]);
  destello(g, ex, ey, pulso(t, Tpesebre + 0.1, 0.25), 260);
  destello(g, px, py, pulso(t, Tbunuelos + 0.15, 0.25), 240);
  const n = su(tr(t, Tvillancicos - 0.2, Tvillancicos + 0.3)) * (1 - su(tr(t, Tbrilla - 0.2, Tbrilla + 0.2)));
  if (n > 0.01) for (const [i, [nx, ny]] of [[160, 1500], [900, 1350], [820, 1650], [260, 1250]].entries()) { const u = (t - Tvillancicos + i * 0.2) * 120; nota(g, nx + 20 * Math.sin(t * 3 + i), ny - u, 0.9 + 0.2 * (i % 2), n); }
  destello(g, lx + 20, ly + 4, pulso(t, Tbrilla + 0.05, 0.3), 460);
  const e = su(tr(t, Tella - 0.1, Tella + 0.2)) * (1 - su(tr(t, Tfin - 0.3, Tfin - 0.05)));
  if (e > 0.01) k.pastilla(g, lx, ly + 160, "ella", "", "255,170,215", e, 72);
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,240,220", 0.15);
  marca(g);
}
