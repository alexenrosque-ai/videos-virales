// «Llevamos meses trabajando en esto para ustedes. Una mantequilla corporal con brillos, para que tu piel brille de verdad.»
// La mesa de trabajo de Innata, de noche, con la lámpara: bocetos, el calendario y brillos que caen en cámara lenta.
// - «meses»: las hojas del calendario pasan: «meses trabajando».
// - «mantequilla»: la cámara baja al tarro, tapado con una tela de seda; la tela sube un poco: se ve a medias (spoiler).
// - «brillos»: un círculo de cerca enseña la crema girando con sus brillos. «brille»: estallan los brillos.
import * as k from "#kit";
import { v } from "#voz";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, mesaTrabajo, boceto, brillosCaen, mantequilla } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f1 = v.frase(1), f2 = v.frase(2);
const Tmeses = f1.t("meses"), Tustedes = f1.t("ustedes"), T2 = f2.inicio, Tmant = f2.t("mantequilla"), Tbrillos = f2.t("brillos"), Tbrille = f2.t("brille"), Tfin = v.frase(3).inicio;
export const desde = 0;
export const momentos = { meses: Tmeses, ustedes: Tustedes, baja: T2, mantequilla: Tmant, brillos: Tbrillos, brille: Tbrille };
const MESES = ["AGO", "SEP", "OCT", "NOV", "DIC"];

function calendario(g, x, y, t) {
  g.save(); g.translate(x, y);
  g.fillStyle = "#3b2a22"; k.redondo(g, -120, -150, 240, 300, 16); g.fill();
  const pasa = tr(t, Tmeses - 0.1, Tustedes), i = Math.min(MESES.length - 1, Math.floor(pasa * MESES.length)), u = (pasa * MESES.length) % 1;
  g.fillStyle = "#f4ead8"; k.redondo(g, -105, -120, 210, 255, 10); g.fill();
  g.fillStyle = "#c2477a"; g.fillRect(-105, -120, 210, 60);
  g.fillStyle = "#fff"; g.font = "bold 44px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(MESES[i], 0, -88);
  g.fillStyle = "rgba(60,50,45,0.6)"; for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) { g.beginPath(); g.arc(-80 + c * 40, -25 + r * 40, 7, 0, 7); g.fill(); }
  if (pasa > 0 && pasa < 1 && u < 0.6) { // la hoja que se va
    g.save(); g.scale(1, Math.cos(u / 0.6 * Math.PI / 2)); g.translate(0, -(1 - Math.cos(u / 0.6 * Math.PI / 2)) * 120);
    g.fillStyle = "#efe2cc"; k.redondo(g, -105, -120, 210, 255, 10); g.fill(); g.restore();
  }
  g.restore();
}

export function dibuja(g, t) {
  const baja = su(tr(t, T2 - 0.3, Tmant + 0.2));
  const Z = mez(mez(1.25, 1.0, su(tr(t, 0, Tustedes))), 1.25, baja), cx = 540, cy = mez(900, 1180, baja);
  vista(g, Z, cx, cy);
  mesaTrabajo(g, t, 1, 540, mez(850, 1200, baja));
  boceto(g, 330, 760, 0.95, -0.14, 0);
  boceto(g, 770, 840, 0.85, 0.16, 1);
  calendario(g, 820, 400, t);
  // frascos y lápices sobre la mesa
  for (const [fx, fy, c] of [[180, 1240, "#e9b8c4"], [250, 1300, "#d6a86a"], [890, 1270, "#f2d0d8"]]) {
    g.fillStyle = "rgba(0,0,0,0.35)"; g.beginPath(); g.ellipse(fx, fy + 60, 50, 12, 0, 0, 7); g.fill();
    g.fillStyle = c; k.redondo(g, fx - 40, fy - 50, 80, 110, 14); g.fill(); g.fillStyle = "rgba(255,255,255,0.3)"; g.fillRect(fx - 28, fy - 40, 12, 80);
  }
  g.strokeStyle = "#d9b44a"; g.lineWidth = 14; g.lineCap = "round"; g.beginPath(); g.moveTo(560, 1080); g.lineTo(700, 1010); g.stroke();
  const tela = mez(1, 0.55, su(tr(t, Tmant - 0.1, Tmant + 0.5)));
  mantequilla(g, 540, 1330, 0.95, { t, tela });
  sinVista(g);
  brillosCaen(g, t, 0.8);
  // de cerca: la crema que gira con sus brillos
  const zo = entra(tr(t, Tbrillos - 0.2, Tbrillos + 0.3)) * (1 - su(tr(t, Tfin - 0.3, Tfin - 0.05)));
  if (zo > 0.01) {
    const R = 230 * zo, cxz = 540, cyz = 780;
    g.save(); g.beginPath(); g.arc(cxz, cyz, R, 0, 7); g.clip();
    // la crema vista desde arriba: remolinos que giran y brillos
    const cr = g.createRadialGradient(cxz - 60, cyz - 60, 20, cxz, cyz, R); cr.addColorStop(0, "#fbf1e6"); cr.addColorStop(1, "#e7c9b6");
    g.fillStyle = cr; g.fillRect(cxz - R, cyz - R, 2 * R, 2 * R);
    g.translate(cxz, cyz); g.rotate(t * 0.8);
    g.strokeStyle = "rgba(205,160,150,0.7)"; g.lineWidth = 9; g.lineCap = "round";
    g.beginPath(); for (let a = 0; a < 18; a += 0.1) { const r = 8 + a * 12 * zo; const px = Math.cos(a) * r, py = Math.sin(a) * r; a === 0 ? g.moveTo(px, py) : g.lineTo(px, py); } g.stroke();
    g.globalCompositeOperation = "lighter";
    for (let i = 0; i < 70; i++) { const a = i * 2.39, d = Math.sqrt(i / 70) * R * 0.95; g.fillStyle = `rgba(255,${190 + (i % 3) * 25},${150 + (i % 2) * 60},${0.45 + 0.5 * Math.max(0, Math.sin(t * 6 + i))})`; g.beginPath(); g.arc(Math.cos(a) * d, Math.sin(a) * d, 3 + (i % 4), 0, 7); g.fill(); }
    g.restore();
    g.save(); g.strokeStyle = "#e9c27a"; g.lineWidth = 8; g.beginPath(); g.arc(cxz, cyz, R, 0, 7); g.stroke(); g.restore();
  }
  for (const [dx, dy, dt] of [[-260, 600, 0], [250, 700, 0.1], [-180, 1100, 0.2], [230, 1180, 0.28]]) destello(g, 540 + dx, dy, pulso(t, Tbrille + 0.1 + dt, 0.22), 200);
  const a = su(tr(t, Tmeses, Tmeses + 0.2)) * (1 - su(tr(t, T2 - 0.25, T2 - 0.05)));
  if (a > 0.01) k.pastilla(g, 540, 1700, "meses trabajando", "", "255,226,180", a, 64);
  const b = su(tr(t, Tmant, Tmant + 0.2)) * (1 - su(tr(t, Tbrillos - 0.25, Tbrillos - 0.05)));
  if (b > 0.01) k.pastilla(g, 540, 1700, "mantequilla corporal", "", "255,214,240", b, 60);
  const c = su(tr(t, Tbrillos, Tbrillos + 0.2)) * (1 - su(tr(t, Tbrille - 0.25, Tbrille - 0.05)));
  if (c > 0.01) k.pastilla(g, 540, 1700, "con brillos", "", "255,226,180", c, 66);
  const d = su(tr(t, Tbrille, Tbrille + 0.2)) * (1 - su(tr(t, Tfin - 0.25, Tfin - 0.03)));
  if (d > 0.01) k.pastilla(g, 540, 1700, "tu piel brilla de verdad", "", "255,226,180", d, 60);
  velo(g, 0.45);
  marca(g);
}
