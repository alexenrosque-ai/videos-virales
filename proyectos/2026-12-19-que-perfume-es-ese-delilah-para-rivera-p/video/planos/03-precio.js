// «Lo tengo en Rivera PARFUM, a 220.000, con envío gratis a todo el país.»
// - sigue el terciopelo de la escena 3: el frasco grande se corre a la izquierda.
// - «220.000»: cae la etiqueta colgada con el precio y se balancea.
// - «envío gratis»: la franja «ENVÍO GRATIS» aparece en la etiqueta.
// - «a todo el país»: abajo, una cajita de regalo viaja por una ruta y van saliendo los pines de destino.
import * as k from "#kit";
import { v } from "#voz";
import { frasco, aroma, velo, marca, ROSA, ORO } from "../mundo.js";
import { etiquetaColgada, balanceo } from "#piezas/etiqueta-colgada.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f7 = v.frase(7);
const T7 = f7.inicio, Triv = f7.t("rivera"), Tenv = f7.t("envio"), Tgra = f7.t("gratis"), Ttodo = f7.t("todo");
const Tpre = Triv + 1.04, Tfin = v.frase(8).inicio;
export const desde = (vv) => vv.frase(7).inicio;
export const momentos = { rivera: Triv, precio: Tpre, envio: Tenv, gratis: Tgra, pais: Ttodo };

function terciopelo(g, t) {
  const bg = g.createRadialGradient(540, 1100, 80, 540, 1100, 1200); bg.addColorStop(0, "#c0466f"); bg.addColorStop(0.55, "#6e1736"); bg.addColorStop(1, "#2a0714");
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalCompositeOperation = "lighter";
  for (let i = 0; i < 26; i++) { const y = (((i * 191) - t * 40) % 1920 + 1920) % 1920; g.fillStyle = `rgba(255,190,210,${0.08 + 0.1 * Math.max(0, Math.sin(t * 2 + i))})`; g.beginPath(); g.arc((i * 131) % 1080, y, 4 + (i % 4) * 3, 0, Math.PI * 1.98); g.fill(); }
  g.restore();
}

// un pin de destino
function pin(g, x, y, e) {
  if (e <= 0.01) return;
  g.save(); g.translate(x, y); g.scale(e, e);
  g.fillStyle = "rgba(0,0,0,0.3)"; g.beginPath(); g.ellipse(0, 4, 18, 6, 0, 0, Math.PI * 1.98); g.fill();
  g.fillStyle = `rgb(${ROSA})`; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-34, -40, -30, -84, 0, -84); g.bezierCurveTo(30, -84, 34, -40, 0, 0); g.fill();
  g.fillStyle = "#fff4f7"; g.beginPath(); g.arc(0, -56, 12, 0, Math.PI * 1.98); g.fill();
  g.restore();
}

// la cajita de regalo con su moño
function caja(g, x, y, s, salto) {
  g.save(); g.translate(x, y - salto); g.scale(s, s);
  g.fillStyle = "#f6efe6"; k.redondo(g, -46, -70, 92, 70, 8); g.fill();
  g.fillStyle = "#e7dccd"; k.redondo(g, -52, -86, 104, 22, 6); g.fill();
  g.fillStyle = `rgb(${ROSA})`; g.fillRect(-9, -86, 18, 86);
  g.beginPath(); g.ellipse(-20, -94, 20, 11, -0.5, 0, Math.PI * 1.98); g.ellipse(20, -94, 20, 11, 0.5, 0, Math.PI * 1.98); g.fill();
  g.restore();
}

export function dibuja(g, t) {
  terciopelo(g, t);
  // el frasco se corre a la izquierda
  const corre = su(tr(t, T7, T7 + 0.7));
  const fx = mez(540, 270, corre), fy = mez(1150, 1270, corre), fe = mez(1.7, 1.3, corre);
  aroma(g, t, fx, fy - 20, mez(2.2, 1.2, corre), 520, -1);
  frasco(g, fx, fy, fe, { ang: -0.06 * corre, brillo: pulso(t, Triv, 0.5), t });

  // la etiqueta del precio cae y se balancea
  const cae = entra(tr(t, Tpre - 0.25, Tpre + 0.15));
  if (cae > 0) {
    const fr = entra(tr(t, Tenv - 0.1, Tenv + 0.25));
    etiquetaColgada(g, 790, mez(-560, 640, cae), {
      giro: balanceo(t - Tpre + 0.05) + balanceo(t - Tenv - 0.1, 0.12), ancho: 540, alto: 470, fondo: "blanca",
      brillo: ROSA, brilloAl: 0.3 + 0.3 * pulso(t, Tpre + 0.1, 0.5),
      lineas: [
        { texto: "Rivera PARFUM", y: 160, tam: 44, peso: 800, color: "#7c1f44" },
        { texto: "$220.000", y: 270, tam: 124, color: "#14130c" },
      ],
      franja: fr > 0 ? { texto: "ENVÍO GRATIS", e: fr, y: 390 } : null,
    });
  }

  // a todo el país: la ruta, la cajita que viaja y los pines
  const ruta = su(tr(t, Tgra - 0.1, Tfin - 0.3));
  if (ruta > 0) {
    const P = (s) => ({ x: mez(150, 960, s), y: 1760 - 120 * Math.sin(s * Math.PI) });
    g.save(); g.setLineDash([18, 16]); g.lineWidth = 7; g.strokeStyle = `rgba(${ORO},0.85)`; g.lineCap = "round";
    g.beginPath(); for (let i = 0; i <= 60 * ruta; i++) { const p = P(i / 60); i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y); } g.stroke(); g.restore();
    const paradas = [0.22, 0.48, 0.74, 1.0];
    paradas.forEach((s, i) => { const p = P(s); pin(g, p.x, p.y, entra(tr(ruta, s - 0.08, s + 0.02))); });
    const c = P(ruta);
    caja(g, c.x, c.y, 0.95, 26 * Math.abs(Math.sin(ruta * Math.PI * 6)));
  }
  velo(g, 0.5);
  marca(g);
}

// cuándo sale cada pin (para el sonido)
export const pines = [0.22, 0.48, 0.74, 1.0].map((s) => { for (let t = Tgra - 0.1; t < Tfin; t += 0.01) if (su(tr(t, Tgra - 0.1, Tfin - 0.3)) >= s - 0.04) return t; return Tfin - 0.3; });
