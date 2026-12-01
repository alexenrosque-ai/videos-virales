// «Luz y espejo en la palma de tu mano, para retocarte en el carro, en la fiesta o en el cine.»
// El gloss encendido, con su espejo, en primer plano; detrás cambia el lugar. Una sola cámara:
// - «Luz y espejo»: el gloss gira despacio enseñando las dos cosas; «mano»: se encoge al tamaño de bolsillo.
// - «carro»: detrás, la noche por la ventana de un carro, con luces que pasan.
// - «fiesta»: luces de neón que barren. «cine»: una sala oscura con la pantalla azul y las butacas.
// Cada lugar entra con un barrido de luz y se queda hasta el siguiente.
import * as k from "#kit";
import { v } from "#voz";
import { gloss, destello } from "#piezas/gloss-luz.js";
import { golpeLuz } from "#piezas/estudio.js";
import { velo, marca, oscuridad } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra, pulso, azar } = k;
const f5 = v.frase(5);
const T0 = f5.inicio, Tmano = f5.t("mano"), Tcarro = f5.t("carro"), Tfiesta = f5.t("fiesta"), Tcine = f5.t("cine"), Tfin = v.frase(6).inicio;
export const desde = (vv) => vv.frase(5).inicio;
export const momentos = { mano: Tmano, carro: Tcarro, fiesta: Tfiesta, cine: Tcine };

const az = azar(9);
const LUCES = Array.from({ length: 40 }, () => ({ x: az(), y: az(), r: 14 + az() * 40, c: ["255,170,70", "255,90,150", "90,180,255", "255,220,140"][Math.floor(az() * 4)], v: 0.6 + az(), l: 120 + az() * 260 }));
function carro(g, t) {
  g.fillStyle = "#0b0912"; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.beginPath(); g.rect(60, 420, 960, 820); g.clip();
  const bg = g.createLinearGradient(0, 420, 0, 1240); bg.addColorStop(0, "#0a0a1e"); bg.addColorStop(1, "#2a1428"); g.fillStyle = bg; g.fillRect(60, 420, 960, 820);
  g.globalCompositeOperation = "lighter";
  for (const L of LUCES) { const span = 960 + 2 * L.l, x = 60 + 960 + L.l - ((L.x * span + t * 1100 * L.v) % span), y = 420 + L.y * 820; const gr = g.createLinearGradient(x - L.l, 0, x + L.r, 0); gr.addColorStop(0, `rgba(${L.c},0)`); gr.addColorStop(1, `rgba(${L.c},0.8)`); g.fillStyle = gr; g.beginPath(); g.ellipse(x - L.l / 2, y, L.l / 2 + L.r, L.r * 0.6, 0, 0, Math.PI * 1.98); g.fill(); }
  g.restore();
  g.strokeStyle = "#1c1620"; g.lineWidth = 40; k.redondo(g, 60, 420, 960, 820, 60); g.stroke();
  const tg = g.createLinearGradient(0, 1240, 0, 1920); tg.addColorStop(0, "#1c1620"); tg.addColorStop(1, "#060408"); g.fillStyle = tg; g.fillRect(0, 1240, 1080, 680);
}
const NEON = ["255,60,170", "170,80,255", "60,200,255", "255,140,60"];
function fiesta(g, t) {
  const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#14061e"); bg.addColorStop(1, "#06020a"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalCompositeOperation = "lighter";
  for (let i = 0; i < 6; i++) { const hx = 90 + i * 180, a = Math.sin(t * (0.9 + i * 0.13) + i) * 0.6, L = 2300, c = NEON[i % 4]; const gr = g.createLinearGradient(hx, 0, hx + Math.sin(a) * L, Math.cos(a) * L); gr.addColorStop(0, `rgba(${c},0.45)`); gr.addColorStop(1, `rgba(${c},0)`); g.fillStyle = gr; g.beginPath(); g.moveTo(hx, -20); g.lineTo(hx + Math.sin(a - 0.12) * L, Math.cos(a - 0.12) * L); g.lineTo(hx + Math.sin(a + 0.12) * L, Math.cos(a + 0.12) * L); g.closePath(); g.fill(); }
  for (let i = 0; i < 16; i++) { const c = NEON[i % 4]; g.fillStyle = `rgba(${c},${0.14 + 0.08 * Math.sin(t * 3 + i)})`; g.beginPath(); g.arc((i * 173) % 1080, 900 + ((i * 271) % 800), 40 + (i % 5) * 16, 0, Math.PI * 1.98); g.fill(); }
  g.restore();
}
function cine(g, t) {
  g.fillStyle = "#05050b"; g.fillRect(0, 0, 1080, 1920);
  const sg = g.createLinearGradient(0, 300, 0, 900); sg.addColorStop(0, "#6aa8ff"); sg.addColorStop(1, "#24408a");
  g.fillStyle = sg; g.globalAlpha = 0.85 + 0.1 * Math.sin(t * 7); g.fillRect(-60, 330, 1200, 520); g.globalAlpha = 1;
  const hz = g.createRadialGradient(540, 600, 100, 540, 900, 1200); hz.addColorStop(0, "rgba(120,170,255,0.35)"); hz.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = hz; g.fillRect(0, 0, 1080, 1920);
  for (let fila = 0; fila < 4; fila++) for (let i = -1; i < 9; i++) { const y = 1150 + fila * 190, x = i * 140 + (fila % 2) * 70; g.fillStyle = `rgb(${18 + fila * 4},${16 + fila * 3},${26 + fila * 4})`; k.redondo(g, x, y, 120, 160, 40); g.fill(); }
}
const LUGARES = [[Tcarro, carro], [Tfiesta, fiesta], [Tcine, cine]];

export function dibuja(g, t) {
  // el fondo: la oscuridad rosa; luego cada lugar, que entra con un barrido de luz desde la derecha
  oscuridad(g, t, 0.5, 540, 1100);
  for (let i = 0; i < LUGARES.length; i++) {
    const [t0, pinta] = LUGARES[i], u = su(tr(t, t0 - 0.25, t0 + 0.05));
    if (u <= 0) continue;
    g.save(); g.beginPath(); g.rect(1080 * (1 - u), 0, 1080 * u, 1920); g.clip(); pinta(g, t); g.restore();
    if (u < 1) { g.save(); g.globalCompositeOperation = "lighter"; const bx = 1080 * (1 - u), gr = g.createLinearGradient(bx - 80, 0, bx + 80, 0); gr.addColorStop(0, "rgba(255,200,230,0)"); gr.addColorStop(0.5, "rgba(255,200,230,0.6)"); gr.addColorStop(1, "rgba(255,200,230,0)"); g.fillStyle = gr; g.fillRect(bx - 80, 0, 160, 1920); g.restore(); }
  }
  // el gloss encendido: gira despacio (marca → espejo), y en «mano» se encoge al tamaño de bolsillo
  const giro = tr(t, T0 + 0.1, T0 + 1.3), ancho = Math.abs(Math.cos(giro * Math.PI)), cara = giro < 0.5 ? "marca" : "espejo";
  const chico = entra(tr(t, Tmano - 0.2, Tmano + 0.4));
  const esc = mez(1.6, 1.05, chico), x = 540, y = mez(1150, 1250, chico) + Math.sin(t * 1.6) * 10;
  const halo = g.createRadialGradient(x, y - 200 * esc, 10, x, y, 500); halo.addColorStop(0, "rgba(255,190,225,0.35)"); halo.addColorStop(1, "rgba(255,190,225,0)");
  g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = halo; g.fillRect(0, 0, 1080, 1920); g.restore();
  g.save(); g.translate(x, y); g.rotate(-0.06 + 0.04 * Math.sin(t)); g.scale(Math.max(0.03, ancho), 1);
  gloss(g, 0, 0, esc, { nombre: "innata", cara, abierto: 0.35, luz: 0.45, t, colorTapa: "cromo" });
  g.restore();
  destello(g, x + 30, y - 40, pulso(t, Tmano + 0.3, 0.18), 240);
  // el nombre de cada lugar, abajo
  for (const [t0, nombre] of [[Tcarro, "EN EL CARRO"], [Tfiesta, "EN LA FIESTA"], [Tcine, "EN EL CINE"]]) {
    const sig = LUGARES.find(([s]) => s > t0)?.[0] ?? Tfin + 1;
    const al = su(tr(t, t0, t0 + 0.15)) * (1 - su(tr(t, sig - 0.2, sig)));
    if (al > 0.01) { g.save(); g.textAlign = "center"; g.font = "800 64px Figtree"; g.globalAlpha *= al; g.shadowColor = "rgba(0,0,0,0.7)"; g.shadowBlur = 20; g.fillStyle = "#fff"; g.fillText(nombre, 540, 600); g.restore(); }
  }
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,190,225", 0.12);
  marca(g);
}
