// «Y eso que me lo había echado desde temprano. Se llama Delilah, y lo que más me preguntan es por su olor... y por lo
//  que dura.»
// - frase 5: por la mañana, en su cuarto: la ventana con el sol que sale, el reloj en las 7; ella; «echado»: el frasco
//   rocía hacia su cuello (la nube rosa).
// - «Delilah»: el cuarto se funde en terciopelo rosa y el frasco crece al centro, con su brillo.
// - «olor»: el aroma gira alrededor del frasco; «dura»: el reloj, al lado, corre las horas y el aroma sigue ahí.
import * as k from "#kit";
import { v } from "#voz";
import { ella, frasco, aroma, reloj, velo, marca, ROSA } from "../mundo.js";
import { golpeLuz } from "#piezas/estudio.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f5 = v.frase(5), f6 = v.frase(6);
const T5 = f5.inicio, Techado = f5.t("echado"), Ttemprano = f5.t("temprano");
const T6 = f6.inicio, Tdel = f6.t("delilah"), Tolor = f6.t("olor"), Tdura = f6.t("dura"), Tfin = v.frase(7).inicio;
export const desde = (vv) => vv.frase(5).inicio;
export const momentos = { manana: T5, echado: Techado, delilah: Tdel, olor: Tolor, dura: Tdura };

function cuarto(g, t) {
  const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#f3d9c8"); bg.addColorStop(1, "#c9927e");
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  // la ventana con el amanecer
  const wx = 90, wy = 700, ww = 420, wh = 560;
  const sky = g.createLinearGradient(0, wy, 0, wy + wh); sky.addColorStop(0, "#9ec3e6"); sky.addColorStop(0.6, "#ffd7a8"); sky.addColorStop(1, "#ff9f7a");
  g.fillStyle = "#fbf4ec"; k.redondo(g, wx - 22, wy - 22, ww + 44, wh + 44, 16); g.fill();
  g.fillStyle = sky; g.fillRect(wx, wy, ww, wh);
  const sol = su(tr(t, T5 - 0.2, Ttemprano + 0.4));
  k.brillo(g, wx + ww * 0.55, wy + wh * mez(1.0, 0.72, sol), 200, "amarilla", 0.8);
  g.fillStyle = "#fff1c2"; g.beginPath(); g.arc(wx + ww * 0.55, wy + wh * mez(1.0, 0.72, sol), 60, 0, Math.PI * 1.98); g.fill();
  g.fillStyle = "#fbf4ec"; g.fillRect(wx + ww / 2 - 9, wy, 18, wh); g.fillRect(wx, wy + wh / 2 - 9, ww, 18);
  // la luz de la mañana que entra
  g.save(); g.globalCompositeOperation = "screen";
  const rl = g.createLinearGradient(wx, wy, 900, 1700); rl.addColorStop(0, "rgba(255,226,170,0.5)"); rl.addColorStop(1, "rgba(255,226,170,0)");
  g.fillStyle = rl; g.beginPath(); g.moveTo(wx + ww, wy); g.lineTo(1080, 1100); g.lineTo(1080, 1920); g.lineTo(wx + ww, wy + wh); g.closePath(); g.fill();
  g.restore();
  // el tocador
  g.fillStyle = "#e9d2c0"; g.fillRect(0, 1560, 1080, 30); g.fillStyle = "#b98a76"; g.fillRect(0, 1590, 1080, 400);
}
function terciopelo(g, t) {
  const bg = g.createRadialGradient(540, 1100, 80, 540, 1100, 1200); bg.addColorStop(0, "#c0466f"); bg.addColorStop(0.55, "#6e1736"); bg.addColorStop(1, "#2a0714");
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalCompositeOperation = "lighter";
  for (let i = 0; i < 26; i++) { const y = (((i * 191) - t * 40) % 1920 + 1920) % 1920; g.fillStyle = `rgba(255,190,210,${0.08 + 0.1 * Math.max(0, Math.sin(t * 2 + i))})`; g.beginPath(); g.arc((i * 131) % 1080, y, 4 + (i % 4) * 3, 0, Math.PI * 1.98); g.fill(); }
  g.restore();
}

export function dibuja(g, t) {
  const funde = su(tr(t, Tdel - 0.35, Tdel + 0.15));
  if (funde < 1) {
    cuarto(g, t);
    reloj(g, 820, 720, 90, 7 + 0.15 * tr(t, T5, Tdel), 1);
    const risa = 0.4 * su(tr(t, Techado + 0.3, Ttemprano));
    ella(g, t, 700, 1080, 0.74, { risa, pelo: 0.4, luz: "255,220,170", luzAl: 0.45 });
    // el frasco, en su mano, rocía hacia su cuello
    const sube = entra(tr(t, T5, T5 + 0.5)), spray = pulso(t, Techado + 0.1, 0.5);
    frasco(g, mez(240, 300, sube), mez(1700, 1330, sube), 0.62, { ang: 0.15, spray, dir: 1, t });
    if (funde > 0) { g.fillStyle = `rgba(42,7,20,${funde})`; g.fillRect(0, 0, 1080, 1920); }
  }
  if (funde > 0) {
    g.save(); g.globalAlpha = funde; terciopelo(g, t); g.restore();
    const crece = entra(tr(t, Tdel - 0.2, Tdel + 0.4));
    const gira = su(tr(t, Tolor - 0.3, Tolor + 0.3));
    // el aroma alrededor del frasco, a los dos lados
    aroma(g, t, 540, 1250, 2.2 * gira, 560, -1);
    aroma(g, t + 1.3, 540, 1180, 2.2 * gira, 560, 1);
    frasco(g, 540, mez(1260, 1150, crece), mez(0.6, 1.7, crece), { brillo: pulso(t, Tdel + 0.15, 0.4), t });
    // el reloj que corre
    const rel = su(tr(t, Tdura - 0.35, Tdura + 0.1));
    reloj(g, 200, 650, 110, 7 + 16 * su(tr(t, Tdura - 0.2, Tfin + 0.2)), rel);
    if (rel > 0.01) k.pastilla(g, 850, 650, "y dura", "", "255,210,225", rel, 60);
  }
  golpeLuz(g, t, T5, "255,226,170", 0.35);
  velo(g, 0.5);
  marca(g);
}
