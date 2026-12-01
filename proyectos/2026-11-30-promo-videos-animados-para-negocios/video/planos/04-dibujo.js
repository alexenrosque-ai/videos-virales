// Frase 6: «Este video que estás viendo está hecho así: dibujado y animado, palabra por palabra.»
// Corte en «Este»: una mesa de dibujo azul con su cuadrícula, y las esquinas de un visor. Un lápiz de luz dibuja las
// gafas trazo a trazo hasta «dibujado»; «animado»: se rellenan de color, saltan y brillan; «palabra por palabra»:
// debajo, una onda de voz y cada palabra sale en su pastilla en el momento en que se dice.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { golpeLuz } from "#piezas/estudio.js";
import { gafas, velo, texto } from "../mundo.js";

const { suave, tramo, mez, entra } = k;
const f = v.frase(6);
const T = { ini: f.inicio, dibujado: f.t("dibujado"), animado: f.t("animado"), p1: f.t("palabra"), por: f.t("por"), p2: f.t("palabra", 2), fin: v.frase(7).inicio };
export const desde = (vv) => vv.frase(6).inicio - 0.04;
export const momentos = { traza: T.ini + 0.1, animado: T.animado, palabras: [T.p1, T.por, T.p2] };

function mesa(g, t) {
  const fg = g.createRadialGradient(540, 950, 100, 540, 950, 1300);
  fg.addColorStop(0, "#15396b"); fg.addColorStop(1, "#06122a");
  g.fillStyle = fg; g.fillRect(0, 0, 1080, 1920);
  g.strokeStyle = "rgba(120,190,255,0.12)"; g.lineWidth = 2;
  for (let x = 0; x <= 1080; x += 60) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 1920); g.stroke(); }
  for (let y = 0; y <= 1920; y += 60) { g.beginPath(); g.moveTo(0, y); g.lineTo(1080, y); g.stroke(); }
  g.strokeStyle = "rgba(120,190,255,0.22)"; g.lineWidth = 3;
  for (let x = 0; x <= 1080; x += 300) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 1920); g.stroke(); }
  // las esquinas del visor: «este video»
  g.strokeStyle = "rgba(255,255,255,0.85)"; g.lineWidth = 10; g.lineCap = "round";
  const m = 70, y0 = 540, y1 = 1440, L = 90;
  for (const [x, y, sx, sy] of [[m, y0, 1, 1], [1080 - m, y0, -1, 1], [m, y1, 1, -1], [1080 - m, y1, -1, -1]]) {
    g.beginPath(); g.moveTo(x, y + sy * L); g.lineTo(x, y); g.lineTo(x + sx * L, y); g.stroke();
  }
  // el punto rojo de grabación
  const rec = 0.6 + 0.4 * Math.sin(t * 5);
  g.fillStyle = `rgba(255,50,50,${rec})`; g.beginPath(); g.arc(m + 40, y0 + 50, 14, 0, Math.PI * 2); g.fill();
  g.save(); g.font = "800 34px Figtree"; g.fillStyle = "rgba(255,255,255,0.85)"; g.textBaseline = "middle"; g.fillText("REC", m + 66, y0 + 52); g.restore();
}

export function dibuja(g, t) {
  mesa(g, t);
  const traza = tramo(t, T.ini - 0.45, T.dibujado + 0.1);
  const rell = suave(tramo(t, T.animado - 0.1, T.animado + 0.35));
  const salto = rell > 0 ? Math.abs(Math.sin((t - T.animado) * 7)) * Math.exp(-(t - T.animado) * 2.2) : 0;
  const giro = rell > 0 ? 0.08 * Math.sin((t - T.animado) * 5) * Math.exp(-(t - T.animado) * 1.2) : 0;
  const y = 960 - 120 * salto;
  if (rell > 0) { g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, 540, y, 1200, "255,120,170", 0.35 * rell); g.restore(); }
  g.save(); g.translate(540, y); g.rotate(giro); g.translate(-540, -y);
  gafas(g, 540, y, 1.35, { relleno: rell, trazo: rell < 1 ? traza : null, empana: 0 });
  g.restore();
  // la punta del lápiz de luz, mientras dibuja
  if (traza > 0 && traza < 1) {
    g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, 540 + 380 * Math.cos(t * 4), 960 + 160 * Math.sin(t * 4), 160, "150,240,255", 0.7); g.restore();
  }
  if (t > T.animado) k.fogonazo(g, 540, 960, (t - T.animado) * 1.5, 1100, "255,170,210");
  // la onda de voz y las palabras
  const onda = entra(tramo(t, T.p1 - 0.35, T.p1));
  if (onda > 0) {
    g.save(); g.globalAlpha *= onda; g.strokeStyle = "rgba(255,210,63,0.9)"; g.lineWidth = 6; g.lineCap = "round";
    for (let i = 0; i < 30; i++) {
      const x = 180 + i * 25, h = 20 + 60 * Math.abs(Math.sin(i * 1.7 + t * 9)) * (t < f.fin ? 1 : 0.2);
      g.beginPath(); g.moveTo(x, 1290 - h / 2); g.lineTo(x, 1290 + h / 2); g.stroke();
    }
    g.restore();
  }
  const pal = [[T.p1, "palabra", 280], [T.por, "por", 540], [T.p2, "palabra", 800]];
  for (const [t0, s, x] of pal) {
    const e = entra(tramo(t, t0 - 0.04, t0 + 0.22));
    if (e <= 0) continue;
    g.save(); g.translate(x, 1170); g.scale(0.6 + 0.4 * e, 0.6 + 0.4 * e); g.globalAlpha *= e;
    g.font = "900 54px Figtree"; const w = g.measureText(s).width + 50;
    k.redondo(g, -w / 2, -42, w, 84, 42); g.fillStyle = "#ffd23f"; g.fill();
    texto(g, s, 0, 2, 54, "#1a1206", 900, 0); g.restore();
  }
  golpeLuz(g, t, T.ini, "120,200,255", 0.25);
  velo(g, 0.35);
  sombraSubtitulos(g, t);
}
