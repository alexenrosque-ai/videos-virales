// «Porque el brillo con el que naciste no se pierde en la oscuridad: solo hay que resaltarlo.»
// Ella de frente, en la oscuridad (en grises). En «naciste», a su alrededor nacen chispitas doradas: su brillo,
// que sigue ahí aunque no se vea. En «resaltarlo», entra la varita encendida del gloss y, desde sus labios, vuelve todo el color.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { tapa, destello } from "#piezas/gloss-luz.js";
import { velo, marca } from "../mundo.js";
import { golpeLuz } from "#piezas/estudio.js";

export const desde = (vv) => vv.frase(8).inicio;

const { suave: su, tramo: tr, mez, pulso, azar } = k;
const f8 = v.frase(8);
const T0 = f8.inicio, Tbrillo = f8.t("brillo"), Tnaciste = f8.t("naciste"), Tesperando = f8.t("hay"), Tluz = f8.t("resaltarlo"), Tfin = v.frase(9).inicio;
export const momentos = { chispas: Tnaciste, luz: Tluz };
const ROJO = ["#ff1f3d", "#b0081f"], BOCA = [540, 1295];
const azC = azar(909);
const CHISPAS = Array.from({ length: 70 }, () => ({ a: azC() * Math.PI * 2, r: 330 + azC() * 260, t0: azC() * 0.9, v: 30 + azC() * 50, s: 3 + azC() * 6, f: azC() * 6 }));

function escena(g, t, Z) {
  g.fillStyle = "#08040c"; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 1000); g.scale(Z, Z); g.translate(-540, -1060);
  chicaFrente(g, t, { labial: ROJO, gloss: 1, cierra: pulso(t, Tbrillo - 0.2, 0.06) });
  g.restore();
}

export function dibuja(g, t) {
  const Z = mez(1.05, 1.22, su(tr(t, T0, Tfin)));
  const color = su(tr(t, Tluz - 0.05, Tluz + 0.6));
  // en la oscuridad: en grises
  escena(g, t, Z);
  g.save(); g.globalCompositeOperation = "saturation"; g.fillStyle = "rgb(128,128,128)"; g.fillRect(0, 0, 1080, 1920); g.restore();
  g.fillStyle = "rgba(4,3,8,0.62)"; g.fillRect(0, 0, 1080, 1920);
  // en «luz», el color vuelve desde sus labios, en un círculo que se abre
  if (color > 0) {
    const by = 1000 + (BOCA[1] - 1060) * Z;
    g.save(); g.beginPath(); g.arc(540, by, 30 + 1500 * color, 0, Math.PI * 1.98); g.clip();
    escena(g, t, Z);
    g.save(); g.globalCompositeOperation = "lighter";
    const lg = g.createRadialGradient(540, by + 120, 0, 540, by + 120, 800); lg.addColorStop(0, "rgba(255,160,205,0.22)"); lg.addColorStop(1, "rgba(255,150,200,0)");
    g.fillStyle = lg; g.fillRect(0, 0, 1080, 1920); g.restore();
    g.restore();
  }
  // su brillo: chispitas doradas que nacen a su alrededor y suben despacio
  const nacen = su(tr(t, Tnaciste - 0.2, Tnaciste + 0.6));
  if (nacen > 0) {
    g.save(); g.globalCompositeOperation = "lighter";
    for (const c of CHISPAS) {
      const u = Math.max(0, t - Tnaciste + 0.2 - c.t0); if (u <= 0) continue;
      const x = 540 + Math.cos(c.a) * c.r * Z, y = 1000 + Math.sin(c.a) * c.r * 1.3 * Z - u * c.v;
      const al = nacen * Math.min(1, u * 3) * (0.5 + 0.5 * Math.sin(t * 5 + c.f));
      k.brillo(g, x, y, c.s * 6, "amarilla", al);
    }
    g.restore();
  }
  // la varita encendida del gloss entra desde abajo a la derecha y llega a sus labios en «luz»
  const entra = k.entra(tr(t, Tesperando - 0.2, Tluz + 0.1));
  if (entra > 0) {
    const by = 1000 + (BOCA[1] - 1060) * Z;
    tapa(g, mez(980, 540 + 120, entra), mez(1950, by + 30, entra), 0.85, 2.35, 0.25 + 0.75 * color, t);
  }
  destello(g, 540 - 40, 1000 + (BOCA[1] - 1060) * Z, pulso(t, Tluz + 0.3, 0.14), 260);
  velo(g, 0.45);
  golpeLuz(g, t, T0, "236,196,110", 0.2);
  marca(g);
}
