// «Vuelven las luces, y la pantalla gigante la enfoca a ella.»
// El estadio desde atrás, como al principio, pero ahora con las luces encendidas. Una sola cámara:
// - «vuelven las luces»: el escenario y los haces se encienden de golpe.
// - «pantalla gigante»: sobre el escenario baja una pantalla enorme; «enfoca»: en ella, su cara de cerca con los labios
//   brillando, y un marco de cámara («REC»); la cámara sube hacia la pantalla.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { destello } from "#piezas/gloss-luz.js";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { velo, marca, escenario, haces, multitud } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, pulso } = k;
const f8 = v.frase(8);
const T0 = f8.inicio, Tluces = f8.t("luces"), Tpantalla = f8.t("pantalla"), Tenfoca = f8.t("enfoca"), Tella = f8.t("ella"), Tfin = v.frase(9).inicio;
export const desde = (vv) => vv.frase(8).inicio;
export const momentos = { luces: Tluces, pantalla: Tpantalla, enfoca: Tenfoca };
const PX = 540, PY = 560, PW = 640, PH = 400;

export function dibuja(g, t) {
  const on = su(tr(t, Tluces - 0.15, Tluces + 0.15)), baja = entra(tr(t, Tpantalla - 0.2, Tpantalla + 0.4)), enf = su(tr(t, Tenfoca - 0.1, Tenfoca + 0.3));
  const sube = su(tr(t, Tenfoca - 0.2, Tfin)), Z = mez(1, 1.35, sube), cy = mez(1000, 600, sube);
  vista(g, Z, 540, cy);
  escenario(g, t, mez(0.5, 1.2, on));
  // la pantalla gigante
  const py = mez(-300, PY, baja);
  if (baja > 0) {
    g.fillStyle = "#111016"; g.fillRect(PX - PW / 2 - 16, py - PH / 2 - 16, PW + 32, PH + 32);
    g.save(); g.beginPath(); g.rect(PX - PW / 2, py - PH / 2, PW, PH); g.clip();
    g.fillStyle = "#1a0f22"; g.fillRect(PX - PW / 2, py - PH / 2, PW, PH);
    g.globalAlpha = enf; g.translate(PX, py + 60); g.scale(0.62, 0.62); g.translate(-540, -1180); chicaFrente(g, t, { gloss: 1 });
    g.restore();
    if (enf > 0.01) {
      g.save(); g.strokeStyle = `rgba(255,255,255,${0.85 * enf})`; g.lineWidth = 5; const m = 30, L = 50, x0 = PX - PW / 2 + m, x1 = PX + PW / 2 - m, y0 = py - PH / 2 + m, y1 = py + PH / 2 - m;
      g.beginPath(); for (const [x, y, sx, sy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]]) { g.moveTo(x + sx * L, y); g.lineTo(x, y); g.lineTo(x, y + sy * L); } g.stroke();
      if (Math.sin(t * 8) > -0.3) { g.fillStyle = `rgba(255,60,80,${enf})`; g.beginPath(); g.arc(x0 + 26, y0 + 30, 10, 0, Math.PI * 1.98); g.fill(); }
      g.font = "bold 26px sans-serif"; g.fillStyle = `rgba(255,255,255,${enf})`; g.fillText("REC", x0 + 44, y0 + 40); g.restore();
      g.save(); g.globalCompositeOperation = "lighter"; const gg = g.createRadialGradient(PX, py, 50, PX, py, 520); gg.addColorStop(0, `rgba(255,190,230,${0.1 * enf})`); gg.addColorStop(1, "rgba(255,190,230,0)"); g.fillStyle = gg; g.fillRect(PX - 600, py - 600, 1200, 1200); g.restore();
    }
  }
  multitud(g, t, { luz: mez(0.5, 1, on) });
  sinVista(g);
  haces(g, t, 0.9 * on * (1 - 0.7 * enf));
  destello(g, (PX - 20 - 540) * Z + 540, (py + 70 - cy) * Z + 960, pulso(t, Tella + 0.15, 0.2), 300);
  velo(g, 0.45);
  golpeLuz(g, t, Tluces - 0.05, "230,170,255", 0.2);
  marca(g);
}
