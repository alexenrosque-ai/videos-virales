// Lo que comparten los planos: el ascensor, ella (con su vestido), la gente del ascensor, el aroma, los globos de
// «¿Qué perfume es ese?», el frasco de Delilah y la marca de agua de Rivera PARFUM. Producto nuevo: nada de Innata.
import * as k from "#kit";
import { mujer } from "./ella-socio.js";
import { cargarProducto, fotoProducto } from "#piezas/foto-producto.js";
import { existsSync, readFileSync } from "node:fs";
import { loadImage } from "@napi-rs/canvas";

// El frasco real (la foto que subió el socio, recortada): si está, frasco() dibuja ese en vez del dibujado.
const FOTO_URL = new URL("./fotos/frasco.png", import.meta.url);
const FOTO = existsSync(FOTO_URL) ? await cargarProducto(FOTO_URL) : null;

const { mez, azar } = k;
export const ROSA = "232,120,160", ORO = "236,196,140";

// El logo de Rivera PARFUM (el que subió el socio, recortado), arriba en el centro en todo el video, con su sombra.
// Si no está el recorte, la marca de agua de texto de antes, abajo.
const LOGO_URL = new URL("./fotos/logo-recorte.png", import.meta.url);
const LOGO = existsSync(LOGO_URL) ? await loadImage(readFileSync(LOGO_URL)) : null;
export function marca(g, al = 0.3) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  if (LOGO) {
    const w = 380, h = (w * LOGO.height) / LOGO.width, x = 540 - w / 2, y = 52;
    g.shadowColor = "rgba(0,0,0,0.75)"; g.shadowBlur = 18; g.shadowOffsetY = 4;
    g.drawImage(LOGO, x, y, w, h);
    g.restore(); return;
  }
  g.globalAlpha = al; g.textAlign = "center";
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

// Ella: la mujer de la imagen del socio, de perfil (mira a la izquierda): piel morena, pelo recogido, gafas de sol y
// vestido sin mangas blanco y negro estampado; (x, y) el centro de la cabeza. o.gafas (0..1, 1 por defecto), o.bajaGafas.
export function ella(g, t, x, y, esc, o = {}) {
  const oo = { gafas: 1, ...o, t };
  mujer(g, x, y, esc, { ...oo, capa: "cara" });
  const u = 620 * esc;
  g.save(); g.translate(x, y); g.scale(u, u);
  // el cuello, los hombros y los brazos (piel)
  const cg = g.createLinearGradient(-0.3, 0.25, 0.4, 1.2); cg.addColorStop(0, "#a5714d"); cg.addColorStop(1, "#5c3520");
  g.fillStyle = cg; g.beginPath(); g.moveTo(-0.1, 0.25); g.lineTo(0.1, 0.2); g.lineTo(0.16, 0.62); g.lineTo(-0.12, 0.66); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(-0.5, 1.7); g.bezierCurveTo(-0.52, 1.0, -0.38, 0.66, -0.12, 0.6);
  g.quadraticCurveTo(0.02, 0.7, 0.16, 0.58); g.bezierCurveTo(0.5, 0.64, 0.62, 1.0, 0.6, 1.7); g.closePath(); g.fill();
  g.fillStyle = "rgba(255,220,190,0.18)"; g.beginPath(); g.ellipse(-0.3, 0.78, 0.1, 0.035, -0.5, 0, Math.PI * 1.98); g.fill();
  // el vestido sin mangas: base clara con el estampado negro (filas de óvalos), ribete negro en el escote
  const vestido = () => { g.beginPath(); g.moveTo(-0.42, 1.7); g.bezierCurveTo(-0.44, 1.2, -0.36, 0.92, -0.24, 0.72);
    g.lineTo(-0.16, 0.64); g.quadraticCurveTo(0.02, 0.8, 0.14, 0.62); g.lineTo(0.3, 0.7); g.bezierCurveTo(0.46, 0.9, 0.52, 1.2, 0.52, 1.7); g.closePath(); };
  vestido(); g.fillStyle = "#f1ece4"; g.fill();
  g.save(); vestido(); g.clip();
  g.fillStyle = "#151313";
  for (let fila = 0; fila < 14; fila++) for (let col = 0; col < 14; col++) {
    const px = -0.5 + col * 0.085 + (fila % 2) * 0.042, py = 0.62 + fila * 0.08;
    g.beginPath(); g.ellipse(px, py, 0.026, 0.034, 0, 0, Math.PI * 1.98); g.fill();
    g.fillStyle = "#f1ece4"; g.beginPath(); g.ellipse(px, py + 0.004, 0.009, 0.018, 0, 0, Math.PI * 1.98); g.fill(); g.fillStyle = "#151313";
  }
  const sv = g.createLinearGradient(-0.4, 0.6, 0.6, 1.6); sv.addColorStop(0, "rgba(255,255,255,0.08)"); sv.addColorStop(1, "rgba(30,10,20,0.45)");
  g.fillStyle = sv; g.fillRect(-0.6, 0.5, 1.3, 1.3);
  g.restore();
  g.strokeStyle = "#151313"; g.lineWidth = 0.03; g.lineJoin = "round";
  g.beginPath(); g.moveTo(-0.24, 0.72); g.lineTo(-0.16, 0.64); g.quadraticCurveTo(0.02, 0.8, 0.14, 0.62); g.lineTo(0.3, 0.7); g.stroke();
  g.restore();
  mujer(g, x, y, esc, { ...oo, capa: "pelo" });
}

// La gente del ascensor (los de la imagen del socio), de perfil mirando a la derecha (hacia ella). tipo: "camiseta"
// (joven moreno, pelo corto rizado, gafas de sol, camiseta negra), "senor" (canoso, bigote, camisa a rayas celeste con
// bolígrafo en el bolsillo, celular en la mano), "puntos" (joven moreno, pelo corto rizado, gafas de sol, camisa negra de
// puntos blancos). (x, y): el centro de la cabeza; esc 1 = cabeza de ~260 px.
// o: inclina (0..1, se inclina hacia la derecha), huele (0..1, alza la nariz), mira (0..1: levanta la vista del celular),
// quita (0..1: se sube las gafas a la frente), sorpresa (0..1: cejas arriba y boca abierta).
const PIELES = { camiseta: ["#8f5d3e", "#5a3622"], puntos: ["#9a6545", "#603a25"], senor: ["#e2b590", "#a97650"] };
export function persona(g, t, x, y, esc, tipo, o = {}) {
  const { inclina = 0, huele = 0, mira = 0, quita = 0, sorpresa = 0 } = o;
  const [p1, p2] = PIELES[tipo];
  const joven = tipo !== "senor";
  g.save(); g.translate(x, y); g.scale(esc, esc);
  // el cuerpo
  g.save(); g.rotate(0.12 * inclina);
  g.fillStyle = p2; g.fillRect(-34, 90, 68, 90);
  const torso = () => { g.beginPath(); g.moveTo(-170, 900); g.bezierCurveTo(-180, 400, -130, 190, -20, 170); g.lineTo(60, 170);
    g.bezierCurveTo(170, 190, 200, 400, 190, 900); g.closePath(); };
  const ropa = { camiseta: ["#2a2a30", "#0e0e12"], puntos: ["#24242a", "#0c0c10"], senor: ["#dbe9f6", "#a9c3dc"] }[tipo];
  const rg = g.createLinearGradient(-150, 150, 150, 700); rg.addColorStop(0, ropa[0]); rg.addColorStop(1, ropa[1]);
  torso(); g.fillStyle = rg; g.fill();
  g.save(); torso(); g.clip();
  if (tipo === "puntos") { g.fillStyle = "rgba(245,242,236,0.9)"; for (let fy = 190; fy < 900; fy += 34) for (let fx = -180; fx < 200; fx += 34) { g.beginPath(); g.arc(fx + ((fy / 34) % 2) * 17, fy, 5, 0, Math.PI * 1.98); g.fill(); } }
  if (tipo === "senor") { g.strokeStyle = "rgba(90,140,200,0.55)"; g.lineWidth = 5; for (let fx = -200; fx < 220; fx += 22) { g.beginPath(); g.moveTo(fx, 160); g.lineTo(fx + 10, 900); g.stroke(); } }
  if (tipo === "camiseta") { g.strokeStyle = "rgba(255,255,255,0.08)"; g.lineWidth = 10; g.beginPath(); g.moveTo(-120, 320); g.quadraticCurveTo(0, 360, 150, 300); g.stroke(); }
  g.restore();
  if (tipo === "camiseta") { // el cuello en V
    g.fillStyle = p2; g.beginPath(); g.moveTo(-10, 168); g.lineTo(62, 170); g.lineTo(30, 250); g.closePath(); g.fill(); }
  if (tipo === "puntos" || tipo === "senor") { // el cuello de la camisa y los botones
    g.fillStyle = tipo === "senor" ? "#eef5fc" : "#1a1a1f"; g.beginPath(); g.moveTo(-14, 166); g.lineTo(30, 175); g.lineTo(4, 230); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(30, 175); g.lineTo(72, 168); g.lineTo(60, 225); g.closePath(); g.fill();
    g.fillStyle = tipo === "senor" ? "#ffffff" : "#e8e4de"; for (const by of [260, 340, 420, 500]) { g.beginPath(); g.arc(42, by, 6, 0, Math.PI * 1.98); g.fill(); }
  }
  if (tipo === "senor") { // el bolsillo con su bolígrafo
    g.strokeStyle = "rgba(80,110,150,0.6)"; g.lineWidth = 4; k.redondo(g, 70, 300, 70, 80, 6); g.stroke();
    g.fillStyle = "#3b4a63"; g.fillRect(96, 270, 9, 50); g.fillStyle = "#c9ccd2"; g.fillRect(96, 266, 9, 10);
    // la mano con el celular, delante del pecho
    const sube = mira;
    g.save(); g.translate(120, mez(330, 360, sube)); g.rotate(mez(-0.5, 0.2, sube));
    g.fillStyle = "#1a1d24"; k.redondo(g, -36, -70, 72, 130, 12); g.fill();
    g.fillStyle = `rgba(120,190,255,${0.8 - 0.5 * sube})`; k.redondo(g, -28, -60, 56, 108, 8); g.fill();
    g.fillStyle = p1; k.redondo(g, -46, 20, 92, 60, 26); g.fill();
    g.restore();
  }
  if (tipo === "camiseta") { // el brazo con la botella verde
    g.fillStyle = p2; k.redondo(g, 40, 230, 66, 250, 30); g.fill();
    g.fillStyle = "rgba(60,170,90,0.85)"; k.redondo(g, 50, 470, 48, 120, 14); g.fill();
    g.fillStyle = "#e9f2ea"; g.fillRect(62, 452, 24, 22);
    g.fillStyle = p1; k.redondo(g, 36, 480, 76, 50, 22); g.fill();
  }
  g.restore();
  // la cabeza
  g.save(); g.translate(20 * inclina, 0); g.rotate(0.22 * inclina - 0.16 * huele + (tipo === "senor" ? 0.32 * (1 - mira) : 0));
  const cara = g.createLinearGradient(-130, -130, 130, 130); cara.addColorStop(0, p1); cara.addColorStop(1, p2);
  g.fillStyle = cara; g.beginPath();
  g.moveTo(-110, -40); g.bezierCurveTo(-110, -140, -20, -150, 50, -125);
  g.bezierCurveTo(100, -100, 118, -40, 122, 0);
  g.bezierCurveTo(150, 30, 150, 44, 124, 52);
  g.bezierCurveTo(124, 70, 120, 90, 104, 104);
  g.bezierCurveTo(90, 135, 40, 145, 0, 130);
  g.bezierCurveTo(-60, 120, -110, 70, -110, -40); g.closePath(); g.fill();
  g.fillStyle = p2; g.beginPath(); g.ellipse(-30, 10, 22, 34, 0, 0, Math.PI * 1.98); g.fill();
  // el ojo, la ceja
  g.strokeStyle = "#1c100b"; g.lineWidth = 7; g.lineCap = "round";
  if (huele > 0.5) { g.beginPath(); g.arc(78, -10, 16, 0.2, Math.PI - 0.2); g.stroke(); }
  else { g.fillStyle = "#1c100b"; g.beginPath(); g.ellipse(80, -12, 9, 12 + 4 * sorpresa, 0, 0, Math.PI * 1.98); g.fill(); }
  g.strokeStyle = tipo === "senor" ? "#9b948e" : "#1c100b";
  g.beginPath(); g.moveTo(56, -44 - 16 * sorpresa); g.quadraticCurveTo(80, -56 - 18 * sorpresa, 104, -44 - 12 * sorpresa); g.stroke();
  // la boca (y el bigote del señor)
  g.strokeStyle = "#3a1a14";
  if (sorpresa > 0.3) { g.fillStyle = "#4a1c18"; g.beginPath(); g.ellipse(108, 88, 8, 10 * sorpresa, 0, 0, Math.PI * 1.98); g.fill(); }
  else { g.beginPath(); g.moveTo(98, 86); g.quadraticCurveTo(108, 90, 116, 82); g.stroke(); }
  if (tipo === "senor") { g.fillStyle = "#57514c"; g.beginPath(); g.moveTo(84, 64); g.quadraticCurveTo(110, 56, 130, 66); g.quadraticCurveTo(122, 80, 104, 76); g.quadraticCurveTo(90, 78, 84, 64); g.fill(); }
  // el pelo
  if (joven) { // corto y rizado, rapado a los lados
    g.fillStyle = "rgba(20,12,8,0.55)"; g.beginPath(); g.moveTo(-108, 20); g.bezierCurveTo(-118, -80, -60, -110, 0, -112); g.lineTo(-40, -40); g.bezierCurveTo(-60, -10, -80, 10, -108, 20); g.fill();
    g.fillStyle = "#140b07";
    for (let i = 0; i < 13; i++) { const a = -2.9 + i * 0.16; g.beginPath(); g.arc(-10 + Math.cos(a) * 112, -30 + Math.sin(a) * 110, 30, 0, Math.PI * 1.98); g.fill(); }
    g.beginPath(); g.ellipse(-10, -100, 100, 48, -0.1, 0, Math.PI * 1.98); g.fill();
    g.strokeStyle = "rgba(120,90,70,0.45)"; g.lineWidth = 3;
    for (let i = 0; i < 10; i++) { const a = -2.8 + i * 0.18; g.beginPath(); g.arc(-10 + Math.cos(a) * 108, -34 + Math.sin(a) * 104, 12, 3.6, 5.4); g.stroke(); }
    // las gafas de sol (quita: se las sube a la frente)
    g.save(); g.translate(-6 * quita, -64 * quita); g.rotate(-0.12 * quita);
    g.strokeStyle = "#0a0808"; g.lineWidth = 8; g.beginPath(); g.moveTo(60, -16); g.lineTo(-24, -8); g.stroke();
    const lg = g.createLinearGradient(60, -40, 110, 10); lg.addColorStop(0, "#3a302e"); lg.addColorStop(1, "#060404");
    g.fillStyle = lg; g.beginPath(); g.ellipse(86, -10, 30, 22, 0, 0, Math.PI * 1.98); g.fill();
    g.fillStyle = "rgba(255,255,255,0.4)"; g.beginPath(); g.ellipse(76, -20, 10, 4, -0.5, 0, Math.PI * 1.98); g.fill();
    g.restore();
  } else { // canoso, peinado hacia atrás
    const hg = g.createLinearGradient(-110, -150, 80, -40); hg.addColorStop(0, "#9a948f"); hg.addColorStop(1, "#d8d3ce");
    g.fillStyle = hg; g.beginPath(); g.moveTo(-114, 30); g.bezierCurveTo(-130, -110, -40, -170, 50, -146);
    g.bezierCurveTo(100, -132, 116, -96, 104, -70); g.bezierCurveTo(60, -100, 0, -96, -50, -50); g.bezierCurveTo(-70, -20, -80, 20, -114, 30); g.fill();
    g.strokeStyle = "rgba(90,85,80,0.5)"; g.lineWidth = 4;
    for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(90 - i * 10, -110 + i * 4); g.quadraticCurveTo(0, -150 + i * 12, -90, -60 + i * 14); g.stroke(); }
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
