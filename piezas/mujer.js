// La mujer de perfil (pieza): pelo largo castaño, pestañas y labios, sobre el perfil de #piezas/perfil-barba.js sin
// barba. fino (0..1) afina su pelo por toda la cabeza (se ve la piel), como pasa en la caída en mujeres.
//   import { mujer, PIEL_MUJER } from "#piezas/mujer.js";
//   mujer(g, t, { x: 820, y: 1130, esc: 0.95, mira: -1 }, { fino: 0, luz: 0, piel: PIEL_MUJER });
import * as k from "#kit";
import { perfil, curvaCerrada, CARA } from "#piezas/perfil-barba.js";

const { azar } = k;
export const PIEL_MUJER = ["#f0c3a0", "#c98f6a", "#7a4a30"];
const PELO_LARGO = [[150, -330], [120, -470], [-20, -540], [-200, -480], [-330, -250], [-360, 50], [-330, 420], [-200, 470], [-160, 200], [-150, -60], [-120, -250], [40, -380], [110, -300]];
const azM = azar(31);
const HEBRAS = Array.from({ length: 160 }, () => ({ x: -320 + azM() * 300, y0: -480 + azM() * 200, l: 400 + azM() * 450, c: (azM() - 0.5) * 60, tono: azM() }));
// fino: 0 pelo pleno; 1 muy fino (se ve la piel por toda la cabeza)
export function mujer(g, t, o, { fino = 0, luz = 0, piel = PIEL_MUJER } = {}) {
  const mira = o.mira ?? 1;
  // el pelo de atrás (largo), primero
  g.save(); g.translate(o.x, o.y); g.scale(o.esc * mira, o.esc);
  g.globalAlpha = 1 - 0.45 * fino;
  curvaCerrada(g, PELO_LARGO); const hg = g.createLinearGradient(100, -500, -300, 400); hg.addColorStop(0, "#4a2a16"); hg.addColorStop(1, "#1a0c05"); g.fillStyle = hg; g.fill();
  g.save(); curvaCerrada(g, PELO_LARGO); g.clip(); g.lineCap = "round";
  for (const h of HEBRAS) { g.strokeStyle = h.tono > 0.5 ? "rgba(120,70,35,0.5)" : "rgba(20,10,4,0.5)"; g.lineWidth = 4; g.beginPath(); g.moveTo(h.x, h.y0); g.quadraticCurveTo(h.x + h.c, h.y0 + h.l / 2, h.x + h.c * 0.4, h.y0 + h.l); g.stroke(); }
  g.restore();
  g.restore();
  perfil(g, { ...o, mira, piel, pelos: null, dens: () => 0, largo: 0, luz, t });
  g.save(); g.translate(o.x, o.y); g.scale(o.esc * mira, o.esc);
  // las pestañas y los labios
  g.strokeStyle = "#1a0c05"; g.lineWidth = 5; g.lineCap = "round";
  for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(108 + i * 4, -214); g.lineTo(122 + i * 6, -228 + i * 2); g.stroke(); }
  g.fillStyle = "rgba(200,70,80,0.75)"; g.beginPath(); g.moveTo(108, -28); g.quadraticCurveTo(124, -44, 131, -50); g.lineTo(124, -28); g.quadraticCurveTo(130, -12, 126, -6); g.lineTo(110, -20); g.closePath(); g.fill();
  // el pelo de encima de la cabeza (sobre la frente): se afina dejando ver la piel
  g.save(); curvaCerrada(g, CARA); g.clip();
  g.globalAlpha = 1 - 0.55 * fino;
  g.beginPath(); g.moveTo(140, -330); g.quadraticCurveTo(110, -500, -60, -520); g.quadraticCurveTo(-240, -500, -320, -250); g.lineTo(-300, -120); g.quadraticCurveTo(-160, -320, 40, -360); g.closePath();
  g.fillStyle = hg2(g); g.fill();
  g.restore();
  g.restore();
}
function hg2(g) { const h = g.createLinearGradient(100, -500, -300, -100); h.addColorStop(0, "#5a341c"); h.addColorStop(1, "#1e0e06"); return h; }

