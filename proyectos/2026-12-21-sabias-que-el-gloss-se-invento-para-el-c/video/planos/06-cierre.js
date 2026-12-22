// «Envíaselo a tu amiga que siempre quiere salir divina en la foto.»
// Ella de frente en la pista, con los labios brillando; en «foto», el flash de una foto: clic, la imagen se congela
// en un marco blanco de foto y se inclina un poco. La cámara se aleja despacio y reposa.
import * as k from "#kit";
import { v } from "#voz";
import { tapa, destello } from "#piezas/gloss-luz.js";
import { chicaFrente } from "#piezas/chica-frente.js";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca, haces, pista } from "../mundo.js";
import { createCanvas } from "@napi-rs/canvas";

const { suave: su, tramo: tr, mez, pulso } = k;
const f7 = v.frase(7);
const T0 = f7.inicio, Tamiga = f7.t("amiga"), Tdiv = f7.t("divina"), Tfoto = f7.t("foto"), Tfin = v.duracion;
export const desde = (vv) => vv.frase(7).inicio;
export const momentos = { amiga: Tamiga, divina: Tdiv, flash: Tfoto };
const F = createCanvas(1080, 1920), gF = F.getContext("2d");

function ella(g, t) {
  pista(g, t, 1);
  haces(g, t, 0.55);
  const Z = mez(1.06, 0.92, su(tr(t, T0, Tfoto)));
  g.save(); g.translate(540, 1150); g.scale(Z, Z); g.translate(-540, -1150);
  chicaFrente(g, t, { gloss: 1, cierra: pulso(t, Tamiga + 0.2, 0.06) });
  g.save(); g.globalCompositeOperation = "lighter";
  const hg = g.createRadialGradient(540, 1300, 0, 540, 1300, 420); hg.addColorStop(0, "rgba(255,170,215,0.22)"); hg.addColorStop(1, "rgba(255,150,200,0)");
  g.fillStyle = hg; g.fillRect(0, 800, 1080, 1000); g.restore();
  destello(g, 580, 1295, pulso(t, Tdiv + 0.15, 0.18), 240);
  g.restore();
}

export function dibuja(g, t) {
  const foto = t >= Tfoto + 0.05;
  if (!foto) { ella(g, t); }
  else {
    // la foto congelada en su marco, que se inclina y se aleja un poco
    const tc = Tfoto + 0.05;
    ella(gF, tc);
    pista(g, t, 0.8); haces(g, t, 0.5);
    const u = su(tr(t, tc, tc + 0.6)), s = mez(1, 0.78, u), a = mez(0, -0.06, u);
    g.save(); g.translate(540, 1000); g.rotate(a); g.scale(s, s);
    g.shadowColor = "rgba(0,0,0,0.55)"; g.shadowBlur = 40;
    g.fillStyle = "#fbf8f4"; g.fillRect(-540 - 34, -960 - 34, 1080 + 68, 1920 + 190);
    g.shadowBlur = 0; g.drawImage(F, -540, -960);
    g.restore();
  }
  const flash = pulso(t, Tfoto + 0.05, 0.12);
  if (flash > 0.01) { g.fillStyle = `rgba(255,255,255,${0.85 * flash})`; g.fillRect(0, 0, 1080, 1920); }
  velo(g, 0.45);
  golpeLuz(g, t, T0, "170,80,255", 0.2);
  marca(g);
}
