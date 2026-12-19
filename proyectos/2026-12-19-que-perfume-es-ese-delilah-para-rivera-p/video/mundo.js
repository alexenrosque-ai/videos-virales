// Lo que comparten los planos: el ascensor, ella (con su vestido), la gente del ascensor, el aroma, los globos de
// «¿Qué perfume es ese?», el frasco de Delilah y la marca de agua de Rivera PARFUM. Producto nuevo: nada de Innata.
import * as k from "#kit";
import { chica } from "#piezas/chica-perfil.js";
import { cargarProducto, fotoProducto } from "#piezas/foto-producto.js";
import { existsSync } from "node:fs";

// El frasco real (la foto que subió el socio, recortada): si está, frasco() dibuja ese en vez del dibujado.
const FOTO_URL = new URL("./fotos/frasco.png", import.meta.url);
const FOTO = existsSync(FOTO_URL) ? await cargarProducto(FOTO_URL) : null;

const { mez, azar } = k;
export const ROSA = "232,120,160", ORO = "236,196,140";

// La marca de agua: «Rivera PARFUM», semitransparente, abajo en el centro.
export function marca(g, al = 0.3) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = al; g.textAlign = "center";
  g.shadowColor = "rgba(0,0,0,0.4)"; g.shadowBlur = 6;
  g.fillStyle = "#fff4ea"; g.font = "italic 400 54px 'Instrument Serif', Georgia, serif"; g.fillText("Rivera", 540, 1580);
  g.font = "700 22px Figtree"; g.fillText("P A R F U M", 540, 1612);
  g.restore();
}

// El ascensor por dentro, de frente: paneles de acero cepillado, la luz cálida del techo, el pasamanos, el piso y, arriba,
// el indicador del piso (piso: el número; sube: 0..1 la flecha encendida; golpe: 0..1 el número que acaba de cambiar).
const azA = azar(11);
const RAYAS = Array.from({ length: 140 }, () => ({ x: azA() * 1080, y: azA() * 1500, l: 60 + azA() * 240, a: 0.03 + azA() * 0.05 }));
export function ascensor(g, t, piso = 1, { sube = 1, golpe = 0 } = {}) {
  const bg = g.createLinearGradient(0, 0, 1080, 0);
  bg.addColorStop(0, "#5d5552"); bg.addColorStop(0.5, "#8d837c"); bg.addColorStop(1, "#4f4845");
  g.fillStyle = bg; g.fillRect(-1500, -400, 3300, 2900);
  // los paneles y su veta
  g.strokeStyle = "rgba(30,24,22,0.55)"; g.lineWidth = 6;
  for (const x of [-1080, -720, -360, 0, 360, 720, 1080, 1440]) { g.beginPath(); g.moveTo(x, 640); g.lineTo(x, 1700); g.stroke(); }
  for (const r of RAYAS) { g.strokeStyle = `rgba(255,255,255,${r.a})`; g.lineWidth = 2; g.beginPath(); g.moveTo(r.x, 640 + r.y * 0.7); g.lineTo(r.x, 640 + r.y * 0.7 + r.l); g.stroke(); }
  // el techo con su luz
  g.fillStyle = "#2b2422"; g.fillRect(-1500, -400, 3300, 1020);
  const lt = g.createLinearGradient(0, 560, 0, 640); lt.addColorStop(0, "#fff3dc"); lt.addColorStop(1, "#e8c99c");
  g.fillStyle = lt; g.fillRect(-1500, 586, 3300, 40);
  const cono = g.createLinearGradient(0, 620, 0, 1500); cono.addColorStop(0, "rgba(255,226,180,0.35)"); cono.addColorStop(1, "rgba(255,226,180,0)");
  g.fillStyle = cono; g.fillRect(-1500, 620, 3300, 900);
  // el pasamanos
  g.fillStyle = "#c9c0b6"; k.redondo(g, -1500, 1290, 3300, 22, 11); g.fill();
  g.fillStyle = "rgba(255,255,255,0.5)"; g.fillRect(-1500, 1293, 3300, 5);
  // el piso
  const pg = g.createLinearGradient(0, 1700, 0, 2000); pg.addColorStop(0, "#2a2220"); pg.addColorStop(1, "#140f0e");
  g.fillStyle = pg; g.fillRect(-1500, 1700, 3300, 1000);
  // el indicador del piso (en el techo, centrado)
  if (piso != null) indicador(g, 540, 690, piso, sube, golpe);
}
export function indicador(g, x, y, piso, sube = 1, golpe = 0) {
  g.save(); g.translate(x, y); const s = 1 + 0.15 * golpe; g.scale(s, s);
  g.fillStyle = "#0d0908"; k.redondo(g, -120, -52, 240, 104, 18); g.fill();
  g.strokeStyle = "#b8aa98"; g.lineWidth = 5; g.stroke();
  g.fillStyle = `rgba(255,120,60,${0.35 + 0.65 * sube})`; g.beginPath(); g.moveTo(-80, 16); g.lineTo(-50, -24); g.lineTo(-20, 16); g.closePath(); g.fill();
  g.font = "800 82px Figtree"; g.textAlign = "center"; g.textBaseline = "middle";
  g.shadowColor = "rgba(255,110,50,0.9)"; g.shadowBlur = 20 + 30 * golpe; g.fillStyle = "#ff8a4c"; g.fillText(String(piso), 45, 4);
  g.restore();
}

// Ella: la chica de perfil (mira a la izquierda) con hombros y un vestido rosa; (x, y) el centro de la cabeza.
export function ella(g, t, x, y, esc, o = {}) {
  chica(g, x, y, esc, { ...o, t, capa: "cara" });
  const u = 620 * esc;
  g.save(); g.translate(x, y); g.scale(u, u);
  // el cuello sale de la cara; los hombros y el vestido
  const cg = g.createLinearGradient(-0.2, 0.25, 0.2, 0.6); cg.addColorStop(0, "#f2c9ac"); cg.addColorStop(1, "#c98e6e");
  g.fillStyle = cg; g.beginPath(); g.moveTo(-0.1, 0.25); g.lineTo(0.1, 0.2); g.lineTo(0.16, 0.62); g.lineTo(-0.12, 0.66); g.closePath(); g.fill();
  const vg = g.createLinearGradient(-0.5, 0.6, 0.5, 1.6); vg.addColorStop(0, "#d8507f"); vg.addColorStop(1, "#7c1f44");
  g.fillStyle = vg; g.beginPath();
  g.moveTo(-0.5, 1.7); g.bezierCurveTo(-0.52, 1.0, -0.38, 0.66, -0.12, 0.6);
  g.quadraticCurveTo(0.02, 0.7, 0.16, 0.58); g.bezierCurveTo(0.5, 0.64, 0.62, 1.0, 0.6, 1.7); g.closePath(); g.fill();
  g.strokeStyle = "rgba(255,200,220,0.35)"; g.lineWidth = 0.012; g.beginPath(); g.moveTo(-0.12, 0.6); g.quadraticCurveTo(0.02, 0.7, 0.16, 0.58); g.stroke();
  g.restore();
  chica(g, x, y, esc, { ...o, t, capa: "pelo" });
}

// La gente del ascensor, de perfil mirando a la derecha (hacia ella). tipo: "senora" (pelo corto canoso, bolsas de
// compras), "senor" (calvo con canas a los lados, saco y corbata, celular en la mano), "chica" (cola de caballo,
// audífonos grandes). (x, y): el centro de la cabeza; esc 1 = cabeza de ~260 px.
// o: inclina (0..1, se inclina hacia la derecha), huele (0..1, cierra los ojos y alza la nariz), mira (0..1: levanta la
// vista del celular), quita (0..1: se quita los audífonos), sorpresa (0..1: cejas arriba y boca abierta).
const PIELES = { senora: ["#e9b996", "#b97f5d"], senor: ["#d9a07a", "#9a6444"], chica: ["#a8714f", "#6e4430"] };
export function persona(g, t, x, y, esc, tipo, o = {}) {
  const { inclina = 0, huele = 0, mira = 0, quita = 0, sorpresa = 0 } = o;
  const [p1, p2] = PIELES[tipo];
  g.save(); g.translate(x, y); g.scale(esc, esc);
  // el cuerpo (no se inclina tanto como la cabeza)
  g.save(); g.rotate(0.12 * inclina);
  const ropa = { senora: ["#7f9a6e", "#465a3c"], senor: ["#2e3442", "#151a24"], chica: ["#f2b33d", "#b5781a"] }[tipo];
  const rg = g.createLinearGradient(-150, 150, 150, 700); rg.addColorStop(0, ropa[0]); rg.addColorStop(1, ropa[1]);
  g.fillStyle = p2; g.fillRect(-34, 90, 68, 90);
  g.fillStyle = rg; g.beginPath(); g.moveTo(-170, 900); g.bezierCurveTo(-180, 400, -130, 190, -20, 170); g.lineTo(60, 170);
  g.bezierCurveTo(170, 190, 200, 400, 190, 900); g.closePath(); g.fill();
  if (tipo === "senor") { // camisa y corbata
    g.fillStyle = "#f1eee8"; g.beginPath(); g.moveTo(0, 170); g.lineTo(70, 172); g.lineTo(56, 330); g.closePath(); g.fill();
    g.fillStyle = "#a3283a"; g.beginPath(); g.moveTo(30, 180); g.lineTo(54, 182); g.lineTo(62, 330); g.lineTo(42, 360); g.lineTo(24, 330); g.closePath(); g.fill();
  }
  if (tipo === "senora") { // el brazo con las bolsas de compras
    g.fillStyle = ropa[1]; k.redondo(g, 30, 220, 70, 260, 34); g.fill();
    for (const [bx, c, h] of [[40, "#e8d2a8", 230], [110, "#c8455e", 200]]) {
      g.fillStyle = c; k.redondo(g, bx, 470, 120, h, 10); g.fill();
      g.strokeStyle = "rgba(60,30,20,0.8)"; g.lineWidth = 7; g.beginPath(); g.arc(bx + 60, 478, 34, Math.PI, 0); g.stroke();
    }
  }
  if (tipo === "senor") { // la mano con el celular, delante del pecho
    const sube = mira;
    g.save(); g.translate(120, mez(330, 360, sube)); g.rotate(mez(-0.5, 0.2, sube));
    g.fillStyle = "#1a1d24"; k.redondo(g, -36, -70, 72, 130, 12); g.fill();
    g.fillStyle = `rgba(120,190,255,${0.8 - 0.5 * sube})`; k.redondo(g, -28, -60, 56, 108, 8); g.fill();
    g.fillStyle = p1; k.redondo(g, -46, 20, 92, 60, 26); g.fill();
    g.restore();
  }
  g.restore();
  // la cabeza: se inclina hacia ella; al oler, alza la nariz
  g.save(); g.translate(20 * inclina, 0); g.rotate(0.22 * inclina - 0.16 * huele + (tipo === "senor" ? 0.32 * (1 - mira) : 0));
  // pelo de atrás
  if (tipo === "chica") { g.fillStyle = "#1c120d"; g.beginPath(); g.ellipse(-120, 40, 60, 150, 0.5 + 0.08 * Math.sin(t * 3), 0, Math.PI * 1.98); g.fill(); }
  const cara = g.createLinearGradient(-130, -130, 130, 130); cara.addColorStop(0, p1); cara.addColorStop(1, p2);
  g.fillStyle = cara; g.beginPath();
  g.moveTo(-110, -40); g.bezierCurveTo(-110, -140, -20, -150, 50, -125);
  g.bezierCurveTo(100, -100, 118, -40, 122, 0);               // la frente
  g.bezierCurveTo(150, 30, 150, 44, 124, 52);                // la nariz
  g.bezierCurveTo(124, 70, 120, 90, 104, 104);               // la boca
  g.bezierCurveTo(90, 135, 40, 145, 0, 130);                 // la barbilla
  g.bezierCurveTo(-60, 120, -110, 70, -110, -40); g.closePath(); g.fill();
  // la oreja
  g.fillStyle = p2; g.beginPath(); g.ellipse(-30, 10, 22, 34, 0, 0, Math.PI * 1.98); g.fill();
  // el ojo (cerrado si huele), la ceja (arriba si sorpresa)
  g.strokeStyle = "#2a1a14"; g.lineWidth = 7; g.lineCap = "round";
  if (huele > 0.5) { g.beginPath(); g.arc(78, -10, 16, 0.2, Math.PI - 0.2); g.stroke(); }
  else { g.fillStyle = "#2a1a14"; g.beginPath(); g.ellipse(80, -12, 9, 12 + 4 * sorpresa, 0, 0, Math.PI * 1.98); g.fill(); }
  g.beginPath(); g.moveTo(56, -44 - 16 * sorpresa); g.quadraticCurveTo(80, -56 - 18 * sorpresa, 104, -44 - 12 * sorpresa); g.stroke();
  // la boca
  if (sorpresa > 0.3) { g.fillStyle = "#5a2420"; g.beginPath(); g.ellipse(108, 86, 8, 10 * sorpresa, 0, 0, Math.PI * 1.98); g.fill(); }
  else { g.beginPath(); g.moveTo(98, 84); g.lineTo(114, 82); g.stroke(); }
  // el pelo
  if (tipo === "senora") {
    g.fillStyle = "#cfc6c0"; g.beginPath(); g.moveTo(-118, 40); g.bezierCurveTo(-150, -120, -40, -190, 60, -150);
    g.bezierCurveTo(110, -130, 120, -80, 100, -70); g.bezierCurveTo(40, -110, -20, -90, -60, -40); g.bezierCurveTo(-80, 0, -80, 30, -118, 40); g.fill();
    for (let i = 0; i < 8; i++) { g.fillStyle = "#e3ddd8"; g.beginPath(); g.arc(-90 + i * 22, -110 - 20 * Math.sin(i), 24, 0, Math.PI * 1.98); g.fill(); }
    g.strokeStyle = "#8a6a3a"; g.lineWidth = 4; g.beginPath(); g.ellipse(84, -12, 22, 18, 0, 0, Math.PI * 1.98); g.stroke(); // gafas
  }
  if (tipo === "senor") {
    g.fillStyle = "#8d8782"; g.beginPath(); g.moveTo(-112, 30); g.bezierCurveTo(-120, -60, -90, -90, -60, -86); g.lineTo(-50, -30); g.bezierCurveTo(-70, -10, -80, 20, -112, 30); g.fill();
    g.fillStyle = "rgba(255,255,255,0.25)"; g.beginPath(); g.ellipse(0, -120, 50, 14, -0.2, 0, Math.PI * 1.98); g.fill();
  }
  if (tipo === "chica") {
    g.fillStyle = "#1c120d"; g.beginPath(); g.moveTo(-116, 30); g.bezierCurveTo(-140, -130, -10, -190, 80, -140);
    g.bezierCurveTo(120, -110, 118, -70, 100, -60); g.bezierCurveTo(40, -100, -40, -80, -70, -30); g.closePath(); g.fill();
    // los audífonos: diadema y orejeras; al quitárselos, bajan al cuello
    const q = quita;
    g.save(); g.translate(0, 150 * q); g.rotate(-0.2 * q);
    g.strokeStyle = "#e8e2dc"; g.lineWidth = 16; g.beginPath(); g.arc(-20, 0, 130, Math.PI * 1.05, Math.PI * 1.95); g.stroke();
    g.fillStyle = "#f4efe9"; k.redondo(g, -62, -26, 64, 84, 24); g.fill();
    g.fillStyle = "#ff6fa8"; k.redondo(g, -56, -18, 52, 68, 20); g.fill();
    g.restore();
  }
  g.restore();
  g.restore();
}

// El aroma del perfume: cintas suaves rosas y doradas que salen de (x, y) y se van hacia la izquierda (dir -1) o la
// derecha, ondulando. al (0..1); largo: hasta dónde llegan.
const CINTAS = Array.from({ length: 7 }, (_, i) => ({ f: i * 0.9, a: 40 + i * 14, dy: (i - 3) * 30, c: i % 2 ? ROSA : ORO, w: 8 + (i % 3) * 5 }));
export function aroma(g, t, x, y, al = 1, largo = 600, dir = -1) {
  if (al <= 0.01) return;
  g.save(); g.globalCompositeOperation = "screen"; g.lineCap = "round";
  for (const c of CINTAS) {
    g.beginPath();
    for (let s = 0; s <= 1.0001; s += 0.04) {
      const px = x + dir * s * largo, py = y + c.dy * s + c.a * s * Math.sin(s * 7 - t * 2.2 + c.f);
      s === 0 ? g.moveTo(px, py) : g.lineTo(px, py);
    }
    const gr = g.createLinearGradient(x, y, x + dir * largo, y); gr.addColorStop(0, `rgba(${c.c},${0.28 * al})`); gr.addColorStop(1, `rgba(${c.c},0)`);
    g.strokeStyle = gr; g.lineWidth = c.w; g.stroke();
  }
  // motitas que flotan
  for (let i = 0; i < 16; i++) {
    const s = ((t * 0.35 + i / 16) % 1), px = x + dir * s * largo, py = y - 60 + (i % 5) * 30 + 40 * Math.sin(t * 2 + i);
    g.fillStyle = `rgba(${i % 2 ? ROSA : ORO},${0.7 * al * (1 - s)})`; g.beginPath(); g.arc(px, py, 5 + (i % 3) * 3, 0, Math.PI * 1.98); g.fill();
  }
  g.restore();
}

// Un globo de diálogo blanco con su texto, que sale con un rebote (s: escala 0..1), con la colita hacia (cx, cy).
export function globo(g, x, y, txt, s = 1, cola = [0, 1], tam = 46) {
  if (s <= 0.01) return;
  g.save(); g.translate(x, y); g.scale(s, s);
  g.font = `800 ${tam}px Figtree`; const w = g.measureText(txt).width + 70, h = tam + 50;
  g.shadowColor = "rgba(0,0,0,0.4)"; g.shadowBlur = 24; g.shadowOffsetY = 10;
  g.fillStyle = "#fffaf6"; k.redondo(g, -w / 2, -h / 2, w, h, h / 2); g.fill();
  g.beginPath(); g.moveTo(cola[0] * w * 0.3 - 20, h / 2 - 4); g.lineTo(cola[0] * w * 0.3 + 30 * cola[0], h / 2 + 34); g.lineTo(cola[0] * w * 0.3 + 20, h / 2 - 4); g.fill();
  g.shadowColor = "rgba(0,0,0,0)";
  g.fillStyle = "#2b1621"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 0, 2);
  g.restore();
}

// El frasco de Delilah: vidrio rosa facetado, cuello dorado y tapa en forma de flor, con su etiqueta «Delilah».
// (x, y): el centro del frasco; esc 1 = ~520 px de alto; spray (0..1): la nube que sale de la boquilla.
export function frasco(g, x, y, esc = 1, { ang = 0, brillo = 0, spray = 0, t = 0, dir = -1 } = {}) {
  if (FOTO) {
    // el de la foto: base donde estaba la del dibujado, del mismo alto (de la flor a la base)
    fotoProducto(g, FOTO, x, y + 190 * esc, 470 * esc, { t, ang, destello: brillo > 0.01 ? Math.min(0.99, brillo) : 0, brillo: brillo > 0.01 ? "255,210,225" : null, brilloAl: 0.5 * brillo });
    if (spray > 0.01) {
      g.save(); g.globalCompositeOperation = "lighter";
      for (let i = 0; i < 40; i++) { const s2 = (i / 40), px = x + dir * (70 * esc + s2 * 420 * esc), py = y - 230 * esc + (Math.sin(i * 12.9) * 0.5) * s2 * 220 * esc;
        g.fillStyle = `rgba(255,220,235,${0.5 * spray * (1 - s2)})`; g.beginPath(); g.arc(px, py, (6 + 20 * s2) * esc, 0, Math.PI * 1.98); g.fill(); }
      g.restore();
    }
    return;
  }
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(esc, esc);
  // la sombra
  g.fillStyle = "rgba(0,0,0,0.3)"; g.beginPath(); g.ellipse(0, 200, 170, 26, 0, 0, Math.PI * 1.98); g.fill();
  // el cuerpo: facetas verticales
  const W = 160, top = -60, bot = 190;
  const caras = 7;
  for (let i = 0; i < caras; i++) {
    const a0 = -W + (2 * W * i) / caras, a1 = -W + (2 * W * (i + 1)) / caras, luzC = 0.55 + 0.45 * Math.sin((i / (caras - 1)) * Math.PI);
    g.fillStyle = `rgb(${Math.round(mez(150, 248, luzC))},${Math.round(mez(60, 170, luzC))},${Math.round(mez(95, 200, luzC))})`;
    k.redondo(g, a0, top, a1 - a0 + 1, bot - top, i === 0 || i === caras - 1 ? 30 : 2); g.fill();
  }
  g.strokeStyle = "rgba(255,230,240,0.45)"; g.lineWidth = 3;
  for (let i = 1; i < caras; i++) { const a = -W + (2 * W * i) / caras; g.beginPath(); g.moveTo(a, top + 10); g.lineTo(a, bot - 10); g.stroke(); }
  // el líquido y su reflejo
  g.fillStyle = "rgba(255,200,215,0.25)"; k.redondo(g, -W + 14, top + 60, 2 * W - 28, bot - top - 74, 20); g.fill();
  g.fillStyle = "rgba(255,255,255,0.55)"; k.redondo(g, -W + 26, top + 18, 18, bot - top - 50, 9); g.fill();
  // la etiqueta
  g.fillStyle = "rgba(255,245,238,0.92)"; k.redondo(g, -100, 30, 200, 78, 10); g.fill();
  g.strokeStyle = `rgb(${ORO})`; g.lineWidth = 3; k.redondo(g, -94, 36, 188, 66, 8); g.stroke();
  g.fillStyle = "#7c1f44"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = "italic 400 52px 'Instrument Serif', Georgia, serif"; g.fillText("Delilah", 0, 70);
  // el cuello dorado
  const og = g.createLinearGradient(-60, 0, 60, 0); og.addColorStop(0, "#b48a4a"); og.addColorStop(0.5, "#f6dca8"); og.addColorStop(1, "#a07636");
  g.fillStyle = og; k.redondo(g, -54, top - 40, 108, 46, 8); g.fill();
  // la tapa: una flor de pétalos rosa nacarado
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    g.save(); g.translate(0, top - 120); g.rotate(a);
    const pg = g.createLinearGradient(0, 0, 0, -90); pg.addColorStop(0, "#f7c9d6"); pg.addColorStop(1, "#d77b9c");
    g.fillStyle = pg; g.beginPath(); g.ellipse(0, -42, 34, 52, 0, 0, Math.PI * 1.98); g.fill(); g.restore();
  }
  g.fillStyle = "#f6dca8"; g.beginPath(); g.arc(0, top - 120, 22, 0, Math.PI * 1.98); g.fill();
  g.restore();
  if (brillo > 0.01) k.brillo(g, x + 60 * esc, y - 40 * esc, 260 * esc, "blanca", 0.5 * brillo);
  if (spray > 0.01) {
    g.save(); g.globalCompositeOperation = "lighter";
    for (let i = 0; i < 40; i++) { const s = (i / 40), px = x + dir * (70 * esc + s * 420 * esc), py = y - 190 * esc + (Math.sin(i * 12.9) * 0.5) * s * 220 * esc;
      g.fillStyle = `rgba(255,220,235,${0.5 * spray * (1 - s)})`; g.beginPath(); g.arc(px, py, (6 + 20 * s) * esc, 0, Math.PI * 1.98); g.fill(); }
    g.restore();
  }
}

// La sombra suave detrás del subtítulo.
export function velo(g, al = 0.45) {
  if (al <= 0.01) return;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const vg = g.createLinearGradient(0, 180, 0, 660);
  vg.addColorStop(0, `rgba(14,6,10,${al})`); vg.addColorStop(0.6, `rgba(14,6,10,${al * 0.7})`); vg.addColorStop(1, "rgba(14,6,10,0)");
  g.fillStyle = vg; g.fillRect(0, 160, 1080, 520); g.restore();
}

// Un reloj de pared redondo: (h) la hora en horas (7 = las 7); al pasar el tiempo, las agujas giran.
export function reloj(g, x, y, r, h, al = 1) {
  if (al <= 0.01) return;
  g.save(); g.globalAlpha *= al; g.translate(x, y);
  g.shadowColor = "rgba(0,0,0,0.35)"; g.shadowBlur = 20; g.shadowOffsetY = 8;
  g.fillStyle = "#f6efe6"; g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 1.98); g.fill();
  g.shadowColor = "rgba(0,0,0,0)";
  g.strokeStyle = `rgb(${ORO})`; g.lineWidth = r * 0.09; g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 1.98); g.stroke();
  g.strokeStyle = "#5a3a40"; g.lineWidth = r * 0.04; g.lineCap = "round";
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; g.beginPath(); g.moveTo(Math.sin(a) * r * 0.78, -Math.cos(a) * r * 0.78); g.lineTo(Math.sin(a) * r * 0.88, -Math.cos(a) * r * 0.88); g.stroke(); }
  const ah = (h / 12) * Math.PI * 2, am = (h % 1) * Math.PI * 2;
  g.lineWidth = r * 0.08; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.sin(ah) * r * 0.5, -Math.cos(ah) * r * 0.5); g.stroke();
  g.lineWidth = r * 0.05; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.sin(am) * r * 0.75, -Math.cos(am) * r * 0.75); g.stroke();
  g.fillStyle = "#7c1f44"; g.beginPath(); g.arc(0, 0, r * 0.07, 0, Math.PI * 1.98); g.fill();
  g.restore();
}
