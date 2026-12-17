// «La foto de grupo en la novena: todas salen opacas… menos ella.»
// Fotograma 0: el visor del celular (esquinas, REC): tres amigas posan juntas frente al pesebre, con la guirnalda de
// luces; ella en el centro. Una sola cámara:
// - «foto»: ¡flash! La foto queda congelada (se va el visor).
// - «opacas»: las dos de los lados se apagan: grises, sin brillo; «opacas».
// - «menos ella»: en los labios de ella estalla un punto de luz; la cámara se acerca a ella: «ella».
import * as k from "#kit";
import { v } from "#voz";
import { chicaFrente } from "#piezas/chica-frente.js";
import { destello } from "#piezas/gloss-luz.js";
import { vista, sinVista } from "#piezas/estudio.js";
import { createCanvas } from "@napi-rs/canvas";
import { velo, marca, sala, mesa } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso } = k;
const f1 = v.frase(1);
const Tfoto = f1.t("foto"), Ttodas = f1.t("todas"), Topacas = f1.t("opacas"), Tmenos = f1.t("menos"), Tella = f1.t("ella"), Tfin = v.frase(2).inicio;
export const desde = 0;
export const momentos = { flash: Tfoto, opacas: Topacas, ella: Tmenos };
// las tres amigas: [x, y de los labios, escala]; ella, en el centro y delante
export const GRUPO = [[250, 1420, 0.5], [830, 1420, 0.5], [540, 1370, 0.56]];
export const LABIAL = [["#b65a6e", "#8c3a50"], ["#a8506a", "#7e3048"]];

const capa = createCanvas(1080, 1920), forma = createCanvas(1080, 1920);
// la silueta de lo dibujado en la capa (para que lo opaco no se salga de ellas)
function capa2(c) { const f = forma.getContext("2d"); f.setTransform(1, 0, 0, 1, 0, 0); f.globalCompositeOperation = "copy"; f.drawImage(c.canvas, 0, 0); return forma; }
// el grupo frente al pesebre; opaco (0..1): cuánto se apagan las de los lados
export function grupo(g, t, opaco = 0, o = {}) {
  sala(g, t, 1, 540, 700);
  // las de los lados, en su propia capa: opacas = sin color y sin luz
  const c = capa.getContext("2d"); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 1080, 1920); c.setTransform(g.getTransform());
  for (const [i, [x, y, s]] of GRUPO.slice(0, 2).entries()) {
    c.save(); c.translate(x, y); c.scale(s, s); c.translate(-540, -1295);
    chicaFrente(c, t, { labial: LABIAL[i], cierra: o.cierra ?? pulso(t, 0.9 + i * 0.5, 0.1) });
    c.restore();
  }
  if (opaco > 0.01) {
    const sil = capa2(c);
    c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = "saturation"; c.fillStyle = `rgba(128,128,128,${0.9 * opaco})`; c.fillRect(0, 0, 1080, 1920);
    c.globalCompositeOperation = "multiply"; const m = Math.round(mez(255, 140, opaco)); c.fillStyle = `rgb(${m},${m},${m + 8})`; c.fillRect(0, 0, 1080, 1920);
    c.globalCompositeOperation = "destination-in"; c.drawImage(sil, 0, 0); c.restore();
  }
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(capa, 0, 0); g.restore();
  const [x, y, s] = GRUPO[2];
  g.save(); g.translate(x, y); g.scale(s, s); g.translate(-540, -1295);
  chicaFrente(g, t, { gloss: 1, cierra: o.cierra ?? pulso(t, 1.6, 0.1) });
  g.restore();
  mesa(g, t);
}

export function dibuja(g, t) {
  const foto = t >= Tfoto + 0.05;
  const acerca = su(tr(t, Tmenos - 0.2, Tfin + 0.3)), Z = mez(1, 1.45, acerca), cy = mez(1100, 1300, acerca);
  vista(g, Z, 540, cy);
  grupo(g, t, su(tr(t, Topacas - 0.25, Topacas + 0.5)), { cierra: foto ? 0 : undefined });
  // la foto con flash: luz plana de frente
  if (foto) { g.save(); g.globalCompositeOperation = "screen"; g.fillStyle = "rgba(255,250,245,0.08)"; g.fillRect(-600, -600, 2280, 3120); g.restore(); }
  sinVista(g);
  const P = (x, y) => [(x - 540) * Z + 540, (y - cy) * Z + 960];
  // opacas
  const o = su(tr(t, Topacas - 0.1, Topacas + 0.3)) * (1 - su(tr(t, Tmenos - 0.1, Tmenos + 0.2)));
  if (o > 0.01) { for (const i of [0, 1]) { const [px, py] = P(GRUPO[i][0], GRUPO[i][1] + 190); k.pastilla(g, px, py, "opaca", "", "220,220,220", o, 56); } }
  // menos ella: el punto de luz en sus labios
  const [bx, by] = P(GRUPO[2][0], GRUPO[2][1]);
  destello(g, bx + 22 * Z, by + 4, pulso(t, Tmenos + 0.05, 0.3), 460);
  destello(g, bx - 34 * Z, by - 4, pulso(t, Tella + 0.1, 0.25), 260);
  const e = su(tr(t, Tella - 0.1, Tella + 0.25));
  if (e > 0.01) k.pastilla(g, bx, by + 200, "ella", "", "255,170,215", e, 72);
  // el visor del celular (antes de la foto)
  if (!foto) {
    g.save(); g.strokeStyle = "rgba(255,255,255,0.85)"; g.lineWidth = 7;
    for (const [x, y, dx, dy] of [[90, 680, 1, 1], [990, 680, -1, 1], [90, 1660, 1, -1], [990, 1660, -1, -1]]) { g.beginPath(); g.moveTo(x, y + 90 * dy); g.lineTo(x, y); g.lineTo(x + 90 * dx, y); g.stroke(); }
    g.fillStyle = `rgba(255,60,60,${0.5 + 0.5 * Math.sin(t * 8)})`; g.beginPath(); g.arc(130, 1720, 14, 0, Math.PI * 1.98); g.fill();
    g.restore();
  }
  // ¡flash!
  k.fogonazo(g, 540, 900, t - Tfoto, 2200, "255,255,255");
  const golpe = pulso(t, Tfoto + 0.04, 0.16);
  if (golpe > 0.01) { g.save(); g.fillStyle = `rgba(255,255,255,${0.95 * golpe})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  velo(g, 0.45);
  marca(g);
}
