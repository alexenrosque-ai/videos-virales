// «Envíaselo a tu amiga con la que prendes las velitas.» (cierre: vuelve al primer plano del video)
// Fotograma 0: cientos de velitas en la oscuridad, la cámara avanza entre ellas (las de delante, enormes, pasan a los
// lados). En «amarillo» todo se tiñe de naranja. En «ella»: las velas se abren como un telón y aparece ella, toda naranja… menos sus
// labios, rosas, que brillan con su propia luz.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { velo, marca, vela } from "../mundo.js";

export const desde = (vv) => vv.frase(9).inicio;
const { suave: su, tramo: tr, mez, entra, azar } = k;
const f9 = v.frase(9);
const T0 = f9.inicio, Tamiga = f9.t("amiga"), Tprendes = f9.t("prendes"), Tvelitas = f9.t("velitas"), Tfinal = f9.fin + 0.9;
export const momentos = { amiga: Tamiga, prendes: Tprendes };
const az = azar(7);
const VELAS = Array.from({ length: 70 }, (_, i) => ({ x: (az() - 0.5) * 2600, z: 1 + az() * 14, s: i }));

export function dibuja(g, t) {
  g.fillStyle = "#0a0503"; g.fillRect(0, 0, 1080, 1920);
  // al fondo, más velitas: puntos de luz desenfocados hasta arriba
  g.save(); g.globalCompositeOperation = "lighter";
  for (let i = 0; i < 46; i++) { const x = (i * 197) % 1180 - 50, y = 520 + ((i * 131) % 640), r = 18 + (i % 5) * 9, a = 0.18 + 0.12 * Math.sin(t * 3 + i);
    const rg = g.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, `rgba(255,190,90,${a})`); rg.addColorStop(1, "rgba(255,150,50,0)"); g.fillStyle = rg; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  g.restore();
  const avance = mez(6, 0.5, su(tr(t, T0, Tfinal)));
  const ellaU = 1 - su(tr(t, Tprendes - 0.2, Tvelitas + 0.4));
  // ella, al fondo, detrás de las velas
  if (ellaU > 0.01) {
    g.save(); g.globalAlpha = ellaU; g.translate(540, 1040); const s = mez(0.7, 1, ellaU); g.scale(s, s); g.translate(-540, -1040);
    chicaFrente(g, t, { gloss: 1 });
    g.restore();
  }
  // las velas, de lejos a cerca
  const ordenadas = VELAS.map((c) => ({ ...c, zz: c.z - avance })).filter((c) => c.zz > 0.25).sort((a, b) => b.zz - a.zz);
  for (const c of ordenadas) {
    const esc = 1.3 / c.zz, abre = Math.sign(c.x || 1) * ellaU * (520 + 120 * esc), x = 540 + c.x * esc + abre, y = 1180 + 420 * esc;
    if (x < -900 || x > 1980) continue;
    g.save(); g.globalAlpha = Math.min(1, (14 - c.zz) / 3) * Math.min(1, Math.max(0, (c.zz - 0.25) / 0.45));
    vela(g, x, y, esc * 2.0, t, c.s, 1);
    g.restore();
  }
  // todo naranja, como al principio
  const tinte = 1;
  g.save(); g.globalCompositeOperation = "multiply"; g.fillStyle = `rgb(255,${Math.round(mez(255, 170, tinte))},${Math.round(mez(255, 80, tinte))})`; g.fillRect(0, 0, 1080, 1920); g.restore();
  // «ella»: sus labios brillan rosas, con su propia luz
  if (ellaU > 0.01) {
    const s = mez(0.7, 1, ellaU), bx = 540, by = 1040 + (1295 - 1040) * s;
    g.save(); g.globalCompositeOperation = "lighter";
    const lg = g.createRadialGradient(bx, by, 5, bx, by, 140 * s); lg.addColorStop(0, `rgba(255,90,170,${0.45 * ellaU})`); lg.addColorStop(0.5, `rgba(255,60,150,${0.18 * ellaU})`); lg.addColorStop(1, "rgba(255,60,150,0)");
    g.fillStyle = lg; g.fillRect(bx - 260, by - 260, 520, 520); g.restore();
  }
  velo(g, 0.45);
  marca(g);
}
