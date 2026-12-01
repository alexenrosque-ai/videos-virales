// Frase 3: «La gente no se queda por un descuento. Se queda por curiosidad.»
// Corte en «La»: una etiqueta amarilla enorme «-20%» cae colgada y se balancea. «descuento»: se apaga a gris y el hilo
// se suelta: cae y sale por abajo. «Se queda»: desde abajo sube un signo de interrogación dorado, enorme y brillante;
// «curiosidad»: un fogonazo y destellos a su alrededor, y reposa antes del corte.
import * as k from "#kit";
import { v } from "#voz";
import { etiquetaColgada, balanceo } from "#piezas/etiqueta-colgada.js";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { golpeLuz } from "#piezas/estudio.js";
import { fondo, velo } from "../mundo.js";

const { suave, tramo, mez, entra, sale } = k;
const f = v.frase(3);
const T = { ini: f.inicio, desc: f.t("descuento"), se: f.t("se", 2), cur: f.t("curiosidad"), fin: v.frase(4).inicio };
export const desde = (vv) => vv.frase(3).inicio - 0.04;
export const momentos = { cae: T.ini + 0.05, suelta: T.desc + 0.45, sube: T.se, curiosidad: T.cur };

const CHISPAS = (() => { const a = k.azar(303), l = []; for (let i = 0; i < 18; i++) l.push({ ang: a() * Math.PI * 2, r: 330 + a() * 220, tam: 10 + a() * 16, fase: a() }); return l; })();

function interrogacion(g, x, y, s, brillo) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.textAlign = "center"; g.textBaseline = "middle"; g.font = "900 760px Figtree";
  // el canto (volumen)
  for (let i = 14; i > 0; i -= 2) { g.fillStyle = `rgb(${120 + i * 3},${70 + i * 2},10)`; g.fillText("?", i, i * 1.2); }
  const dg = g.createLinearGradient(-200, -380, 200, 380);
  dg.addColorStop(0, "#fff6c2"); dg.addColorStop(0.35, "#ffd23f"); dg.addColorStop(0.7, "#e59a0b"); dg.addColorStop(1, "#b86a00");
  g.shadowColor = `rgba(255,200,60,${0.5 + 0.5 * brillo})`; g.shadowBlur = 60 + 60 * brillo;
  g.fillStyle = dg; g.fillText("?", 0, 0);
  g.shadowBlur = 0;
  g.globalCompositeOperation = "lighter"; g.globalAlpha = 0.25 * brillo; g.fillStyle = "#fff"; g.fillText("?", 0, 0);
  g.restore();
}

export function dibuja(g, t) {
  const cur = suave(tramo(t, T.se - 0.2, T.cur));
  fondo(g, k.mezColor("#5a0e2e", "#2b1a05", cur), k.mezColor("#1a0610", "#120a02", cur), "255,190,80", 540, 1100, 0.15 + 0.3 * cur);
  // la etiqueta: cae, se balancea, se apaga y se suelta
  const cae = entra(tramo(t, T.ini, T.ini + 0.4));
  const gris = suave(tramo(t, T.desc - 0.1, T.desc + 0.35));
  const suelta = tramo(t, T.desc + 0.45, T.desc + 1.05);
  if (suelta < 1) {
    const y = 560 - 600 * (1 - cae) + 1700 * sale(suelta);
    g.save(); g.filter = gris > 0 ? `grayscale(${gris}) brightness(${1 - 0.35 * gris})` : "none";
    etiquetaColgada(g, 540, y, {
      ancho: 760, alto: 560, hilo: 120, giro: balanceo(t - T.ini - 0.3, 0.3) + 0.5 * sale(suelta),
      lineas: [{ texto: "-20%", y: 290, tam: 250 }, { texto: "DESCUENTO", y: 430, tam: 86 }],
    });
    g.restore();
  }
  // el signo de interrogación dorado que sube
  const sube = entra(tramo(t, T.se - 0.05, T.se + 0.5));
  if (sube > 0) {
    const br = Math.min(1, k.pulso(t, T.cur + 0.1, 0.25) + 0.35 * cur);
    k.brillo(g, 540, 1020, 1300, "255,190,60", 0.5 * sube);
    interrogacion(g, 540, mez(2300, 1020, sube), 0.9 + 0.08 * cur + 0.02 * Math.sin(t * 3), br);
    // los destellos alrededor
    const ch = tramo(t, T.cur - 0.05, T.cur + 0.5);
    if (ch > 0) for (const c of CHISPAS) {
      const r = c.r * (0.6 + 0.4 * entra(ch)), x = 540 + Math.cos(c.ang) * r, y = 1020 + Math.sin(c.ang) * r * 1.15;
      if (y < 500) continue;
      g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = entra(ch) * (0.6 + 0.4 * Math.sin(t * 6 + c.fase * 6));
      g.fillStyle = "#fff3b0"; g.translate(x, y); g.rotate(Math.PI / 4);
      g.fillRect(-c.tam / 6, -c.tam, c.tam / 3, c.tam * 2); g.fillRect(-c.tam, -c.tam / 6, c.tam * 2, c.tam / 3); g.restore();
    }
  }
  if (t > T.cur) k.fogonazo(g, 540, 1020, (t - T.cur) * 1.6, 1200, "255,220,140");
  golpeLuz(g, t, T.ini, "255,120,200", 0.25);
  velo(g, 0.4);
  sombraSubtitulos(g, t);
}
