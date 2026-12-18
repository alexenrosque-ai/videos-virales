// «Se llama Combo Glow, y muy pronto sale en preventa. Las primeras en apartarlo tienen precio especial.
//  Comenta «quiero», y te avisamos antes que a nadie.»
// La mesa, con los dos a contraluz dorado (el tarro sigue tapado con su tela). Una sola cámara:
// - «Combo», «Glow»: el nombre, letra dorada. «pronto»: el sello MUY PRONTO. «preventa»: su texto.
// - «primeras»: cae la etiqueta PRECIO ESPECIAL. «quiero»: suben los comentarios «quiero». «avisamos»: suena la campanita.
import * as k from "#kit";
import { v } from "#voz";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { etiquetaColgada, balanceo } from "#piezas/etiqueta-colgada.js";
import { velo, marca, mesaTrabajo, brillosCaen, mantequilla } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f5 = v.frase(5), f6 = v.frase(6), f7 = v.frase(7);
const T0 = f5.inicio, Tcombo = f5.t("combo"), Tglow = f5.t("glow"), Tpronto = f5.t("pronto"), Tpreventa = f5.t("preventa"),
  T6 = f6.inicio, Tprimeras = f6.t("primeras"), Tespecial = f6.t("especial"), T7 = f7.inicio, Tquiero = f7.t("quiero"), Tavisamos = f7.t("avisamos"), Tnadie = f7.t("nadie"), Tfin = v.duracion;
export const desde = (vv) => vv.frase(5).inicio;
export const momentos = { combo: Tcombo, glow: Tglow, pronto: Tpronto + 0.1, preventa: Tpreventa, primeras: Tprimeras + 0.3, quiero: Tquiero, avisamos: Tavisamos };

const COMENTARIOS = [["vale.glow", "quiero 😍"], ["caro_mx", "quiero"], ["laura.b", "quierooo"], ["dani.rz", "quiero!!"]];
function comentario(g, x, y, al, [u, txt], i) {
  if (al <= 0.01) return;
  g.save(); g.globalAlpha = al; g.translate(x, y);
  g.shadowColor = "rgba(0,0,0,0.35)"; g.shadowBlur = 18;
  g.fillStyle = "#ffffff"; k.redondo(g, -300, -55, 600, 110, 55); g.fill(); g.shadowBlur = 0;
  g.fillStyle = ["#f29bb8", "#f2c46b", "#9fd3f2", "#b9a3f0"][i % 4]; g.beginPath(); g.arc(-245, 0, 36, 0, 7); g.fill();
  g.fillStyle = "#fff"; g.font = "800 34px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(u[0].toUpperCase(), -245, 2);
  g.textAlign = "left"; g.fillStyle = "#26262c"; g.font = "800 30px Figtree"; g.fillText(u, -190, -16);
  g.fillStyle = "#26262c"; g.font = "500 36px Figtree"; g.fillText(txt.replace(/[^\p{L}!\s]/gu, ""), -190, 22);
  g.fillStyle = "#e0245e"; g.font = "36px Figtree"; g.textAlign = "center"; g.fillText("♥", 255, 2);
  g.restore();
}
function campana(g, x, y, ang, al) {
  if (al <= 0.01) return;
  g.save(); g.globalAlpha = al; g.translate(x, y); g.rotate(ang);
  const bg = g.createLinearGradient(-80, 0, 80, 0); bg.addColorStop(0, "#b07a2a"); bg.addColorStop(0.45, "#ffe08a"); bg.addColorStop(1, "#a86f22");
  g.fillStyle = bg; g.beginPath(); g.moveTo(-15, -95); g.quadraticCurveTo(-70, -85, -70, -10); g.lineTo(-85, 50); g.lineTo(85, 50); g.lineTo(70, -10); g.quadraticCurveTo(70, -85, 15, -95); g.closePath(); g.fill();
  g.fillStyle = "#ffe08a"; g.beginPath(); g.arc(0, -100, 14, 0, 7); g.fill();
  g.fillStyle = "#8a5a1a"; g.beginPath(); g.arc(-ang * 60, 66, 18, 0, 7); g.fill();
  g.restore();
}

export function dibuja(g, t) {
  const Z = mez(1.0, 1.06, su(tr(t, T0, Tfin))), baja = su(tr(t, T7 - 0.3, T7 + 0.4));
  vista(g, Z, 540, mez(900, 1000, baja));
  mesaTrabajo(g, t, 0.6, 700, 1150);
  // el contraluz dorado, detrás
  g.save(); g.globalCompositeOperation = "lighter";
  const rg = g.createRadialGradient(560, 1000, 40, 560, 1000, 800); rg.addColorStop(0, `rgba(255,214,150,${0.35 + 0.1 * Math.sin(t * 2)})`); rg.addColorStop(1, "rgba(255,190,120,0)");
  g.fillStyle = rg; g.fillRect(-600, -600, 2280, 3120); g.restore();
  mantequilla(g, 350, 1330, 0.85, { t, tela: 0.62 });
  g.save(); g.translate(840, 1150); g.rotate(-0.08 + Math.sin(t * 1.5) * 0.03);
  gloss(g, 0, 0, 0.75, { nombre: "innata", cara: "marca", abierto: 0.45, luz: 0.85, t, colorTapa: "cromo" });
  g.restore();
  sinVista(g);
  brillosCaen(g, t, 0.7);
  // el nombre: COMBO GLOW, en letra dorada
  const nC = entra(tr(t, Tcombo - 0.1, Tcombo + 0.3)), nG = entra(tr(t, Tglow - 0.1, Tglow + 0.3)), sale = su(tr(t, T6 - 0.2, T6 + 0.3));
  const dibNombre = (txt, x, y, e) => {
    if (e <= 0.01) return;
    g.save(); g.globalAlpha = e * (1 - sale); g.translate(x, y - 200 * sale); g.scale(mez(1.4, 1, e), mez(1.4, 1, e));
    const lg = g.createLinearGradient(0, -70, 0, 70); lg.addColorStop(0, "#fff1c4"); lg.addColorStop(0.5, "#f2c46b"); lg.addColorStop(1, "#b07a2a");
    g.font = "900 150px Figtree"; g.textAlign = "center"; g.textBaseline = "middle";
    g.shadowColor = "rgba(255,190,110,0.8)"; g.shadowBlur = 40; g.fillStyle = lg; g.fillText(txt, 0, 0);
    g.restore();
  };
  dibNombre("COMBO", 450, 640, nC); dibNombre("GLOW", 450, 790, nG);
  destello(g, 690, 720, pulso(t, Tglow + 0.25, 0.3), 300);
  // el sello MUY PRONTO
  const se = entra(tr(t, Tpronto - 0.1, Tpronto + 0.2));
  if (se > 0.01 && sale < 1) {
    g.save(); g.globalAlpha = se * (1 - sale); g.translate(640, 910 - 200 * sale); g.rotate(-0.18); g.scale(mez(2, 1, se), mez(2, 1, se));
    g.strokeStyle = "#ff5c9a"; g.lineWidth = 10; k.redondo(g, -190, -50, 380, 100, 18); g.stroke();
    g.fillStyle = "#ff5c9a"; g.font = "900 62px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("MUY PRONTO", 0, 4);
    g.restore();
  }
  // la etiqueta PRECIO ESPECIAL
  const et = entra(tr(t, Tprimeras - 0.1, Tprimeras + 0.3)), etS = su(tr(t, T7 - 0.3, T7 + 0.2));
  if (et > 0.01 && etS < 1) {
    etiquetaColgada(g, 540, 520 - 900 * (1 - et) - 900 * etS, { giro: balanceo(t - Tprimeras - 0.2), escala: 0.75, ancho: 640, fondo: "amarilla",
      brillo: "255,220,120", brilloAl: 0.3 * pulso(t, Tespecial + 0.1, 0.4),
      lineas: [{ texto: "PRECIO", y: 170, tam: 92 }, { texto: "ESPECIAL", y: 270, tam: 92 }],
      franja: { texto: "PARA LAS PRIMERAS", e: entra(tr(t, Tespecial - 0.1, Tespecial + 0.25)) } });
  }
  // los comentarios «quiero», que suben
  COMENTARIOS.forEach((c, i) => {
    const t0 = Tquiero - 0.15 + i * 0.32, e = entra(tr(t, t0, t0 + 0.3));
    if (e <= 0.01) return;
    comentario(g, 540 + (i % 2 ? 30 : -30), 700 + i * 135 + 160 * (1 - e), e, c, i);
  });
  // la campanita
  const ca = entra(tr(t, Tavisamos - 0.2, Tavisamos + 0.1));
  campana(g, 900, 560, balanceo(t - Tavisamos, 0.5, 14, 1.6) + 0.06 * Math.sin(t * 2), ca);
  if (ca > 0.01) { const o = pulso(t, Tavisamos + 0.1, 0.35); g.save(); g.strokeStyle = `rgba(255,224,138,${0.8 * o})`; g.lineWidth = 6; for (const r of [120, 160]) { g.beginPath(); g.arc(900, 560, r, -0.9, -0.2); g.stroke(); g.beginPath(); g.arc(900, 560, r, Math.PI + 0.2, Math.PI + 0.9); g.stroke(); } g.restore(); }
  const p = (txt, a0, a1, c = "255,226,180", tam = 62) => { const a = su(tr(t, a0, a0 + 0.2)) * (1 - su(tr(t, a1 - 0.2, a1))); if (a > 0.01) k.pastilla(g, 540, 1700, txt, "", c, a, tam); };
  p("en preventa", Tpreventa, T6 - 0.1, "255,214,240", 66);
  p("comenta «quiero»", Tquiero, Tnadie - 0.1, "255,214,240", 64);
  p("antes que a nadie", Tnadie, Tfin + 1, "255,226,180", 64);
  velo(g, 0.45);
  marca(g);
}
