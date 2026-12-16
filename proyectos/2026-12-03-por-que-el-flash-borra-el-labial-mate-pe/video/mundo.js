// (Base tomada del día 2, «¿Por qué el gloss brilla y el labial mate no?»: los mismos labios gigantes, mate y gloss.)
// Lo que comparten los planos: los labios gigantes (gloss a un lado, mate al otro), la piel de alrededor, el velo
// del subtítulo y la marca de agua de Innata.
import * as k from "#kit";
import { loadImage } from "@napi-rs/canvas";
import { fileURLToPath } from "node:url";

const { mez, azar } = k;

// El velo oscuro detrás del subtítulo.
export function velo(g, al = 0.45) {
  if (al <= 0.01) return;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const gr = g.createLinearGradient(0, 220, 0, 620);
  gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(0.3, `rgba(20,6,12,${al})`); gr.addColorStop(0.7, `rgba(20,6,12,${al})`); gr.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = gr; g.fillRect(0, 220, 1080, 400);
  g.restore();
}

// La marca de agua: el logo de Innata (SVG del creador, colores dentro del archivo), abajo en el centro, al 32 %.
const LOGO = await loadImage(fileURLToPath(new URL("./marca-innata.svg", import.meta.url)));
const REC = { x: 262, y: 458, w: 556, h: 162 };
export function marca(g, al = 0.32) {
  const w = 260, h = (w * REC.h) / REC.w, x = 540 - w / 2, y = 1490;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = al; g.globalCompositeOperation = "source-over";
  g.shadowColor = "rgba(0,0,0,0.35)"; g.shadowBlur = 6;
  g.drawImage(LOGO, REC.x, REC.y, REC.w, REC.h, x, y, w, h);
  g.restore();
}
export { LOGO, REC };

// ---------- Los labios gigantes ----------
// Centrados en (CX, CY); de comisura a comisura, 2 × MW. El labio de arriba sube hasta CY - 215, el de abajo baja a CY + 250.
export const CX = 540, CY = 1080, MW = 470;

function arriba(g, s = 1) {
  g.moveTo(CX - MW, 0 + CY);
  g.bezierCurveTo(CX - MW * 0.72, CY - 70 * s, CX - 260, CY - 205 * s, CX - 120, CY - 212 * s);
  g.bezierCurveTo(CX - 60, CY - 216 * s, CX - 30, CY - 168 * s, CX, CY - 160 * s);
  g.bezierCurveTo(CX + 30, CY - 168 * s, CX + 60, CY - 216 * s, CX + 120, CY - 212 * s);
  g.bezierCurveTo(CX + 260, CY - 205 * s, CX + MW * 0.72, CY - 70 * s, CX + MW, CY);
}
// la línea de la boca, de derecha a izquierda
function boca(g) {
  g.bezierCurveTo(CX + 300, CY + 18, CX + 120, CY + 8, CX + 40, CY + 22);
  g.bezierCurveTo(CX + 15, CY + 28, CX - 15, CY + 28, CX - 40, CY + 22);
  g.bezierCurveTo(CX - 120, CY + 8, CX - 300, CY + 18, CX - MW, CY);
}
function caminoArriba(g, s) { g.beginPath(); arriba(g, s); boca(g); g.closePath(); }
function caminoAbajo(g, s) {
  g.beginPath(); g.moveTo(CX - MW, CY);
  g.bezierCurveTo(CX - 300, CY + 18, CX - 120, CY + 8, CX - 40, CY + 22);
  g.bezierCurveTo(CX - 15, CY + 28, CX + 15, CY + 28, CX + 40, CY + 22);
  g.bezierCurveTo(CX + 120, CY + 8, CX + 300, CY + 18, CX + MW, CY);
  g.bezierCurveTo(CX + MW * 0.75, CY + 120 * s, CX + 280, CY + 252 * s, CX, CY + 255 * s);
  g.bezierCurveTo(CX - 280, CY + 252 * s, CX - MW * 0.75, CY + 120 * s, CX - MW, CY);
  g.closePath();
}

// las arrugas verticales de los labios (lo pesado, una vez)
const azL = azar(31);
const ARRUGAS = Array.from({ length: 70 }, (_, i) => ({ u: (i + azL() * 0.6) / 70, d: azL(), a: 0.5 + azL() * 0.5 }));

// los poros de la piel: puntitos suaves (una vez)
const POROS = (() => { const c = k.lienzo(940, 1360), x = c.getContext("2d"), a = azar(9);
  for (let i = 0; i < 9000; i++) { const px = a() * 940, py = a() * 1360, r = 0.6 + a() * 1.4; x.fillStyle = a() < 0.5 ? `rgba(120,60,45,${0.08 + a() * 0.1})` : `rgba(255,235,220,${0.06 + a() * 0.08})`; x.beginPath(); x.arc(px, py, r, 0, 6.2); x.fill(); }
  return k.fijar(c); })();
// el polvo del mate: granitos finos, aterciopelado (una vez)
const POLVO = (() => { const c = k.lienzo(560, 640), x = c.getContext("2d"), a = azar(5);
  for (let i = 0; i < 14000; i++) { const px = a() * 560, py = a() * 640, r = 0.7 + a() * 1.3; x.fillStyle = a() < 0.55 ? `rgba(90,20,45,${0.12 + a() * 0.12})` : `rgba(255,215,228,${0.1 + a() * 0.12})`; x.fillRect(px, py, r, r); }
  return k.fijar(c); })();
// la piel alrededor: cálida, con su luz y textura
export function piel(g, t, luz = 1) {
  const bg = g.createRadialGradient(CX - 120, CY - 300, 100, CX, CY, 1300);
  bg.addColorStop(0, mez(0, 1, luz) > 0.5 ? "#f6cdb2" : "#e8b597"); bg.addColorStop(0.55, "#dca083"); bg.addColorStop(1, "#8f5540");
  g.fillStyle = bg; g.fillRect(-400, -400, 1880, 2720);
  g.drawImage(POROS, -400, -400, 1880, 2720);
  // la sombra de la nariz arriba y la del mentón abajo
  const ns = g.createRadialGradient(CX, CY - 640, 40, CX, CY - 640, 420); ns.addColorStop(0, "rgba(120,60,40,0.35)"); ns.addColorStop(1, "rgba(120,60,40,0)");
  g.fillStyle = ns; g.fillRect(CX - 500, CY - 1100, 1000, 900);
  const ms = g.createRadialGradient(CX, CY + 330, 20, CX, CY + 330, 380); ms.addColorStop(0, "rgba(110,50,35,0.45)"); ms.addColorStop(1, "rgba(110,50,35,0)");
  g.save(); g.translate(CX, CY + 330); g.scale(1.6, 0.5); g.translate(-CX, -(CY + 330)); g.fillStyle = ms; g.fillRect(CX - 700, CY - 200, 1400, 1100); g.restore();
}

// Los labios. o:
//   glIzq, glDer (0..1): cuánto gloss tiene cada mitad (0 = mate, 1 = gloss mojado).
//   barre: la x de una franja de luz que pasa (o null). foco (0..1): un foco de arriba que los ilumina a los dos.
//   punto (0..1): el punto de luz del centro del labio de abajo, más fuerte. vol (0..1): los labios se inflan.
//   gota (0..1): una gotita que resbala por el gloss (lado izquierdo). luz (0..1): luz general.
export function labios(g, t, o = {}) {
  const { glIzq = 1, glDer = 0, barre = null, foco = 0, punto = 0, vol = 0, gota = 0, luz = 1 } = o;
  const s = 1 + 0.16 * vol;
  g.save();
  g.translate(CX, CY); g.scale(1 + 0.05 * vol, 1); g.translate(-CX, -CY);
  // la sombra de contacto alrededor
  g.save(); g.shadowColor = "rgba(90,25,35,0.55)"; g.shadowBlur = 40; g.shadowOffsetY = 18;
  caminoArriba(g, s); g.fillStyle = "#b8456a"; g.fill(); caminoAbajo(g, s); g.fill(); g.restore();
  // el color: el de arriba, en sombra; el de abajo, más claro hacia la luz
  const ga = g.createLinearGradient(0, CY - 215 * s, 0, CY + 20);
  ga.addColorStop(0, "#c24d74"); ga.addColorStop(0.6, "#b03d64"); ga.addColorStop(1, "#7e2443");
  caminoArriba(g, s); g.fillStyle = ga; g.fill();
  const gb = g.createLinearGradient(0, CY + 10, 0, CY + 255 * s);
  gb.addColorStop(0, "#9a3054"); gb.addColorStop(0.3, "#d9628a"); gb.addColorStop(0.75, "#c94f78"); gb.addColorStop(1, "#8c2a4e");
  caminoAbajo(g, s); g.fillStyle = gb; g.fill();

  // las arrugas y la textura (se ven más en lo mate)
  for (const [camino, y0, y1] of [[caminoArriba, -200, 15], [caminoAbajo, 25, 245]]) {
    g.save(); camino(g, s); g.clip();
    for (const a of ARRUGAS) {
      const x = mez(CX - MW + 30, CX + MW - 30, a.u), lado = x < CX ? glIzq : glDer, al = (0.22 + 0.2 * a.d) * (1 - 0.75 * lado);
      const inc = (x - CX) / MW * 0.25;
      g.strokeStyle = `rgba(95,20,45,${al})`; g.lineWidth = 2.5 + a.d * 2.5;
      g.beginPath(); g.moveTo(x, CY + y0 * s); g.quadraticCurveTo(x + 14 * inc * 40 + 6, CY + (y0 + y1) / 2 * s, x + inc * 60, CY + y1 * s); g.stroke();
      g.strokeStyle = `rgba(255,190,210,${al * 0.5})`; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(x + 5, CY + y0 * s); g.quadraticCurveTo(x + 14 * inc * 40 + 11, CY + (y0 + y1) / 2 * s, x + inc * 60 + 5, CY + y1 * s); g.stroke();
    }
    g.restore();
  }
  // el mate: polvo fino encima (granulado, sin reflejo)
  for (const [lado, x0, x1] of [[glIzq, CX - MW, CX], [glDer, CX, CX + MW]]) {
    const mate = 1 - lado;
    if (mate <= 0.01) continue;
    g.save(); g.beginPath(); g.rect(x0, CY - 260, x1 - x0, 560); g.clip();
    caminoArriba(g, s); caminoAbajo(g, s); g.clip(); // solo los dos labios
    g.restore();
    for (const camino of [caminoArriba, caminoAbajo]) {
      g.save(); g.beginPath(); g.rect(x0, CY - 260, x1 - x0, 560); g.clip(); camino(g, s); g.clip();
      g.globalAlpha = mate; g.drawImage(POLVO, x0 - 20, CY - 280);
      g.globalCompositeOperation = "screen"; g.fillStyle = `rgba(240,200,215,${0.12 * mate})`; g.fillRect(x0, CY - 300, x1 - x0, 620);
      g.restore();
    }
  }

  // la luz: la del foco y la de la franja que barre
  const barrido = (x) => (barre == null ? 0 : Math.exp(-Math.pow((x - barre) / 170, 2)));
  for (const [lado, x0, x1] of [[glIzq, CX - MW - 20, CX], [glDer, CX, CX + MW + 20]]) {
    const mx = (x0 + x1) / 2, b = barrido(mx);
    const ilum = Math.min(1.2, 0.55 + 0.45 * foco + 0.9 * b) * luz;
    g.save(); g.beginPath(); g.rect(x0, CY - 300, x1 - x0, 620); g.clip();
    // el mate: la luz se reparte, apenas lo aclara de forma pareja (sin punto)
    if (lado < 1) {
      g.save(); caminoArriba(g, s); caminoAbajo(g, s); g.clip(); g.globalCompositeOperation = "screen";
      g.fillStyle = `rgba(255,200,215,${0.08 * ilum * (1 - lado)})`; g.fillRect(x0, CY - 300, x1 - x0, 620); g.restore();
    }
    if (lado > 0.01) {
      // el gloss: una capa lisa y mojada, que alisa las arrugas, con reflejos fuertes
      for (const camino of [caminoArriba, caminoAbajo]) {
        g.save(); camino(g, s); g.clip();
        g.globalAlpha = 0.35 * lado; g.globalCompositeOperation = "source-over";
        const cap = g.createLinearGradient(0, CY - 220, 0, CY + 260); cap.addColorStop(0, "#d3577f"); cap.addColorStop(0.5, "#e0698f"); cap.addColorStop(1, "#c4466f");
        g.fillStyle = cap; g.fillRect(x0, CY - 300, x1 - x0, 620);
        g.restore();
      }
      g.save(); g.globalCompositeOperation = "lighter";
      const al = lado * ilum;
      const ambos = glIzq > 0.5 && glDer > 0.5, d = x0 < CX ? -1 : 1, lx = CX + d * (ambos ? 150 : 210);
      // el punto de luz del labio de abajo: grande, blanco y nítido
      const pr = 1 + 0.12 * punto;
      const ov = (x, y, w, h, a) => { g.save(); g.translate(x, y); g.rotate(-0.06 * d); g.scale(w, h); const og = g.createRadialGradient(0, 0, 0, 0, 0, 1); og.addColorStop(0, `rgba(255,255,255,${a})`); og.addColorStop(0.55, `rgba(255,245,250,${a * 0.85})`); og.addColorStop(1, "rgba(255,235,245,0)"); g.fillStyle = og; g.beginPath(); g.arc(0, 0, 1, 0, Math.PI * 1.98); g.fill(); g.restore(); };
      ov(lx - 30 * d, CY + 120 * s, (ambos ? 120 : 140) * pr, (ambos ? 36 : 42) * pr, Math.min(1, (ambos ? 0.45 : 0.6) * al + 0.35 * punto * lado));
      ov(lx - 40 * d, CY + 116 * s, (ambos ? 50 : 66) * pr, (ambos ? 13 : 16) * pr, Math.min(1, 0.9 * al + 0.2 * punto * lado));
      k.brillo(g, lx - 40 * d, CY + 116 * s, 360 * pr, "255,210,230", 0.35 * al + 0.4 * punto * lado);
      // reflejos pequeños: el borde del labio de abajo y la curva del de arriba
      g.strokeStyle = `rgba(255,235,245,${0.55 * al})`; g.lineWidth = 8; g.lineCap = "round";
      g.beginPath(); g.moveTo(CX + d * 70, CY + 205 * s); g.quadraticCurveTo(CX + d * 230, CY + 190 * s, CX + d * 330, CY + 130 * s); g.stroke();
      g.fillStyle = `rgba(255,240,248,${0.6 * al})`;
      g.beginPath(); g.ellipse(CX + d * 150, CY - 150 * s, 70, 14, d * 0.25, 0, Math.PI * 1.98); g.fill();
      g.beginPath(); g.ellipse(CX + d * 330, CY - 70 * s, 50, 9, d * 0.5, 0, Math.PI * 1.98); g.fill();
      // brillitos que titilan
      for (let i = 0; i < 26; i++) {
        const px = CX + d * (40 + ((i * 97) % 380)), py = CY + (i % 2 ? 40 + ((i * 53) % 190) : -30 - ((i * 41) % 150)) * s, tw = Math.max(0, Math.sin(t * 5 + i * 1.7));
        g.fillStyle = `rgba(255,240,250,${0.7 * tw * al})`; g.fillRect(px, py, 4, 4);
      }
      // la franja que barre: en lo liso se hace un reflejo nítido que corre
      if (barre != null && b > 0.01) {
        for (const camino of [caminoArriba, caminoAbajo]) {
          g.save(); camino(g, s); g.clip();
          const fr = g.createLinearGradient(barre - 120, 0, barre + 120, 0);
          fr.addColorStop(0, "rgba(255,255,255,0)"); fr.addColorStop(0.5, `rgba(255,250,252,${0.75 * lado})`); fr.addColorStop(1, "rgba(255,255,255,0)");
          g.fillStyle = fr; g.fillRect(barre - 120, CY - 300, 240, 620);
          g.restore();
        }
      }
      g.restore();
    }
    g.restore();
  }
  // la gotita que resbala por el gloss (labio de abajo, mitad izquierda)
  if (gota > 0 && glIzq > 0.5) {
    const gy = CY + mez(215, 470, k.sale(gota)) * s, gx = CX - 110, r = 28 * (1 - 0.2 * gota);
    g.save(); g.globalAlpha *= Math.min(1, (1 - gota) * 4);
    const gg = g.createRadialGradient(gx - 5, gy - 6, 2, gx, gy, r * 1.4); gg.addColorStop(0, "rgba(255,255,255,0.95)"); gg.addColorStop(0.4, "rgba(240,120,160,0.75)"); gg.addColorStop(1, "rgba(180,50,90,0.4)");
    g.fillStyle = gg; g.beginPath(); g.moveTo(gx, gy - r * 2.2); g.quadraticCurveTo(gx + r * 1.1, gy - r * 0.2, gx, gy + r); g.quadraticCurveTo(gx - r * 1.1, gy - r * 0.2, gx, gy - r * 2.2); g.fill();
    g.restore();
  }
  // la línea de la boca
  g.strokeStyle = "rgba(60,10,28,0.85)"; g.lineWidth = 7; g.lineCap = "round";
  g.beginPath(); g.moveTo(CX + MW, CY); boca(g); g.stroke();
  g.restore();
}

// la luz que barre la pantalla (una franja diagonal suave)
export function franja(g, x, al = 1) {
  if (al <= 0.01) return;
  g.save(); g.globalCompositeOperation = "lighter";
  const fr = g.createLinearGradient(x - 200, 0, x + 200, 0);
  fr.addColorStop(0, "rgba(255,240,230,0)"); fr.addColorStop(0.5, `rgba(255,240,230,${0.16 * al})`); fr.addColorStop(1, "rgba(255,240,230,0)");
  g.fillStyle = fr; g.fillRect(x - 200, 0, 400, 1920);
  g.restore();
}

// El fondo de marca: crema y dorado, con su luz y motas doradas que suben (para el gloss y la marca).
const azD = azar(19);
const MOTAS = Array.from({ length: 46 }, () => ({ x: azD() * 1080, y: azD() * 1920, r: 3 + azD() * 7, f: azD() * 6, v: 20 + azD() * 40 }));
export function fondoDorado(g, t, luz = 0) {
  const bg = g.createLinearGradient(0, 0, 0, 1920);
  bg.addColorStop(0, "#3a2016"); bg.addColorStop(0.45, "#a87a4c"); bg.addColorStop(0.75, "#e9cfa6"); bg.addColorStop(1, "#7a5232");
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  const rg = g.createRadialGradient(540, 1150, 50, 540, 1150, 900);
  rg.addColorStop(0, `rgba(255,${Math.round(mez(236, 200, luz))},${Math.round(mez(200, 225, luz))},${0.55 + 0.25 * luz})`); rg.addColorStop(1, "rgba(255,230,200,0)");
  g.fillStyle = rg; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalCompositeOperation = "lighter";
  for (const m of MOTAS) { const y = ((m.y - t * m.v) % 1920 + 1920) % 1920; g.fillStyle = `rgba(255,214,140,${0.18 + 0.25 * Math.max(0, Math.sin(t * 2 + m.f))})`; g.beginPath(); g.arc(m.x, y, m.r, 0, Math.PI * 1.98); g.fill(); }
  g.restore();
  const vg = g.createRadialGradient(540, 1100, 500, 540, 1100, 1300); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(30,12,6,0.55)");
  g.fillStyle = vg; g.fillRect(0, 0, 1080, 1920);
}
