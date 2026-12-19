// «Así que la próxima vez que te pregunten en el ascensor, ya sabes qué contestar. Escríbeme al WhatsApp y te envío el
//  catálogo actualizado.»
// - frase 8: de vuelta al ascensor, cerca de ella; «pregunten»: otro globo «¿Qué perfume es ese?» desde la izquierda;
//   «ascensor»: el piso llega al 5 (ding); «ya sabes»: su globo «Es Delilah»; «contestar»: guiña.
// - frase 9: «Escríbeme al WhatsApp»: la escena se oscurece y sube el botón verde del WhatsApp; «catálogo»: el mensaje
//   «Te envío el catálogo actualizado» con los frasquitos.
import * as k from "#kit";
import { v } from "#voz";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { ascensor, indicador, ella, aroma, globo, frasco, velo, marca, ROSA } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f8 = v.frase(8), f9 = v.frase(9);
const T8 = f8.inicio, Tpreg = f8.t("pregunten"), Tasc = f8.t("ascensor"), Tya = f8.t("ya"), Tcont = f8.t("contestar");
const T9 = f9.inicio, Twa = f9.t("whatsapp"), Tcat = f9.t("catalogo"), Tfin = v.duracion;
export const desde = (vv) => vv.frase(8).inicio;
export const momentos = { pregunten: Tpreg, ascensor: Tasc, ya: Tya, guino: Tcont, escribeme: T9, whatsapp: Twa, catalogo: Tcat };

const ELLA = { x: 820, y: 1000, esc: 0.78 };
const VERDE = "37,211,102";

function logoWA(g, x, y, r) {
  g.save(); g.translate(x, y);
  g.strokeStyle = "#fff"; g.lineWidth = r * 0.14; g.lineJoin = "round";
  g.beginPath(); g.arc(0, 0, r, Math.PI * 0.72, Math.PI * 2.62); g.lineTo(-r * 0.95, r * 0.95); g.closePath(); g.stroke();
  // el auricular
  g.fillStyle = "#fff"; g.rotate(-0.6);
  k.redondo(g, -r * 0.16, -r * 0.5, r * 0.32, r * 1.0, r * 0.14); g.fill();
  k.redondo(g, -r * 0.32, -r * 0.56, r * 0.4, r * 0.26, r * 0.1); g.fill();
  k.redondo(g, -r * 0.32, r * 0.3, r * 0.4, r * 0.26, r * 0.1); g.fill();
  g.restore();
}

function botonWA(g, x, y, e, brillo) {
  if (e <= 0.01) return;
  g.save(); g.translate(x, y); g.scale(e, e);
  k.brillo(g, 0, 0, 520, VERDE, 0.35 + 0.35 * brillo);
  g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 40; g.shadowOffsetY = 14;
  g.fillStyle = `rgb(${VERDE})`; k.redondo(g, -330, -80, 660, 160, 80); g.fill();
  g.shadowColor = "rgba(0,0,0,0)";
  logoWA(g, -235, 0, 46);
  g.fillStyle = "#fff"; g.font = "800 64px Figtree"; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText("WhatsApp", -160, 4);
  g.restore();
}

function mensaje(g, x, y, e, t) {
  if (e <= 0.01) return;
  g.save(); g.translate(x, y + (1 - e) * 60); g.globalAlpha *= e;
  const W = 760, H = 430;
  g.shadowColor = "rgba(0,0,0,0.45)"; g.shadowBlur = 36; g.shadowOffsetY = 12;
  g.fillStyle = "#dcf8c6"; k.redondo(g, -W / 2, 0, W, H, 34); g.fill();
  g.beginPath(); g.moveTo(W / 2 - 60, H - 2); g.lineTo(W / 2 + 26, H + 40); g.lineTo(W / 2 - 4, H - 40); g.closePath(); g.fill();
  g.shadowColor = "rgba(0,0,0,0)";
  g.fillStyle = "#14130c"; g.font = "700 60px Figtree"; g.textAlign = "left"; g.textBaseline = "alphabetic";
  g.fillText("Te envío el catálogo", -W / 2 + 40, 84); g.fillText("actualizado", -W / 2 + 40, 156);
  // los frasquitos del catálogo
  const cols = ["#f0a3bd", "#e9c98a", "#b9a3e8", "#9fd8c6"];
  for (let i = 0; i < 4; i++) {
    const cx = -W / 2 + 110 + i * 180, ap = entra(tr(t, Tcat + 0.05 + i * 0.12, Tcat + 0.35 + i * 0.12));
    if (ap <= 0) continue;
    g.save(); g.translate(cx, 330); g.scale(ap, ap);
    g.fillStyle = "rgba(255,255,255,0.85)"; k.redondo(g, -70, -120, 140, 170, 22); g.fill();
    g.fillStyle = cols[i]; k.redondo(g, -38, -60, 76, 90, 14); g.fill();
    g.fillStyle = "#d6b46a"; g.fillRect(-14, -86, 28, 26);
    g.fillStyle = "rgba(255,255,255,0.6)"; g.fillRect(-28, -50, 10, 64);
    g.restore();
  }
  g.fillStyle = "#6b8a5e"; g.font = "600 28px Figtree"; g.textAlign = "right"; g.fillText("✓✓", W / 2 - 30, H - 22);
  g.restore();
}

export function dibuja(g, t) {
  // la cámara: cerca de ella, se acerca un poco más hasta el guiño
  const acerca = su(tr(t, T8, Tcont + 0.4));
  vista(g, mez(1.08, 1.2, acerca), mez(640, 700, acerca), mez(1080, 1060, acerca));
  ascensor(g, t, null);
  aroma(g, t, ELLA.x - 120, ELLA.y + 220, 0.8, 900);
  const guino = pulso(t, Tcont + 0.05, 0.55);
  const risa = Math.max(0.3 * su(tr(t, Tya - 0.2, Tya + 0.3)), guino);
  ella(g, t, ELLA.x, ELLA.y, ELLA.esc, { risa, luzAl: 0.25, bajaGafas: su(tr(t, Tcont - 0.45, Tcont - 0.05)) });
  sinVista(g);
  // el indicador: llega al 5
  const ding = pulso(t, Tasc, 0.45);
  indicador(g, 330, 760, t < Tasc ? 4 : 5, 1 - su(tr(t, Tasc, Tasc + 0.4)), ding);
  // los globos: la pregunta, desde la izquierda; su respuesta
  const fuera = 1 - su(tr(t, T9 - 0.2, T9 + 0.1));
  globo(g, 430, 1120, "¿Qué perfume es ese?", entra(tr(t, Tpreg - 0.1, Tpreg + 0.2)) * fuera, [1, 1], 64);
  globo(g, 560, 1390, "Es Delilah", entra(tr(t, Tya, Tya + 0.3)) * fuera, [1, -1], 84);
  golpeLuz(g, t, Tasc, "255,236,200", 0.25);
  // el cierre: se oscurece y sube el WhatsApp
  const osc = su(tr(t, T9 - 0.1, T9 + 0.3));
  if (osc > 0) { g.fillStyle = `rgba(20,6,12,${0.72 * osc})`; g.fillRect(0, 0, 1080, 1920); }
  botonWA(g, 540, mez(1350, 860, entra(tr(t, T9, T9 + 0.4))), entra(tr(t, T9, T9 + 0.35)), pulso(t, Twa, 0.5));
  mensaje(g, 540, 1020, entra(tr(t, Tcat - 0.35, Tcat)), t);
  velo(g, 0.5);
  marca(g);
}
