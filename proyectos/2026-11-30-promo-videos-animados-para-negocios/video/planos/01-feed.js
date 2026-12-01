// Frases 1-2. Fotograma 0: el celular a pantalla llena, el pulgar pasa publicaciones de descuento a toda velocidad.
// «viendo»: frena y se queda en un video animado (la estrella verde), que se reproduce. Frase 2: la cámara se aleja,
// el celular queda a la izquierda y a su lado llegan «Lo vio entero» (explica), «Lo guardó» (sabían) y
// «Lo compartió» (mueven); la barra de progreso del video se llena.
import * as k from "#kit";
import { v } from "#voz";
import { telefono, reel, fondo, pulgar, cargarClips, SW, SH, LLENA } from "#piezas/celular.js";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { velo, texto, insignia, ICONOS } from "../mundo.js";

const { suave, tramo, mez, entra, sale } = k;
export const desde = 0;

const clip = await cargarClips(new URL("../clips/", import.meta.url), ["estrella"]);
const f1 = v.frase(1), f2 = v.frase(2);
const T = { aterriza: f1.t("viendo") + 0.1, este: f1.t("este"), aleja: f2.inicio, explica: f2.t("explica"), sabian: f2.t("sabian"), mueven: f2.t("mueven"), fin: v.frase(3).inicio };
// el desplazamiento (en pantallas) en cada momento: rápido al principio y frena en el video
const CLAVES = [[0, 0.15], [0.62, 1], [1.2, 2], [1.8, 3], [2.5, 4], [3.4, 4.8], [T.aterriza, 5]];
const ofs = k.claves(CLAVES);
export const momentos = { pasa: CLAVES.slice(0, -1).map(([t]) => t + 0.05), aterriza: T.aterriza, aleja: T.aleja + 0.05, insignias: [T.explica, T.sabian, T.mueven] };

// Las publicaciones de descuento (1080 × 1920): planas, iguales entre sí.
const FLYERS = [
  { bg: ["#e8322b", "#b81d18"], a: "PROMO", b: "20%", c: "SOLO HOY", col: "#ffe14d" },
  { bg: ["#1d4fd6", "#12318a"], a: "2 x 1", b: "", c: "EN TODO", col: "#ffffff" },
  { bg: ["#ffcc00", "#e0a800"], a: "OFERTA", b: "-30%", c: "ÚLTIMOS DÍAS", col: "#d11a1a" },
  { bg: ["#7b2fd1", "#4d1690"], a: "DESCUENTO", b: "15%", c: "PAGA EN EFECTIVO", col: "#ffe14d" },
  { bg: ["#0f9d58", "#0a6b3c"], a: "LIQUIDACIÓN", b: "-50%", c: "HASTA AGOTAR", col: "#ffffff" },
];
function flyer(g, f) {
  const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, f.bg[0]); bg.addColorStop(1, f.bg[1]);
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  // un estallido de rayos detrás, como un flyer de tienda
  g.save(); g.translate(540, 1000); g.fillStyle = "rgba(255,255,255,0.08)";
  for (let i = 0; i < 16; i++) { g.rotate(Math.PI / 8); g.beginPath(); g.moveTo(0, 0); g.lineTo(-90, -1400); g.lineTo(90, -1400); g.fill(); }
  g.restore();
  texto(g, f.a, 540, 820, f.a.length > 8 ? 130 : 170, "#fff", 900);
  if (f.b) texto(g, f.b, 540, 1080, 320, f.col, 900);
  g.save(); k.redondo(g, 190, 1300, 700, 130, 65); g.fillStyle = "rgba(0,0,0,0.25)"; g.fill(); g.restore();
  texto(g, f.c, 540, 1366, 70, "#fff", 800, 0);
}

function pantalla(g, t) {
  const o = ofs(Math.min(t, T.aterriza)) * SH;
  const vel = Math.abs(ofs(Math.min(t, T.aterriza) + 1 / 60) - ofs(Math.min(t, T.aterriza))) * 60; // pantallas por segundo
  for (let i = 0; i <= 5; i++) {
    const y = i * SH - o;
    if (y > SH || y < -SH) continue;
    g.save(); g.translate(0, y);
    g.fillStyle = "#000"; g.fillRect(0, 0, SW, SH);
    if (i < 5) reel(g, (gg) => flyer(gg, FLYERS[i]));
    else reel(g, (gg) => clip(gg, "estrella", Math.max(0, Math.min(t, T.fin - 0.35) - 3.9)));
    g.restore();
  }
  // la estela de la velocidad: rayas verticales suaves
  if (vel > 0.4) {
    g.save(); g.globalAlpha = Math.min(0.35, (vel - 0.4) * 0.25); g.fillStyle = "#fff";
    const az = k.azar(Math.floor(t * 30));
    for (let i = 0; i < 14; i++) g.fillRect(az() * SW, az() * SH, 3, 120 + az() * 260);
    g.restore();
  }
  // la barra de progreso del video, que se llena mientras se ve
  if (t > T.aterriza) {
    const u = tramo(t, T.aterriza, T.mueven + 0.3);
    g.fillStyle = "rgba(255,255,255,0.25)"; g.fillRect(0, SH - 14, SW, 8);
    g.fillStyle = "#ffd23f"; g.fillRect(0, SH - 14, SW * u, 8);
  }
}

function dedo(g, t) {
  if (t > T.aterriza + 0.7) return;
  let x = 430, y, ap = 0;
  if (t < T.aterriza) {
    let i = 0; while (i + 1 < CLAVES.length - 1 && t >= CLAVES[i + 1][0]) i++;
    const a = CLAVES[i][0], b = CLAVES[i + 1][0], u = tramo(t, a, b);
    if (u < 0.5) { y = mez(1000, 520, suave(u / 0.5)); ap = 1; }
    else { y = mez(520, 1000, suave((u - 0.5) / 0.5)); ap = 0; x = 450; }
  } else { y = mez(1000, 2200, sale(tramo(t, T.aterriza, T.aterriza + 0.7))); }
  pulgar(g, x, y, -0.3, ap, 1100);
}

export function dibuja(g, t) {
  fondo(g, 540, 1000, 0.32);
  const u = suave(tramo(t, T.aleja, T.aleja + 0.8));
  const cx = mez(540, 380, u), cy = mez(960, 1010, u), esc = mez(LLENA, 0.8, u);
  telefono(g, cx, cy, esc, mez(0, -0.04, u), (gg) => pantalla(gg, t), u, (gg) => dedo(gg, t));
  // «este»: el video late una vez, como señalándolo
  if (t > T.este - 0.1 && t < T.este + 0.6) { g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, 540, 1000, 1400, "255,220,120", 0.25 * k.pulso(t, T.este + 0.1, 0.18)); g.restore(); }
  // las insignias al lado del celular
  const ins = [
    [T.explica, 680, "Lo vio entero", "60,200,110", ICONOS.ok],
    [T.sabian, 850, "Lo guardó", "255,190,40", ICONOS.guardar],
    [T.mueven - 0.2, 1020, "Lo compartió", "80,150,255", ICONOS.enviar],
  ];
  for (const [t0, y, s, col, ic] of ins) {
    const e = entra(tramo(t, t0 - 0.04, t0 + 0.3));
    if (e <= 0) continue;
    insignia(g, mez(1150, 560, e), y, 1.1 * (0.9 + 0.1 * e), s, col, ic, e);
  }
  velo(g, mez(0.55, 0.35, u));
  sombraSubtitulos(g, t);
}
