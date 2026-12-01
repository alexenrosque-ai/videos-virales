// «Porque el mejor labial no es el que te hace buscar la luz: es el que la trae.
//  Es el labial más viral de TikTok, y lo encuentras en @somosinnata.»
// El gloss de Innata, enorme, en la oscuridad, con una sola cámara:
// - «Porque»: el gloss cerrado llega flotando y se mece; un reflejo recorre la tapa plateada.
// - «trae»: la tapa se abre y su luz LED se enciende: la luz rosa llena la pantalla.
// - «viral»: suben corazones a su alrededor; «@somosinnata»: aparece la etiqueta dorada con la cuenta.
import * as k from "#kit";
import { v } from "#voz";
import { velo, f, ORO , marca } from "../mundo.js";
import { gloss, destello } from "../mundo-gloss.js";
import { golpeLuz } from "#piezas/estudio.js";

export const desde = (vv) => vv.frase(12).inicio;

const { suave: su, tramo: tr, mez, pulso, azar } = k;
const f12 = f(12), f13 = f(13);
const T0 = f12.inicio, Tbuscar = f12.t("buscar"), Ttrae = f12.t("trae"), Tviral = f13.t("viral"), Tcuenta = f13.t("somosinnata"), Tfin = v.frase(14).inicio;
export const momentos = { llega: T0 + 0.1, trae: Ttrae, corazones: [], cuenta: Tcuenta };

// los corazones que suben en «viral» (cada uno con su sitio y su momento)
const azC = azar(1313);
const CORAZONES = Array.from({ length: 12 }, (_, i) => ({ x: 120 + azC() * 840, t0: Tviral - 0.15 + i * 0.13, tam: 80 + azC() * 70, vel: 380 + azC() * 260, fase: azC() * 6 }));
momentos.corazones = CORAZONES.slice(0, 6).map((c) => c.t0);
const azP = azar(99);
const MOTAS = Array.from({ length: 50 }, () => ({ x: azP() * 1080, y: azP() * 1920, r: 2 + azP() * 5, f: azP() * 6, v: 20 + azP() * 40 }));

function corazon(g, x, y, s, al) {
  g.save(); g.translate(x, y); g.scale(s / 100, s / 100);
  const gr = g.createLinearGradient(-50, -40, 50, 60); gr.addColorStop(0, "#ff8fbd"); gr.addColorStop(1, "#e2306c");
  g.globalAlpha *= al; g.fillStyle = gr;
  g.beginPath(); g.moveTo(0, 35); g.bezierCurveTo(-60, -5, -45, -60, 0, -28); g.bezierCurveTo(45, -60, 60, -5, 0, 35); g.fill();
  g.fillStyle = "rgba(255,255,255,0.6)"; g.beginPath(); g.ellipse(-20, -22, 9, 5, -0.6, 0, Math.PI * 1.98); g.fill();
  g.restore();
}

export function dibuja(g, t) {
  const abre = su(tr(t, Ttrae - 0.3, Ttrae + 0.1)), luz = su(tr(t, Ttrae - 0.05, Ttrae + 0.3));
  // el fondo: oscuro, ciruela, con un resplandor rosa y dorado que crece con la luz
  g.fillStyle = "#0b0410"; g.fillRect(0, 0, 1080, 1920);
  const fg = g.createRadialGradient(540, 1050, 0, 540, 1050, 1100);
  fg.addColorStop(0, `rgba(${mez(90, 255, luz)},${mez(30, 110, luz)},${mez(80, 170, luz)},${0.45 + 0.35 * luz})`); fg.addColorStop(1, "rgba(20,6,24,0)");
  g.fillStyle = fg; g.fillRect(0, 0, 1080, 1920);
  // motas doradas que flotan
  g.save(); g.globalCompositeOperation = "lighter";
  for (const m of MOTAS) { const y = ((m.y - (t - T0) * m.v) % 1920 + 1920) % 1920; g.fillStyle = `rgba(${ORO},${0.25 + 0.3 * Math.max(0, Math.sin(t * 2 + m.f))})`; g.beginPath(); g.arc(m.x, y, m.r, 0, Math.PI * 1.98); g.fill(); }
  g.restore();
  // el gloss: llega flotando desde abajo, se mece; en «trae» se abre y se aleja un poco para que quepa la tapa
  const llega = k.entra(tr(t, T0 - 0.05, T0 + 0.6));
  const esc = mez(1.3, 1.08, abre), y = mez(1700, mez(1130, 1200, abre), llega) + Math.sin((t - T0) * 1.6) * 14;
  const ang = Math.sin((t - T0) * 1.1) * 0.08;
  gloss(g, 540, y, esc, { ang, abierto: 0.6 * abre, luz: 0.45 * luz, t });
  // el reflejo que recorre la tapa plateada (mientras está cerrada)
  destello(g, 540 + mez(-80, 80, tr(t, Tbuscar - 0.2, Tbuscar + 0.4)), y - 330 * esc, pulso(t, Tbuscar + 0.1, 0.2) * (1 - abre), 200);
  // el golpe de luz en «trae»
  const golpe = pulso(t, Ttrae + 0.1, 0.15);
  if (golpe > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,170,210,${0.55 * golpe})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  // los corazones de «viral»
  for (const c of CORAZONES) {
    const u = t - c.t0; if (u <= 0 || u > 2.6) continue;
    const yy = 1450 - u * c.vel, al = Math.min(1, u * 5) * (1 - su(tr(u, 1.6, 2.6)));
    corazon(g, c.x + Math.sin(u * 3 + c.fase) * 30, yy, c.tam * Math.min(1, 0.4 + u * 3), al);
  }
  // la etiqueta dorada con la cuenta
  const cuenta = k.entra(tr(t, Tcuenta - 0.15, Tcuenta + 0.3));
  if (cuenta > 0) {
    g.save(); g.translate(540, 1400); g.scale(mez(0.6, 1, cuenta), mez(0.6, 1, cuenta)); g.globalAlpha *= cuenta;
    g.font = "800 78px Figtree"; const w = g.measureText("@somosinnata").width + 90;
    g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 30; g.shadowOffsetY = 10;
    const gg = g.createLinearGradient(-w / 2, -60, w / 2, 60); gg.addColorStop(0, "#f6dc93"); gg.addColorStop(0.5, "#fff1c4"); gg.addColorStop(1, "#c99a45");
    g.fillStyle = gg; k.redondo(g, -w / 2, -62, w, 124, 62); g.fill();
    g.shadowColor = "transparent"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#4a1830"; g.fillText("@somosinnata", 0, 4);
    g.restore();
    destello(g, 540 + w0(cuenta), 1360, pulso(t, Tcuenta + 0.35, 0.12), 150);
  }
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,150,200", 0.25);
  marca(g);
}
const w0 = (u) => 260 * u;
