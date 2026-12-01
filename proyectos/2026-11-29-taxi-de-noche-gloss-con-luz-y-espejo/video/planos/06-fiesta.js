// «Llega a la fiesta, y la primera foto ya es suya.»
// La fiesta: haces de neón que barren; ella de frente, con su gloss brillando. Una sola cámara:
// - «fiesta»: entran las luces de colores; la cámara se acerca.
// - «foto»: flash; la imagen se congela en una foto con su borde blanco, que se inclina y se queda.
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { destello } from "#piezas/gloss-luz.js";
import { vista, sinVista, golpeLuz } from "#piezas/estudio.js";
import { velo, marca } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, pulso, azar } = k;
const f10 = v.frase(10);
const T0 = f10.inicio, Tfiesta = f10.t("fiesta"), Tfoto = f10.t("foto"), Tfin = v.frase(11).inicio;
export const desde = (vv) => vv.frase(10).inicio;
export const momentos = { fiesta: Tfiesta, foto: Tfoto };

const NEON = ["255,60,170", "170,80,255", "60,200,255", "255,140,60"];
const azH = azar(5);
const HACES = Array.from({ length: 6 }, (_, i) => ({ x: 80 + i * 185, c: NEON[i % 4], f: 0.7 + azH() * 0.8, fa: azH() * 6.28 }));
export function haces(g, t, al = 1) {
  if (al <= 0.01) return;
  g.save(); g.globalCompositeOperation = "lighter";
  for (const h of HACES) {
    const a = Math.sin(t * h.f + h.fa) * 0.6, L = 2300;
    const gr = g.createLinearGradient(h.x, 0, h.x + Math.sin(a) * L, Math.cos(a) * L);
    gr.addColorStop(0, `rgba(${h.c},${0.4 * al})`); gr.addColorStop(1, `rgba(${h.c},0)`);
    g.fillStyle = gr; g.beginPath(); g.moveTo(h.x, -20); g.lineTo(h.x + Math.sin(a - 0.12) * L, Math.cos(a - 0.12) * L); g.lineTo(h.x + Math.sin(a + 0.12) * L, Math.cos(a + 0.12) * L); g.closePath(); g.fill();
  }
  g.restore();
}
export function pista(g, t, al = 1) {
  const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#14061e"); bg.addColorStop(1, "#06020a");
  g.fillStyle = bg; g.fillRect(-500, -500, 2080, 2920);
  g.save(); g.globalCompositeOperation = "lighter";
  for (let i = 0; i < 18; i++) { const x = (i * 173) % 1300 - 100, y = 300 + ((i * 271) % 900), c = NEON[i % 4]; g.fillStyle = `rgba(${c},${(0.12 + 0.08 * Math.sin(t * 3 + i)) * al})`; g.beginPath(); g.arc(x, y, 40 + (i % 5) * 18, 0, Math.PI * 1.98); g.fill(); }
  g.restore();
}

function escena(g, t) {
  const Z = mez(1.0, 1.15, su(tr(t, T0, Tfoto))), cy = 1080;
  vista(g, Z, 540, cy);
  pista(g, t);
  chicaFrente(g, t, { gloss: 1, labial: ["#c4405e", "#93263f"] });
  sinVista(g);
  haces(g, t, entra(tr(t, T0 - 0.05, Tfiesta + 0.2)));
}

export function dibuja(g, t) {
  const congela = t >= Tfoto + 0.05;
  const tt = congela ? Tfoto + 0.05 : t;
  if (!congela) { escena(g, tt); }
  else {
    // la foto: lo de ese instante, dentro de un borde blanco, que se encoge un poco y se inclina sobre la pista oscura
    const u = entra(tr(t, Tfoto + 0.05, Tfoto + 0.6));
    pista(g, t, 0.6); haces(g, t, 0.5);
    const esc = mez(1, 0.78, u), ang = mez(0, -0.06, u);
    g.save(); g.translate(540, 1000); g.rotate(ang); g.scale(esc, esc); g.translate(-540, -1000);
    g.save(); g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 60 * u; g.fillStyle = "#fbf8f2"; g.fillRect(-40 * u, -40 * u + 80, 1080 + 80 * u, 1840 + 200 * u); g.restore();
    g.save(); g.beginPath(); g.rect(0, 80, 1080, 1840); g.clip(); escena(g, tt); g.restore();
    g.restore();
  }
  // el flash
  const fl = pulso(t, Tfoto + 0.05, 0.12);
  if (fl > 0.01) { g.fillStyle = `rgba(255,255,255,${0.9 * fl})`; g.fillRect(0, 0, 1080, 1920); }
  destello(g, 520, 1290 * 1.0, pulso(t, Tfoto + 0.4, 0.2), 320);
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,80,180", 0.25);
  marca(g);
}
