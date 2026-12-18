// «Expectativa: el baño de la rumba parece de comercial. Espejo con bombillos, y te retocas como modelo.
//  Realidad: baño oscuro, y una fila afuera. Tu amiga te alumbra con el celular… y el gloss te queda torcido.
//  Y desde afuera: «¡apúrate, que hay fila!».»
// Pantalla dividida: arriba, EXPECTATIVA (el espejo de bombillos, ella se pasa el gloss como en comercial); abajo,
// REALIDAD (el baño a oscuras). «Realidad»: la de abajo crece y llena la pantalla. «fila»: sombras de pies bajo la
// puerta. «celular»: la mano de la amiga con la linterna. «torcido»: el gloss se le sale. «apúrate»: golpes en la puerta.
import * as k from "#kit";
import { v } from "#voz";
import { tapa, destello } from "#piezas/gloss-luz.js";
import { chicaFrente } from "#piezas/chica-frente.js";
import { velo, marca, fondoDorado, banio } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra, azar } = k;
const T1 = 0, Tcomercial = v.frase(1).t("comercial"), T2 = v.frase(2).inicio, Tbombillos = v.frase(2).t("bombillos"), Tmodelo = v.frase(2).t("modelo"),
  T3 = v.frase(3).inicio, Toscuro = v.frase(3).t("oscuro"), Tfila = v.frase(3).t("fila"),
  T4 = v.frase(4).inicio, Tcelular = v.frase(4).t("celular"), Ttorcido = v.frase(4).t("torcido"),
  T5 = v.frase(5).inicio, Tapurate = v.frase(5).t("apurate"), Tfila2 = v.frase(5).t("fila"), Tfin = v.frase(6).inicio;
export const desde = 0;
export const momentos = { bombillos: Tbombillos, modelo: Tmodelo + 0.2, realidad: T3, fila: Tfila, celular: Tcelular, torcido: Ttorcido, apurate: Tapurate };

// el espejo de bombillos (en las coordenadas de la chica: la cara, de y 690 a 1425)
const MX0 = 130, MX1 = 950, MY0 = 560, MY1 = 1560;
const BOMB = [];
for (let x = MX0 + 40; x <= MX1 - 40; x += 102) BOMB.push([x, MY0]);
for (let y = MY0 + 100; y <= MY1 - 60; y += 112) { BOMB.push([MX1, y]); BOMB.push([MX0, y]); }
function expectativa(g, t) {
  fondoDorado(g, t, 0.3);
  const enc = (i) => su(tr(t, Tbombillos - 0.25 + i * 0.03, Tbombillos + i * 0.03));
  g.fillStyle = "#f4e2c6"; k.redondo(g, MX0 - 30, MY0 - 30, MX1 - MX0 + 60, MY1 - MY0 + 60, 30); g.fill();
  const vid = g.createLinearGradient(0, MY0, 0, MY1); vid.addColorStop(0, "#d9c3a8"); vid.addColorStop(1, "#b89c80");
  g.fillStyle = vid; g.fillRect(MX0, MY0, MX1 - MX0, MY1 - MY0);
  g.save(); g.beginPath(); g.rect(MX0, MY0, MX1 - MX0, MY1 - MY0); g.clip();
  const ap = su(tr(t, Tbombillos + 0.2, Tmodelo - 0.05));
  const puntaX = chicaFrente(g, t, { cierra: pulso(t, Tcomercial + 0.3, 0.06), gloss: ap });
  const llega = entra(tr(t, T2 - 0.2, Tbombillos + 0.2)), sale = su(tr(t, Tmodelo + 0.1, Tmodelo + 0.6));
  if (llega > 0 && sale < 1) {
    const bx = ap > 0 ? puntaX : mez(950, 440, llega), by = ap > 0 ? 1300 : mez(1700, 1300, llega);
    tapa(g, mez(bx, 1150, sale), mez(by, 1900, sale), 0.8, 2.35, 0, t);
  }
  destello(g, 560, 1295, pulso(t, Tmodelo + 0.15, 0.25), 260);
  g.restore();
  // los bombillos
  BOMB.forEach(([x, y], i) => {
    const e = 0.25 + 0.75 * enc(i);
    g.save(); g.globalCompositeOperation = "lighter";
    const gr = g.createRadialGradient(x, y, 0, x, y, 90); gr.addColorStop(0, `rgba(255,236,190,${0.55 * e})`); gr.addColorStop(1, "rgba(255,220,160,0)");
    g.fillStyle = gr; g.fillRect(x - 90, y - 90, 180, 180); g.restore();
    g.fillStyle = `rgb(255,${Math.round(mez(210, 246, e))},${Math.round(mez(170, 214, e))})`; g.beginPath(); g.arc(x, y, 26, 0, 7); g.fill();
  });
}

// los pies de la fila, en la rendija de luz bajo la puerta (a la derecha)
const azP = azar(77);
const PIES = Array.from({ length: 6 }, () => ({ f: azP() * 6, v: 0.6 + azP() }));
function realidad(g, t) {
  banio(g, t, 0.15);
  // la puerta, a la derecha
  const golpe = Math.max(pulso(t, Tapurate, 0.12), pulso(t, Tapurate + 0.28, 0.12), pulso(t, Tfila2, 0.12));
  g.save(); g.translate(12 * golpe * Math.sin(t * 90), 0);
  g.fillStyle = "#1a1420"; g.fillRect(820, 200, 400, 1300);
  g.strokeStyle = "rgba(120,100,140,0.35)"; g.lineWidth = 6; g.strokeRect(850, 240, 340, 1220);
  g.fillStyle = "rgba(170,150,190,0.5)"; g.beginPath(); g.arc(875, 860, 14, 0, 7); g.fill();
  const fila = su(tr(t, Tfila - 0.2, Tfila + 0.2));
  g.fillStyle = `rgba(255,200,140,${0.25 + 0.35 * fila})`; g.fillRect(820, 1490, 400, 20);
  if (fila > 0.01) {
    g.fillStyle = `rgba(10,6,12,${fila})`;
    PIES.forEach((p, i) => { const x = 870 + i * 34 + 10 * Math.sin(t * 3 * p.v + p.f); g.fillRect(x, 1490, 22, 20); });
  }
  g.restore();
  // ella, a oscuras (un poco a la izquierda, para que se vea la puerta)
  g.save(); g.translate(-130, 0);
  const tc = su(tr(t, Ttorcido - 0.1, Ttorcido + 0.5));
  const puntaX = chicaFrente(g, t, { cierra: pulso(t, Toscuro + 0.2, 0.06), gloss: 0.25 * su(tr(t, Tcelular + 0.4, Ttorcido - 0.1)) });
  // el gloss torcido: se le sale del labio hacia el cachete
  if (tc > 0.01) {
    g.save(); g.lineCap = "round"; g.strokeStyle = `rgba(214,82,128,${0.85})`; g.lineWidth = 24;
    g.beginPath(); g.moveTo(520, 1300); const x1 = mez(520, 760, tc), y1 = mez(1300, 1200, tc); g.quadraticCurveTo(mez(520, 650, tc), mez(1300, 1290, tc), x1, y1); g.stroke();
    g.strokeStyle = "rgba(255,200,220,0.5)"; g.lineWidth = 6; g.stroke(); g.restore();
  }
  const cel = entra(tr(t, Tcelular - 0.35, Tcelular + 0.1)), sacude = 1 - su(tr(t, Tfin - 0.6, Tfin));
  const oscuro = 0.72 - 0.42 * cel * sacude;
  g.fillStyle = `rgba(5,3,10,${oscuro})`; g.fillRect(-600, -600, 2280, 3120);
  // la varita, sin luz, temblando
  const vv = su(tr(t, Tcelular, Tcelular + 0.4)) * (1 - su(tr(t, T5, T5 + 0.4)));
  if (vv > 0.01) { g.save(); g.globalAlpha = vv; tapa(g, mez(560, 780, tc) + 6 * Math.sin(t * 23), mez(1300, 1210, tc), 0.8, 2.35, 0, t); g.restore(); }
  // la linterna del celular de la amiga: entra de abajo a la izquierda y tiembla
  if (cel > 0.01) {
    const px = mez(-100, 280, cel) + 14 * Math.sin(t * 17), py = mez(2100, 1640, cel) + 10 * Math.sin(t * 13 + 1);
    g.save(); g.globalCompositeOperation = "lighter";
    const lx = 600 + 40 * Math.sin(t * 7), ly = 1080 + 30 * Math.sin(t * 9);
    const gr = g.createRadialGradient(lx, ly, 20, lx, ly, 420); gr.addColorStop(0, `rgba(235,240,255,${0.3 * cel})`); gr.addColorStop(1, "rgba(235,240,255,0)");
    g.fillStyle = gr; g.fillRect(-600, -600, 2280, 3120);
    g.fillStyle = `rgba(235,240,255,${0.08 * cel})`; g.beginPath(); g.moveTo(px + 40, py - 120); g.lineTo(lx - 380, ly - 300); g.lineTo(lx + 380, ly + 200); g.closePath(); g.fill();
    g.restore();
    g.save(); g.translate(px, py); g.rotate(0.6);
    g.fillStyle = "#e3a888"; k.redondo(g, -70, -20, 140, 360, 50); g.fill();
    g.fillStyle = "#1d1d24"; k.redondo(g, -60, -190, 120, 230, 18); g.fill();
    g.fillStyle = "#3a3a46"; k.redondo(g, -50, -180, 100, 210, 12); g.fill();
    g.fillStyle = "#fffef0"; g.beginPath(); g.arc(-28, -160, 11, 0, 7); g.fill();
    g.restore();
  }
  g.restore();
}

export function dibuja(g, t) {
  const e = su(tr(t, T3 - 0.1, T3 + 0.45));
  g.fillStyle = "#14081c"; g.fillRect(0, 0, 1080, 1920);
  const S = 0.55, Y0 = 560, YM = 1240, Y1 = 1920;
  // arriba: la expectativa (se va hacia arriba en «Realidad»)
  if (e < 1) {
    g.save(); g.translate(0, -1300 * e); g.beginPath(); g.rect(0, Y0, 1080, YM - 10 - Y0); g.clip();
    g.translate(540, (Y0 + YM) / 2); g.scale(S, S); g.translate(-540, -1060); expectativa(g, t); g.restore();
  }
  // abajo: la realidad (crece y llena la pantalla)
  const s = mez(S, 1, e), top = mez(YM + 10, 0, e), cy = mez((YM + Y1) / 2, 1060, e);
  g.save(); g.beginPath(); g.rect(0, top, 1080, Y1 - top); g.clip();
  g.translate(540, cy); g.scale(s, s); g.translate(-540, -1060); realidad(g, t); g.restore();
  // las etiquetas
  const al = 1 - e;
  if (al > 0.01) {
    k.pastilla(g, 540, Y0 + 50 - 1300 * e, "EXPECTATIVA", "", "255,226,170", al * mez(0.75, 1, su(tr(t, 0, 0.3))), 56);
    k.pastilla(g, 540, YM + 60, "REALIDAD", "", "190,200,230", al * mez(0.55, 1, su(tr(t, T3 - 0.4, T3))), 56);
    g.fillStyle = `rgba(255,120,180,${0.8 * al})`; g.fillRect(0, YM - 10, 1080, 20);
  }
  const p = (txt, a0, a1, c = "255,226,180", y = 1700, tam = 62) => { const a = su(tr(t, a0, a0 + 0.2)) * (1 - su(tr(t, a1 - 0.2, a1))); if (a > 0.01) k.pastilla(g, 540, y, txt, "", c, a, tam); };
  p("REALIDAD", T3 + 0.2, Tfila, "190,200,230", 1700, 60);
  p("fila afuera", Tfila, T4 - 0.1);
  p("la linterna del celular", Tcelular, Ttorcido);
  p("torcido", Ttorcido + 0.1, T5);
  p("«¡apúrate, que hay fila!»", Tapurate - 0.1, Tfin, "255,255,255", 1700, 58);
  velo(g, 0.45);
  marca(g);
}
