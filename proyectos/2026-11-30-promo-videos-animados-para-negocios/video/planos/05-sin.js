// Frase 7: «No tienes que salir en cámara, ni grabar, ni editar.»
// Corte en «No»: tres tarjetas grandes llegan una debajo de otra: salir en cámara (una persona frente a un aro de
// luz), grabar (una videocámara con su luz roja) y editar (una línea de tiempo con tijeras). En «cámara», «grabar» y
// «editar», una X roja tacha cada una y la tarjeta se apaga.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { golpeLuz } from "#piezas/estudio.js";
import { fondo, velo, texto, equis } from "../mundo.js";

const { suave, tramo, mez, entra } = k;
const f = v.frase(7);
const T = { ini: f.inicio, camara: f.t("camara"), grabar: f.t("grabar"), editar: f.t("editar"), fin: v.frase(8).inicio };
export const desde = (vv) => vv.frase(7).inicio - 0.04;
const TARJ = [
  { llega: T.ini - 0.2, tacha: T.camara, y: 680, s: "Salir en cámara", ic: persona, col: "#ff8a3d" },
  { llega: T.camara + 0.2, tacha: T.grabar, y: 980, s: "Grabar", ic: videocamara, col: "#4aa3ff" },
  { llega: T.grabar + 0.25, tacha: T.editar, y: 1280, s: "Editar", ic: edicion, col: "#b36bff" },
];
export const momentos = { llegan: TARJ.map((c) => c.llega), tachas: TARJ.map((c) => c.tacha) };

function persona(g) {
  g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, 0, 0, 300, "255,230,180", 0.5); g.restore();
  g.strokeStyle = "#fff3d6"; g.lineWidth = 16; g.beginPath(); g.arc(0, 0, 90, 0, Math.PI * 1.98); g.stroke();
  g.fillStyle = "#3a2a4a"; g.beginPath(); g.arc(0, -12, 30, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.moveTo(-52, 70); g.quadraticCurveTo(0, 10, 52, 70); g.fill();
}
function videocamara(g) {
  const bg = g.createLinearGradient(0, -50, 0, 50); bg.addColorStop(0, "#5a6270"); bg.addColorStop(1, "#22262e");
  g.fillStyle = bg; k.redondo(g, -80, -48, 120, 96, 16); g.fill();
  g.beginPath(); g.moveTo(40, -20); g.lineTo(90, -46); g.lineTo(90, 46); g.lineTo(40, 20); g.closePath(); g.fill();
  g.fillStyle = "#9fd0ff"; g.beginPath(); g.arc(-20, 0, 24, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#ff3030"; g.beginPath(); g.arc(-62, -30, 9, 0, Math.PI * 2); g.fill();
}
function edicion(g) {
  const cols = ["#ff5f8a", "#ffd23f", "#4ad9a0"];
  for (let i = 0; i < 3; i++) { g.fillStyle = cols[i]; k.redondo(g, -90 + i * 16, -50 + i * 36, 120 - i * 20, 26, 8); g.fill(); }
  g.fillStyle = "#fff"; g.fillRect(10, -66, 5, 132);
  g.strokeStyle = "#e8ecf2"; g.lineWidth = 7;
  g.beginPath(); g.arc(70, 40, 14, 0, Math.PI * 1.98); g.stroke(); g.beginPath(); g.arc(70, 78, 14, 0, Math.PI * 1.98); g.stroke();
  g.beginPath(); g.moveTo(80, 48); g.lineTo(120, 20); g.moveTo(80, 70); g.lineTo(120, 98); g.stroke();
}

export function dibuja(g, t) {
  fondo(g, "#1b1036", "#090514", "255,120,160", 540, 980, 0.22);
  for (const c of TARJ) {
    const e = entra(tramo(t, c.llega - 0.04, c.llega + 0.35));
    if (e <= 0) continue;
    const tacha = tramo(t, c.tacha - 0.04, c.tacha + 0.22), apaga = suave(tramo(t, c.tacha + 0.1, c.tacha + 0.4));
    g.save(); g.translate(mez(1500, 540, e), c.y);
    g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 40; g.shadowOffsetY = 16;
    k.redondo(g, -430, -125, 860, 250, 50);
    const cg = g.createLinearGradient(0, -125, 0, 125); cg.addColorStop(0, "#2c2448"); cg.addColorStop(1, "#1a1430"); g.fillStyle = cg; g.fill();
    g.shadowColor = "rgba(0,0,0,0)";
    g.strokeStyle = c.col; g.lineWidth = 5; k.redondo(g, -428, -123, 856, 246, 48); g.stroke();
    g.save(); g.filter = apaga > 0 ? `grayscale(${apaga}) brightness(${1 - 0.4 * apaga})` : "none";
    g.save(); g.translate(-280, 0); c.ic(g); g.restore();
    g.restore();
    g.save(); g.textAlign = "left"; g.textBaseline = "middle"; g.font = "900 56px Figtree";
    g.fillStyle = k.mezColor("#ffffff", "#8a8498", apaga); g.fillText(c.s, -170, 4); g.restore();
    equis(g, 345, 0, 130, tacha);
    g.restore();
  }
  golpeLuz(g, t, T.ini, "255,120,160", 0.2);
  velo(g, 0.35);
  sombraSubtitulos(g, t);
}
