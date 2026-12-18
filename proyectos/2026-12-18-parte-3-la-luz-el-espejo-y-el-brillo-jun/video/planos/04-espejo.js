// «A lo largo del envase, el espejo te muestra tu boca entera. Y el gloss es liso, como otro espejo: te devuelve esa luz en un brillo.»
// Su cara iluminada. Una sola cámara:
// - «envase»: el gloss pasa delante, grande, y gira; «espejo»: en su espejo, su boca: «tu boca entera».
// - «gloss … liso»: el gloss se aparta y la cámara entra a sus labios; un reflejo los cruza: «liso como un espejo».
// - «devuelve»: los rayos de la tapa llegan a sus labios y rebotan juntos; «brillo»: estalla el brillo.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca } from "../mundo.js";
import { oscuro } from "./01-tapa.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f5 = v.frase(5), f6 = v.frase(6);
const T0 = f5.inicio, Tenvase = f5.t("envase"), Tespejo = f5.t("espejo"), Tboca = f5.t("boca"), Tgloss = f6.t("gloss"), Tliso = f6.t("liso"), Tdevuelve = f6.t("devuelve"), Tbrillo = f6.t("brillo"), Tfin = v.frase(7).inicio;
export const desde = (vv) => vv.frase(5).inicio;
export const momentos = { gira: Tenvase, espejo: Tespejo, boca: Tboca, liso: Tliso, devuelve: Tdevuelve, brillo: Tbrillo };

export function dibuja(g, t) {
  const entra = su(tr(t, f6.inicio - 0.2, Tgloss + 0.4));
  const atras = su(tr(t, T0, Tenvase + 0.2));
  const Z = mez(mez(1.9, 1.3, atras), 2.5, entra), cx = mez(mez(500, 540, atras), 540, entra), cy = mez(mez(1270, 1180, atras), 1290, entra);
  vista(g, Z, cx, cy);
  oscuro(g);
  chicaFrente(g, t, { cierra: pulso(t, T0 + 0.5, 0.08), gloss: 1 });
  sinVista(g);
  const P = (x, y) => [(x - cx) * Z + 540, (y - cy) * Z + 960];
  const [bx, by] = P(540, 1295);
  // la luz rosa de la tapa alrededor de su boca
  const dg = g.createRadialGradient(bx, by, 0, bx, by, 420 * Z);
  dg.addColorStop(0, "rgba(10,4,8,0)"); dg.addColorStop(0.45, "rgba(10,4,8,0.12)"); dg.addColorStop(1, "rgba(10,4,8,0.5)");
  g.fillStyle = dg; g.fillRect(0, 0, 1080, 1920);
  // el gloss delante: gira y enseña su espejo con su boca
  const delante = su(tr(t, Tenvase - 0.35, Tenvase + 0.3)) * (1 - su(tr(t, f6.inicio - 0.3, Tgloss)));
  if (delante > 0.01) {
    const giro = tr(t, Tespejo - 0.45, Tespejo - 0.05), ancho = Math.abs(Math.cos(giro * Math.PI)), carita = giro < 0.5 ? "marca" : "espejo";
    const gx = mez(-250, 540, delante), gy = 1150, esc = 1.55;
    g.save(); g.translate(gx, gy); g.rotate(Math.sin(t * 1.6) * 0.03); g.scale(Math.max(0.03, ancho), 1);
    gloss(g, 0, 0, esc, { nombre: "innata", cara: carita, abierto: 0.3, luz: 0.6, t, colorTapa: "cromo" });
    g.restore();
    const mira = su(tr(t, Tespejo - 0.1, Tespejo + 0.3));
    if (mira > 0 && carita === "espejo") {
      const mx = gx - 50 * esc, my = gy - 152 * esc, mw = 100 * esc, mh = 328 * esc;
      g.save(); g.beginPath(); g.rect(mx, my, mw, mh); g.clip(); g.globalAlpha *= mira;
      g.translate(gx, my + mh * 0.5); g.scale(mw / 230, mw / 230); g.translate(-540, -1295); chicaFrente(g, t, { gloss: 1 }); g.restore();
      g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,200,225,${0.15 * mira})`; g.fillRect(mx, my, mw, mh); g.restore();
      destello(g, gx + 10, my + mh * 0.35, pulso(t, Tespejo + 0.3, 0.15), 200);
    }
  }
  // liso: un reflejo cruza sus labios
  const cruza = tr(t, Tliso - 0.1, Tliso + 0.5);
  if (cruza > 0 && cruza < 1) {
    const x = mez(bx - 300, bx + 300, su(cruza));
    g.save(); g.globalCompositeOperation = "lighter"; const rg = g.createLinearGradient(x - 60, 0, x + 60, 0);
    rg.addColorStop(0, "rgba(255,255,255,0)"); rg.addColorStop(0.5, "rgba(255,240,250,0.55)"); rg.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = rg; g.beginPath(); g.ellipse(bx, by, 290, 130, 0, 0, 7); g.fill(); g.restore();
  }
  // los rayos: llegan desde arriba a la izquierda (la tapa) y rebotan juntos hacia arriba a la derecha
  const llega = tr(t, Tdevuelve - 0.5, Tdevuelve + 0.1), vuelve = tr(t, Tdevuelve + 0.1, Tbrillo);
  const apaga = 1 - su(tr(t, Tbrillo, Tbrillo + 0.3));
  if (llega > 0 && apaga > 0) {
    g.save(); g.lineCap = "round";
    for (let i = -2; i <= 2; i++) {
      const x0 = 60 + i * 50, y0 = 420 - i * 50, xe = bx - 60 + i * 30, ye = by - 30;
      g.strokeStyle = `rgba(255,200,230,${0.85 * apaga})`; g.lineWidth = 9;
      g.beginPath(); g.moveTo(x0, y0); g.lineTo(mez(x0, xe, su(llega)), mez(y0, ye, su(llega))); g.stroke();
      if (vuelve > 0) { const x1 = 1020 + i * 10, y1 = 420 + i * 10; g.strokeStyle = `rgba(255,250,240,${apaga})`; g.lineWidth = 12; g.beginPath(); g.moveTo(xe, ye); g.lineTo(mez(xe, x1, su(vuelve)), mez(ye, y1, su(vuelve))); g.stroke(); }
    }
    g.restore();
  }
  destello(g, bx + 50, by - 15, pulso(t, Tbrillo + 0.1, 0.45), 700);
  const a = su(tr(t, Tboca, Tboca + 0.2)) * (1 - su(tr(t, f6.inicio - 0.2, f6.inicio + 0.1)));
  if (a > 0.01) k.pastilla(g, 540, 1640, "tu boca entera", "", "255,214,240", a, 66);
  const b = su(tr(t, Tliso, Tliso + 0.2)) * (1 - su(tr(t, Tdevuelve - 0.3, Tdevuelve)));
  if (b > 0.01) k.pastilla(g, 540, 1640, "liso como un espejo", "", "255,214,240", b, 62);
  const c = su(tr(t, Tbrillo, Tbrillo + 0.2)) * (1 - su(tr(t, Tfin - 0.25, Tfin - 0.03)));
  if (c > 0.01) k.pastilla(g, 540, 1640, "un brillo", "", "255,214,240", c, 70);
  velo(g, 0.45);
  marca(g);
}
