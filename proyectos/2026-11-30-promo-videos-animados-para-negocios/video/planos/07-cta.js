// Frase 10: «Escríbeme y te hago el primer video de tu negocio gratis.»
// Corte en «Escríbeme»: un botón verde enorme «ESCRÍBEME» con su globo de chat, que late; el pulgar llega y lo aprieta
// en «hago» (fogonazo y confeti). «gratis»: cae colgada una etiqueta dorada «1er VIDEO GRATIS» y se balancea; reposa
// hasta el final. Debajo, el contacto del creador (CONTACTO, en mundo.js), si ya lo dio.
import * as k from "#kit";
import { v } from "#voz";
import { fondo, pulgar } from "#piezas/celular.js";
import { etiquetaColgada, balanceo } from "#piezas/etiqueta-colgada.js";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, texto, CONTACTO } from "../mundo.js";

const { suave, tramo, mez, entra, sale } = k;
const f = v.frase(10);
const T = { ini: f.inicio, hago: f.t("hago"), primer: f.t("primer"), gratis: f.t("gratis"), fin: v.duracion };
export const desde = (vv) => vv.frase(10).inicio - 0.04;
export const momentos = { aprieta: T.hago + 0.02, cae: T.primer - 0.05, sello: T.gratis };
const BY = 1230;
const CONFETI = (() => { const az = k.azar(1010), l = []; for (let i = 0; i < 80; i++) { const a = az() * Math.PI * 2, s = 600 + az() * 1300; l.push({ vx: Math.cos(a) * s, vy: Math.sin(a) * s - 700, giro: (az() - 0.5) * 16, c: ["#2fd27a", "#ffd23f", "#4aa3ff", "#ff5f8a", "#ffffff"][i % 5], w: 14 + az() * 18 }); } return l; })();

function boton(g, x, y, hunde, brilla) {
  const W = 820, H = 220;
  g.save(); g.translate(x, y + 14 * hunde);
  if (brilla > 0) k.brillo(g, 0, 0, 1500, "60,220,120", 0.55 * brilla);
  k.redondo(g, -W / 2, -H / 2 + 26 * (1 - hunde), W, H, H / 2); g.fillStyle = "#0b6b3a"; g.fill();
  k.redondo(g, -W / 2, -H / 2, W, H, H / 2);
  const bg = g.createLinearGradient(0, -H / 2, 0, H / 2); bg.addColorStop(0, "#5ef09a"); bg.addColorStop(0.5, "#22c768"); bg.addColorStop(1, "#159a4f");
  g.fillStyle = bg; g.fill();
  g.fillStyle = "rgba(255,255,255,0.28)"; k.redondo(g, -W / 2 + 40, -H / 2 + 16, W - 80, 50, 25); g.fill();
  // el globo de chat
  g.save(); g.translate(-300, 2); g.fillStyle = "#fff";
  g.beginPath(); g.ellipse(0, -6, 52, 44, 0, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.moveTo(-34, 22); g.lineTo(-48, 52); g.lineTo(-6, 34); g.fill();
  g.fillStyle = "#22c768"; for (const dx of [-20, 0, 20]) { g.beginPath(); g.arc(dx, -6, 7, 0, Math.PI * 2); g.fill(); }
  g.restore();
  texto(g, "ESCRÍBEME", 60, 6, 104, "#fff", 900, 0.35);
  g.restore();
}

export function dibuja(g, t) {
  fondo(g, 540, BY, 0.3 + 0.3 * suave(tramo(t, T.hago, T.hago + 0.4)));
  const ent = entra(tramo(t, T.ini - 0.04, T.ini + 0.35));
  const ap = k.pulso(t, T.hago + 0.04, 0.07) > 0.05 ? k.pulso(t, T.hago + 0.04, 0.07) : 0;
  const late = 0.03 * Math.sin((t - T.ini) * 6);
  const s = mez(0.6, 1, ent) * (1 + late);
  g.save(); g.translate(540, BY); g.scale(s, s); g.translate(-540, -BY);
  boton(g, 540, BY, ap, 0.4 + 0.6 * suave(tramo(t, T.hago, T.hago + 0.3)));
  g.restore();
  // el pulgar llega desde abajo, aprieta en «hago» y se va
  const p = k.claves([[T.ini, 2300], [T.hago - 0.25, BY + 60], [T.hago + 0.15, BY + 60], [T.hago + 0.7, 2300]]);
  if (t > T.ini && t < T.hago + 0.7) pulgar(g, 640, p(t), -0.25, ap, 1000);
  if (t > T.hago) k.fogonazo(g, 540, BY, (t - T.hago) * 1.4, 1000, "180,255,200");
  const w = t - T.hago - 0.02;
  if (w > 0 && w < 2.5) for (const c of CONFETI) {
    const x = 540 + c.vx * w * (1 - 0.3 * w), y = BY + c.vy * w + 1400 * w * w;
    if (y > 2000) continue;
    g.save(); g.translate(x, y); g.rotate(c.giro * w); g.fillStyle = c.c; g.globalAlpha = 1 - tramo(w, 1.6, 2.5); g.fillRect(-c.w / 2, -c.w / 4, c.w, c.w / 2); g.restore();
  }
  // la etiqueta «1er VIDEO de tu negocio» cae en «primer»; el sello «GRATIS» en «gratis»
  const cae = entra(tramo(t, T.primer - 0.1, T.primer + 0.3));
  if (cae > 0) etiquetaColgada(g, 540, 520 - 900 * (1 - cae), {
    ancho: 640, alto: 440, hilo: 90, giro: balanceo(t - T.primer - 0.15, 0.3), brillo: "255,210,63", brilloAl: 0.4,
    lineas: [{ texto: "1er VIDEO", y: 190, tam: 104 }, { texto: "de tu negocio", y: 290, tam: 56, peso: 800 }],
  });
  const se = entra(tramo(t, T.gratis - 0.04, T.gratis + 0.22));
  if (se > 0) {
    g.save(); g.translate(540, 1010); g.rotate(-0.1); const ss = 2 - se; g.scale(ss, ss); g.globalAlpha *= se;
    g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 30; k.redondo(g, -250, -75, 500, 150, 30); g.fillStyle = "#e8231d"; g.fill(); g.shadowColor = "rgba(0,0,0,0)";
    g.strokeStyle = "#fff"; g.lineWidth = 6; k.redondo(g, -236, -61, 472, 122, 22); g.stroke();
    texto(g, "GRATIS", 0, 6, 110, "#fff", 900, 0.2); g.restore();
  }
  if (t > T.gratis) k.fogonazo(g, 540, 1010, (t - T.gratis) * 1.6, 900, "255,210,120");
  if (CONTACTO) texto(g, CONTACTO, 540, 1400, 56, "#fff", 800);
  golpeLuz(g, t, T.ini, "90,240,150", 0.2);
  velo(g, 0.35);
  sombraSubtitulos(g, t);
}
