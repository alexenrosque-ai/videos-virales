// «Ay, qué rico. Se lo echo al perro, al sofá y a su papá.»
// «rico»: la mamá en la sala huele el perfume, encantada. Montaje rápido: «perro»: el perro sentado y, pfff, la nube
// rosa; «sofá»: el sofá, rociado; «papá»: el papá dormido en la silla, rociado, con un ronquido.
import * as k from "#kit";
import { v } from "#voz";
import { destello } from "#piezas/gloss-luz.js";
import { velo, marca, mama, sala, perfume } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f = v.frase(4);
const T0 = f.inicio, Trico = f.t("rico"), Tperro = f.t("perro"), Tsofa = f.t("sofa"), Tpapa = f.t("papa"), Tfin = v.frase(5).inicio;
const C1 = Tperro - 0.12, C2 = Tsofa - 0.08, C3 = Tpapa - 0.2;
export const desde = (vv) => vv.frase(4).inicio;
export const momentos = { rico: Trico, perro: C1 + 0.1, sofa: C2 + 0.1, papa: C3 + 0.12 };

function perro(g, x, y, s, cierra) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = "#c68a4e"; g.beginPath(); g.ellipse(0, 120, 150, 130, 0, 0, 7); g.fill();
  g.beginPath(); g.ellipse(0, -60, 120, 105, 0, 0, 7); g.fill();
  g.fillStyle = "#8a5a2c"; for (const l of [-1, 1]) { g.beginPath(); g.ellipse(l * 115, -40, 40, 85, l * 0.25, 0, 7); g.fill(); }
  g.fillStyle = "#f1d7b4"; g.beginPath(); g.ellipse(0, -20, 60, 45, 0, 0, 7); g.fill();
  g.fillStyle = "#2a1a12"; g.beginPath(); g.ellipse(0, -40, 18, 13, 0, 0, 7); g.fill();
  g.strokeStyle = "#2a1a12"; g.lineWidth = 7; g.lineCap = "round";
  for (const l of [-1, 1]) { if (cierra > 0.5) { g.beginPath(); g.moveTo(l * 45 - 15, -95); g.lineTo(l * 45 + 15, -90); g.stroke(); } else { g.fillStyle = "#2a1a12"; g.beginPath(); g.arc(l * 45, -95, 11, 0, 7); g.fill(); } }
  g.fillStyle = "#e85a7a"; g.beginPath(); g.ellipse(0, 20, 18, 24 * (1 - cierra * 0.5), 0, 0, 7); g.fill();
  g.restore();
}
function sofa(g, x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = "#5e8fa8"; k.redondo(g, -380, -200, 760, 220, 60); g.fill();
  g.fillStyle = "#6fa3bd"; k.redondo(g, -360, 0, 720, 140, 30); g.fill();
  g.fillStyle = "#4b7890"; k.redondo(g, -440, -60, 120, 260, 50); g.fill(); k.redondo(g, 320, -60, 120, 260, 50); g.fill();
  g.fillStyle = "#f2c75c"; k.redondo(g, -250, -150, 160, 140, 30); g.fill();
  g.fillStyle = "#3a2a22"; g.fillRect(-380, 200, 30, 60); g.fillRect(350, 200, 30, 60);
  g.restore();
}
function papa(g, x, y, s, t) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = "#7a4a3a"; k.redondo(g, -230, -120, 460, 520, 70); g.fill();
  g.fillStyle = "#3f6a9a"; g.beginPath(); g.ellipse(0, 220, 200, 200, 0, 0, 7); g.fill();
  g.fillStyle = "#d9a07e"; g.beginPath(); g.arc(0, -10, 115, 0, 7); g.fill();
  g.fillStyle = "#3a2a22"; g.beginPath(); g.arc(0, -40, 118, Math.PI, 0); g.fill();
  g.fillStyle = "#3a2a22"; k.redondo(g, -60, 40, 120, 26, 12); g.fill(); // el bigote
  g.strokeStyle = "#3a2a22"; g.lineWidth = 7; g.lineCap = "round";
  for (const l of [-1, 1]) { g.beginPath(); g.arc(l * 45, -5, 22, 0.2, Math.PI - 0.2); g.stroke(); }
  g.fillStyle = "#fff"; g.font = "900 70px Figtree"; g.textAlign = "center";
  const z = (t * 1.5) % 1; g.globalAlpha = 1 - z; g.fillText("z", 150 + z * 60, -130 - z * 120); g.globalAlpha = 1;
  g.restore();
}

export function dibuja(g, t) {
  const rocia = (t0) => su(tr(t, t0, t0 + 0.35));
  if (t < C1) {
    // la mamá en la sala, oliendo el perfume
    sala(g, t, 0.85);
    const hu = su(tr(t, T0, Trico));
    mama(g, 680, 900, 0.75, { t, risa: 0.3 + 0.6 * hu });
    perfume(g, mez(500, 400, hu), mez(1300, 1180, hu), 0.75, -0.2, rocia(T0 + 0.15) * (1 - su(tr(t, Trico, Trico + 0.4))));
    destello(g, 380, 1000, pulso(t, Trico + 0.05, 0.3), 260);
    if (hu > 0.3) k.pastilla(g, 540, 1700, "«¡ay, qué rico!»", "", "255,214,240", su(tr(t, Trico - 0.2, Trico)), 66);
  } else {
    const bg = g.createRadialGradient(540, 1000, 50, 540, 1000, 1200); bg.addColorStop(0, "#f7d9b8"); bg.addColorStop(1, "#b77f63");
    g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
    g.fillStyle = "#8a5f4a"; g.fillRect(0, 1450, 1080, 470);
    let t0, nombre;
    if (t < C2) { t0 = C1; nombre = "al perro"; perro(g, 470, 1200, 1.5, rocia(t0 + 0.05)); }
    else if (t < C3) { t0 = C2; nombre = "al sofá"; sofa(g, 470, 1250, 1.1); }
    else { t0 = C3; nombre = "¡y a su papá!"; papa(g, 450, 1100, 1.25, t); }
    // la mano de la mamá con el perfume entra por la derecha y rocía
    const e = entra(tr(t, t0 - 0.05, t0 + 0.12));
    // la nube rosa sobre lo rociado
    const nb = rocia(t0 + 0.05);
    if (nb > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; for (let i = 0; i < 18; i++) { const a = i * 2.4, d = 60 + (i * 37) % 200; g.fillStyle = `rgba(255,190,225,${0.3 * nb})`; g.beginPath(); g.arc(560 + Math.cos(a) * d * nb, 1050 + Math.sin(a) * d * 0.7 * nb, 40 + (i % 4) * 14, 0, 7); g.fill(); } g.restore(); }
    perfume(g, mez(1250, 860, e), 1150, 1.2, -0.45, nb);
    g.fillStyle = "#e592b4"; k.redondo(g, mez(1300, 920, e), 1210, 300, 140, 60); g.fill();
    k.pastilla(g, 540, 1700, nombre, "", "255,226,180", 1, 72);
  }
  velo(g, 0.4);
  marca(g);
}
