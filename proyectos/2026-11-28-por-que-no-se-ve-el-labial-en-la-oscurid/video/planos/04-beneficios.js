// «Y además hidrata, dura y le da volumen a tus labios.»
// Sus labios de cerca, con su luz:
// - «hidrata»: una gota de gloss cae sobre los labios y se extiende: quedan mojados y brillando.
// - «dura»: un reloj dorado se dibuja alrededor de la boca y su aguja da la vuelta; el brillo sigue ahí.
// - «volumen»: los labios se llenan (crecen un poco) y el brillo se agranda.
// - «brillo»: se apaga la luz alrededor (todo a grises y oscuro), pero los labios siguen rojos y brillando;
//   en «oscuridad», más oscuro aún, y sus brillos destellan.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { destello } from "#piezas/gloss-luz.js";
import { velo, marca } from "../mundo.js";
import { golpeLuz } from "#piezas/estudio.js";

export const desde = (vv) => vv.frase(7).inicio;

const { suave: su, tramo: tr, mez, pulso } = k;
const f7 = v.frase(7);
const T0 = f7.inicio, Thidrata = f7.t("hidrata"), Tdura = f7.t("dura"), Tvolumen = f7.t("volumen"), Tbrillo = f7.t("brillo"), Toscuridad = f7.t("oscuridad"), Tfin = v.frase(8).inicio;
export const momentos = { gota: Thidrata + 0.15, reloj: Tdura, volumen: Tvolumen, apaga: Tbrillo - 0.1, destella: Toscuridad + 0.1 };
const ROJO = ["#ff1f3d", "#b0081f"], BOCA = [540, 1295];

function escena(g, t, Z, cy, glossU) {
  g.save(); g.translate(540, cy); g.scale(Z, Z); g.translate(-BOCA[0], -BOCA[1]);
  chicaFrente(g, t, { labial: ROJO, gloss: glossU });
  g.restore();
}

export function dibuja(g, t) {
  const Z = mez(2.7, 2.9, su(tr(t, T0, Tfin))), cy = 1060;
  const extiende = su(tr(t, Thidrata + 0.1, Thidrata + 0.7));
  const lleno = su(tr(t, Tvolumen - 0.1, Tvolumen + 0.45));
  g.fillStyle = "#0a0410"; g.fillRect(0, 0, 1080, 1920);
  escena(g, t, Z, cy, extiende);
  // «volumen»: los labios, un poco más grandes (dibujados otra vez, más grandes, dentro de un óvalo alrededor de la boca)
  if (lleno > 0) {
    g.save(); g.beginPath(); g.ellipse(540, cy, 360, 170, 0, 0, Math.PI * 1.98); g.clip();
    g.translate(540, cy); g.scale(1 + 0.1 * lleno, 1 + 0.16 * lleno); g.translate(-540, -cy);
    escena(g, t, Z, cy, extiende);
    g.restore();
  }
  // la luz del gloss, de frente y rosa
  g.save(); g.globalCompositeOperation = "lighter";
  const lg = g.createRadialGradient(540, cy + 300, 0, 540, cy + 300, 900); lg.addColorStop(0, "rgba(255,150,200,0.16)"); lg.addColorStop(1, "rgba(255,150,200,0)");
  g.fillStyle = lg; g.fillRect(0, 0, 1080, 1920); g.restore();
  // «hidrata»: la gota que cae
  const cae = tr(t, Thidrata - 0.35, Thidrata + 0.12);
  if (cae > 0 && cae < 1) {
    const y = mez(520, cy - 30, cae * cae), r = 62;
    g.save(); g.translate(540, y);
    const dg = g.createRadialGradient(-10, -10, 2, 0, 0, r * 1.4); dg.addColorStop(0, "rgba(255,230,240,0.95)"); dg.addColorStop(0.5, "rgba(255,120,170,0.8)"); dg.addColorStop(1, "rgba(220,60,120,0.7)");
    g.fillStyle = dg; g.beginPath(); g.moveTo(0, -r * 2); g.bezierCurveTo(r * 0.3, -r, r, -r * 0.2, r, r * 0.3); g.arc(0, r * 0.3, r, 0, Math.PI); g.bezierCurveTo(-r, -r * 0.2, -r * 0.3, -r, 0, -r * 2); g.fill();
    g.fillStyle = "rgba(255,255,255,0.85)"; g.beginPath(); g.ellipse(-22, 4, 12, 22, -0.4, 0, Math.PI * 1.98); g.fill();
    g.restore();
  }
  destello(g, 540 - 80, cy + 40, pulso(t, Thidrata + 0.35, 0.12), 220);
  // «dura»: el reloj dorado alrededor de la boca; su aguja da una vuelta
  const reloj = su(tr(t, Tdura - 0.1, Tdura + 0.3)) * (1 - su(tr(t, Tvolumen - 0.15, Tvolumen + 0.2)));
  if (reloj > 0.01) {
    const vuelta = su(tr(t, Tdura, Tvolumen - 0.1));
    g.save(); g.translate(540, cy); g.globalAlpha = reloj; g.lineCap = "round";
    g.strokeStyle = "rgba(246,220,147,0.95)"; g.lineWidth = 12; g.shadowColor = "rgba(236,196,110,0.8)"; g.shadowBlur = 20;
    g.beginPath(); g.arc(0, 0, 400, -Math.PI / 2, -Math.PI / 2 + Math.PI * 1.98 * reloj); g.stroke();
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; g.lineWidth = i % 3 === 0 ? 10 : 5; g.beginPath(); g.moveTo(Math.sin(a) * 365, -Math.cos(a) * 365); g.lineTo(Math.sin(a) * 385, -Math.cos(a) * 385); g.stroke(); }
    const a = vuelta * Math.PI * 1.98; g.lineWidth = 9; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.sin(a) * 340, -Math.cos(a) * 340); g.stroke();
    g.restore();
  }
  // «volumen»: dos flechitas que abren hacia arriba y abajo
  const flechas = pulso(t, Tvolumen + 0.35, 0.3);
  if (flechas > 0.02) {
    g.save(); g.globalAlpha = flechas; g.strokeStyle = "rgba(255,255,255,0.95)"; g.lineWidth = 10; g.lineCap = "round"; g.lineJoin = "round";
    for (const s of [-1, 1]) { const y = cy + s * (230 + 40 * flechas); g.beginPath(); g.moveTo(500, y - s * 30); g.lineTo(540, y); g.lineTo(580, y - s * 30); g.stroke(); }
    g.restore();
  }
  // «brillo»: alrededor se va la luz y el color; los labios no
  const apaga = su(tr(t, Tbrillo - 0.15, Tbrillo + 0.3)), hondo = su(tr(t, Toscuridad - 0.1, Toscuridad + 0.4));
  if (apaga > 0.01) {
    const hueco = (a0, a1) => { const hg = g.createRadialGradient(0, 0, 0, 0, 0, 1); hg.addColorStop(0, a0); hg.addColorStop(0.55, a0); hg.addColorStop(1, a1); return hg; };
    const capa = (fill, modo) => { g.save(); g.globalCompositeOperation = modo; g.fillStyle = fill; g.translate(540, cy); g.scale(300 * (1 + 0.1 * lleno), 150 * (1 + 0.16 * lleno)); g.fillRect(-10, -20, 20, 40); g.restore(); };
    capa(hueco("rgba(128,128,128,0)", `rgba(128,128,128,${apaga})`), "saturation");
    capa(hueco("rgba(4,2,8,0)", `rgba(4,2,8,${apaga * mez(0.72, 0.88, hondo)})`), "source-over");
    // los brillos del gloss sobre los labios
    g.save(); g.globalCompositeOperation = "lighter"; g.lineCap = "round";
    const br = apaga * (0.75 + 0.25 * Math.sin(t * 5));
    for (const [x0, y0, x1, y1, w] of [[420, cy - 60, 500, cy - 78, 16], [585, cy - 78, 650, cy - 62, 14], [450, cy + 70, 600, cy + 76, 18]]) {
      g.strokeStyle = `rgba(255,235,245,${0.75 * br})`; g.lineWidth = w; g.shadowColor = "rgba(255,160,200,0.9)"; g.shadowBlur = 24;
      g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2, Math.min(y0, y1) - 8, x1, y1); g.stroke();
    }
    g.restore();
    destello(g, 475, cy - 70, pulso(t, Tbrillo + 0.25, 0.14), 200);
    destello(g, 610, cy + 72, pulso(t, Toscuridad + 0.2, 0.14), 240);
    destello(g, 620, cy - 70, pulso(t, Toscuridad + 0.45, 0.12), 170);
  }
  velo(g, 0.4);
  golpeLuz(g, t, T0, "255,150,200", 0.2);
  marca(g);
}
