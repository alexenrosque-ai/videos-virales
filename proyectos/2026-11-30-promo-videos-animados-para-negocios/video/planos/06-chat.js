// Frases 8-9. Corte en «Me»: un celular con un chat. «cuentas»: llega el mensaje del negocio («¡Hola! Tengo una
// óptica»); «traigo el guion»: sale el guion, como un documento; «apruebas»: «¡Me encanta!» y un sello verde sobre el
// guion. Frase 9: «entrego»: sale el video (su portada con el botón de play); «listo»: los vistos se ponen azules;
// «portada»: la portada salta fuera del celular, a la izquierda; «texto para cada red»: tres textos salen a la derecha.
import * as k from "#kit";
import { v } from "#voz";
import { telefono, SW, SH } from "#piezas/celular.js";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { golpeLuz } from "#piezas/estudio.js";
import { portada, PW, PH, velo, texto, fondo } from "../mundo.js";

const { suave, tramo, mez, entra } = k;
const f8 = v.frase(8), f9 = v.frase(9);
const T = {
  ini: f8.inicio, cuentas: f8.t("cuentas"), traigo: f8.t("traigo"), apruebas: f8.t("apruebas"),
  entrego: f9.t("entrego"), listo: f9.t("listo"), portada: f9.t("portada"), texto: f9.t("texto"), cada: f9.t("cada"), red: f9.t("red"), fin: v.frase(10).inicio,
};
export const desde = (vv) => vv.frase(8).inicio - 0.04;
export const momentos = { mensajes: [T.cuentas, T.traigo, T.apruebas + 0.05, T.entrego], sello: T.apruebas + 0.15, listo: T.listo, portada: T.portada, textos: [T.texto, T.texto + 0.3, T.texto + 0.6] };

const llega = (t, t0) => entra(tramo(t, t0 - 0.04, t0 + 0.28));

function burbuja(g, x, y, w, h, sale, e) {
  g.save(); g.translate(x + (sale ? w : 0), y + h); g.scale(0.7 + 0.3 * e, 0.7 + 0.3 * e); g.translate(-(x + (sale ? w : 0)), -(y + h));
  g.globalAlpha *= e;
  k.redondo(g, x, y, w, h, 26); g.fillStyle = sale ? "#0b6b55" : "#26343c"; g.fill();
}

function pantalla(g, t) {
  const bg = g.createLinearGradient(0, 0, 0, SH); bg.addColorStop(0, "#0d1a1f"); bg.addColorStop(1, "#0a1316"); g.fillStyle = bg; g.fillRect(0, 0, SW, SH);
  g.save(); g.globalAlpha = 0.08; g.drawImage(k.manchas, 0, 0, SW, SH); g.restore();
  // la cabecera
  g.fillStyle = "#13272c"; g.fillRect(0, 0, SW, 150);
  g.fillStyle = "#2c5d86"; g.beginPath(); g.arc(70, 100, 34, 0, Math.PI * 2); g.fill();
  texto(g, "Ó", 70, 102, 36, "#fff", 900, 0);
  g.save(); g.textBaseline = "middle"; g.font = "800 34px Figtree"; g.fillStyle = "#fff"; g.fillText("Óptica Visión", 122, 88);
  g.font = "600 24px Figtree"; g.fillStyle = "#7fd3b5"; g.fillText("en línea", 122, 122); g.restore();
  // 1. el negocio cuenta
  let e = llega(t, T.cuentas);
  if (e > 0) { burbuja(g, 30, 185, 420, 84, false, e); g.save(); g.textBaseline = "middle"; g.font = "700 32px Figtree"; g.fillStyle = "#fff"; g.fillText("¡Hola! Tengo una óptica", 56, 228); g.restore(); g.restore(); }
  // 2. el guion
  e = llega(t, T.traigo);
  if (e > 0) {
    burbuja(g, 170, 295, 450, 320, true, e);
    k.redondo(g, 190, 315, 410, 280, 16); g.fillStyle = "#f6f2e8"; g.fill();
    g.save(); g.textBaseline = "middle"; g.font = "900 30px Figtree"; g.fillStyle = "#0b6b55"; g.fillText("GUION", 215, 352);
    g.font = "800 25px Figtree"; g.fillStyle = "#1a1a1a"; g.fillText("¿Por qué se empañan", 215, 398); g.fillText("las gafas?", 215, 430); g.restore();
    g.fillStyle = "#c9c2b2"; for (let i = 0; i < 5; i++) g.fillRect(215, 468 + i * 24, 300 - (i % 2) * 70, 10);
    // el sello de aprobado
    const se = entra(tramo(t, T.apruebas + 0.1, T.apruebas + 0.35));
    if (se > 0) {
      g.save(); g.translate(500, 520); g.rotate(-0.25); g.scale(2.2 - 1.2 * se, 2.2 - 1.2 * se); g.globalAlpha *= se;
      g.strokeStyle = "#1fbf6a"; g.lineWidth = 10; g.beginPath(); g.arc(0, 0, 66, 0, Math.PI * 1.98); g.stroke();
      g.lineCap = "round"; g.lineJoin = "round"; g.lineWidth = 16; g.beginPath(); g.moveTo(-30, 2); g.lineTo(-6, 26); g.lineTo(34, -24); g.stroke();
      g.restore();
    }
    g.restore();
  }
  // 3. el negocio aprueba
  e = llega(t, T.apruebas + 0.05);
  if (e > 0) { burbuja(g, 30, 640, 300, 84, false, e); g.save(); g.textBaseline = "middle"; g.font = "700 32px Figtree"; g.fillStyle = "#fff"; g.fillText("¡Me encanta!", 56, 683); g.restore(); g.restore(); }
  // 4. el video
  e = llega(t, T.entrego);
  if (e > 0) {
    burbuja(g, 330, 750, 290, 470, true, e);
    g.save(); k.redondo(g, 345, 765, 260, 440, 18); g.clip(); g.translate(345, 765); g.scale(260 / PW, 440 / PH * (PW / PW)); portada(g, 0, 0, "optica", t, { empana: 0.5 }); g.restore();
    g.fillStyle = "rgba(0,0,0,0.45)"; g.beginPath(); g.arc(475, 1000, 48, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#fff"; g.beginPath(); g.moveTo(460, 975); g.lineTo(497, 1000); g.lineTo(460, 1025); g.closePath(); g.fill();
    // los vistos
    const azul = suave(tramo(t, T.listo - 0.05, T.listo + 0.2));
    g.strokeStyle = k.mezColor("#9aa4a8", "#4fc3ff", azul); g.lineWidth = 5; g.lineCap = "round";
    for (const dx of [0, 14]) { g.beginPath(); g.moveTo(556 + dx, 1196); g.lineTo(564 + dx, 1205); g.lineTo(580 + dx, 1186); g.stroke(); }
    g.restore();
  }
}

// Las tarjetas de texto para cada red (genéricas: una franja de color y líneas de texto).
const REDES = [["#e1306c", "#f77737"], ["#111111", "#25f4ee"], ["#1877f2", "#4fa3ff"]];
function tarjetaTexto(g, x, y, i, e) {
  g.save(); g.translate(mez(1300, x, e), y); g.rotate(0.06 - 0.05 * i); g.globalAlpha *= e;
  g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 30; g.shadowOffsetY = 12;
  k.redondo(g, -150, -80, 300, 160, 22); g.fillStyle = "#f7f5f0"; g.fill(); g.shadowColor = "rgba(0,0,0,0)";
  const fg = g.createLinearGradient(-150, 0, 150, 0); fg.addColorStop(0, REDES[i][0]); fg.addColorStop(1, REDES[i][1]);
  g.save(); k.redondo(g, -150, -80, 300, 160, 22); g.clip(); g.fillStyle = fg; g.fillRect(-150, -80, 300, 40); g.restore();
  g.fillStyle = "#fff"; g.beginPath(); g.arc(-120, -60, 11, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#b9b4a8"; for (let j = 0; j < 3; j++) g.fillRect(-125, -18 + j * 30, 250 - j * 60, 12);
  g.restore();
}

export function dibuja(g, t) {
  fondo(g, "#0d3a36", "#03100f", "120,230,190", 540, 1000, 0.25);
  const abre = suave(tramo(t, T.portada - 0.3, T.portada + 0.2));
  const esc = mez(0.9, 0.78, abre);
  const sube = entra(tramo(t, T.ini - 0.04, T.ini + 0.4));
  telefono(g, 540, mez(1300, 1000, sube), esc, mez(0.08, 0, sube), (gg) => pantalla(gg, t), 0.6);
  // la portada sale a la izquierda
  const po = entra(tramo(t, T.portada - 0.04, T.portada + 0.4));
  if (po > 0) {
    g.save(); g.translate(mez(560, 225, po), mez(1100, 960, po)); g.rotate(-0.1 * po); const s = mez(0.3, 0.92, po); g.scale(s, s);
    g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 50; g.shadowOffsetY = 20; k.redondo(g, -PW / 2, -PH / 2, PW, PH, 28); g.fillStyle = "#000"; g.fill(); g.shadowColor = "rgba(0,0,0,0)";
    portada(g, -PW / 2, -PH / 2, "optica", t, { empana: 0.5 });
    g.restore();
    k.etiqueta(g, 105, 1360, "Portada", "255,210,63", po, 40);
  }
  // los textos para cada red, a la derecha
  [T.texto, T.cada, T.red].forEach((t0, i) => { const e = entra(tramo(t, t0 - 0.04, t0 + 0.3)); if (e > 0) tarjetaTexto(g, 880, 700 + i * 200, i, e); });
  golpeLuz(g, t, T.ini, "120,230,190", 0.18);
  velo(g, 0.4);
  sombraSubtitulos(g, t);
}
