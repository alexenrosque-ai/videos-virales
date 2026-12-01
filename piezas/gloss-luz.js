// El lip gloss con luz (pieza): tubo de vidrio transparente y cuadrado con el gloss rosa nacarado dentro, la marca en
// crema con su estrellita, collar y tapa cromados. La tapa lleva una luz LED que ilumina el aplicador al abrirse.
// Hecho igual a las fotos del gloss de Innata; el nombre se pasa (nombre: "innata").
//   import { gloss, tapa, destello } from "#piezas/gloss-luz.js";
//   gloss(g, x, y, esc, { nombre, ang, abierto, luz, t, tubo, conTapa, cara, colorTapa });   // x, y: el centro del tubo; esc 1 ≈ 680 px
// cara: la cara del tubo que mira a la cámara: "marca" (el nombre) o "espejo" (la tira de espejo a lo largo del tubo).
// colorTapa: "cromo" (plateada) o "negro". Lo novedoso del producto es el espejo y la luz: enséñalos los dos.
//   tapa(g, x, y, esc, ang, luz, t, modo, colorTapa);   // la tapa suelta con su varita: (x, y) es la punta del aplicador
//   destello(g, x, y, u, tam);               // un destello en cruz
// abierto (0..1): la tapa sube y se ve la varita. luz (0..1): el LED encendido (halo rosa y cono de luz).
// modo de tapa: "todo", "luz" (solo el halo) u "objeto" (sin halo); gloss los usa para que el halo no se recorte.
import * as k from "#kit";

const W = 62, BOT = 250, TOP = -170, COLLAR = 34, TAPA = 230;

// el cromo de la tapa y del collar
function cromo(g, x0, x1) {
  const c = g.createLinearGradient(x0, 0, x1, 0);
  c.addColorStop(0, "#6b6f78"); c.addColorStop(0.18, "#f4f6fa"); c.addColorStop(0.35, "#a9aeb8"); c.addColorStop(0.55, "#ffffff");
  c.addColorStop(0.75, "#8d929c"); c.addColorStop(1, "#4d5058");
  return c;
}

// la tapa: cromada (plateada) o negra brillante
function material(g, x0, x1, color) {
  if (color !== "negro") return cromo(g, x0, x1);
  const c = g.createLinearGradient(x0, 0, x1, 0);
  c.addColorStop(0, "#050507"); c.addColorStop(0.2, "#2a2a32"); c.addColorStop(0.32, "#0b0b0f"); c.addColorStop(0.7, "#131318"); c.addColorStop(1, "#020203");
  return c;
}

// el espejo: una tira plateada a lo largo de una cara del tubo, con sus reflejos en diagonal
function espejo(g, t) {
  const x0 = -W + 12, w = 2 * W - 24, y0 = TOP + 18, h = BOT - TOP - 92;
  const mg = g.createLinearGradient(x0, y0, x0 + w, y0 + h);
  mg.addColorStop(0, "#c9ced8"); mg.addColorStop(0.35, "#f7f9fc"); mg.addColorStop(0.55, "#b4bac6"); mg.addColorStop(0.8, "#eef1f6"); mg.addColorStop(1, "#9aa1ae");
  g.fillStyle = mg; g.fillRect(x0, y0, w, h);
  g.save(); g.beginPath(); g.rect(x0, y0, w, h); g.clip(); g.globalCompositeOperation = "lighter";
  const d = ((t * 120) % (h + 300)) - 150;
  for (const [o, a, an] of [[0, 0.55, 26], [60, 0.3, 12]]) { g.fillStyle = `rgba(255,255,255,${a})`; g.beginPath(); g.moveTo(x0, y0 + d + o); g.lineTo(x0 + w, y0 + d + o - 70); g.lineTo(x0 + w, y0 + d + o - 70 + an); g.lineTo(x0, y0 + d + o + an); g.closePath(); g.fill(); }
  g.restore();
  g.strokeStyle = "rgba(255,255,255,0.7)"; g.lineWidth = 2; g.strokeRect(x0, y0, w, h);
}

function estrella(g, x, y, r) {
  g.beginPath(); g.moveTo(x, y - r); g.quadraticCurveTo(x, y, x + r * 0.6, y); g.quadraticCurveTo(x, y, x, y + r); g.quadraticCurveTo(x, y, x - r * 0.6, y); g.quadraticCurveTo(x, y, x, y - r); g.fill();
}

// La tapa con su varita: (0, 0) es la punta del aplicador; la tapa queda arriba. luz: la luz LED (0..1).
export function tapa(g, x, y, esc, ang = 0, luz = 0, t = 0, modo = "todo", colorTapa = "cromo") {
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(esc, esc);
  const L = 300; // de la punta a la base de la tapa
  // la luz que da el LED, sobre todo lo de alrededor
  if (luz > 0 && modo !== "objeto") {
    g.save(); g.globalCompositeOperation = "lighter";
    const r = 620 + 40 * Math.sin(t * 4);
    const hg = g.createRadialGradient(0, -L + 20, 0, 0, -L + 20, r);
    hg.addColorStop(0, `rgba(255,235,245,${0.85 * luz})`); hg.addColorStop(0.25, `rgba(255,150,200,${0.45 * luz})`); hg.addColorStop(1, "rgba(255,110,170,0)");
    g.fillStyle = hg; g.fillRect(-r, -L + 20 - r, 2 * r, 2 * r);
    // el cono de luz hacia la punta
    const cg = g.createLinearGradient(0, -L, 0, 30); cg.addColorStop(0, `rgba(255,240,250,${0.7 * luz})`); cg.addColorStop(1, "rgba(255,180,220,0)");
    g.fillStyle = cg; g.beginPath(); g.moveTo(-28, -L + 4); g.lineTo(28, -L + 4); g.lineTo(80, 40); g.lineTo(-80, 40); g.closePath(); g.fill();
    g.restore();
  }
  if (modo === "luz") { g.restore(); return; }
  // la varita transparente y la punta de esponja cargada de gloss
  g.fillStyle = `rgba(255,${200 + 40 * luz},${225 + 25 * luz},0.85)`; k.redondo(g, -9, -L, 18, L - 40, 6); g.fill();
  const pg = g.createLinearGradient(-20, 0, 20, 0); pg.addColorStop(0, "#c94f7c"); pg.addColorStop(0.5, "#ff9cc2"); pg.addColorStop(1, "#b8406c");
  g.fillStyle = pg; g.beginPath(); g.ellipse(0, -30, 22, 48, 0, 0, Math.PI * 1.98); g.fill();
  g.fillStyle = "rgba(255,255,255,0.7)"; g.beginPath(); g.ellipse(-7, -44, 5, 16, 0, 0, Math.PI * 1.98); g.fill();
  // la rosca blanca, el LED y la tapa cromada
  g.fillStyle = `rgb(${235 + 20 * luz},${235 + 20 * luz},${240 + 15 * luz})`; k.redondo(g, -30, -L - 26, 60, 30, 6); g.fill();
  if (luz > 0) { g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, 0, -L - 8, 120, "blanca", luz); g.restore(); }
  g.fillStyle = material(g, -W - 4, W + 4, colorTapa); k.redondo(g, -W - 4, -L - 26 - TAPA, 2 * W + 8, TAPA, 10); g.fill();
  g.fillStyle = colorTapa === "negro" ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.55)"; g.fillRect(-W + 8, -L - 18 - TAPA, 10, TAPA - 16);
  g.restore();
}

// El gloss entero (cerrado, o con la tapa subiendo: abierto 0..1). x, y: el centro del tubo. luz: el LED.
export function gloss(g, x, y, esc, { nombre = "", ang = 0, abierto = 0, luz = 0, t = 0, tubo = true, conTapa = true, cara = "marca", colorTapa = "cromo" } = {}) {
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(esc, esc);
  if (tubo) {
    // el vidrio (grueso, cuadrado)
    g.fillStyle = "rgba(255,255,255,0.16)"; k.redondo(g, -W, TOP, 2 * W, BOT - TOP, 10); g.fill();
    // el gloss nacarado, rosa
    const lg = g.createLinearGradient(-W, 0, W, 0);
    lg.addColorStop(0, "#a8385f"); lg.addColorStop(0.3, "#e8789e"); lg.addColorStop(0.55, "#f39bb8"); lg.addColorStop(1, "#9a2f55");
    g.fillStyle = lg; k.redondo(g, -W + 13, TOP + 6, 2 * W - 26, BOT - TOP - 34, 16); g.fill();
    // el nácar: brillitos que titilan
    g.save(); k.redondo(g, -W + 13, TOP + 6, 2 * W - 26, BOT - TOP - 34, 16); g.clip(); g.globalCompositeOperation = "lighter";
    for (let i = 0; i < 70; i++) {
      const px = ((i * 47) % 96) - 48, py = TOP + 10 + ((i * 89) % (BOT - TOP - 44));
      const tw = 0.3 + 0.7 * Math.max(0, Math.sin(t * 5 + i * 1.7));
      g.fillStyle = `rgba(255,225,235,${0.35 * tw + 0.4 * luz * tw})`; g.fillRect(px, py, 3, 3);
    }
    g.restore();
    // el vidrio: bordes y reflejos
    g.strokeStyle = "rgba(255,255,255,0.55)"; g.lineWidth = 3; k.redondo(g, -W, TOP, 2 * W, BOT - TOP, 10); g.stroke();
    g.fillStyle = "rgba(255,255,255,0.6)"; g.fillRect(-W + 5, TOP + 14, 6, BOT - TOP - 30);
    g.fillStyle = "rgba(255,255,255,0.25)"; g.fillRect(W - 12, TOP + 20, 5, BOT - TOP - 40);
    g.fillStyle = "rgba(255,255,255,0.3)"; k.redondo(g, -W + 4, BOT - 22, 2 * W - 8, 18, 6); g.fill(); // la base gruesa
    // la cara que mira a la cámara: la marca («innata» en crema, de abajo arriba, con su estrellita) o el espejo
    if (cara === "espejo") espejo(g, t);
    else {
    g.save(); g.rotate(-Math.PI / 2); g.textAlign = "center"; g.textBaseline = "middle";
    g.font = "500 64px Georgia, 'Times New Roman', serif"; g.fillStyle = "#f6e6cf"; g.shadowColor = "rgba(90,20,40,0.5)"; g.shadowBlur = 4;
    g.fillText(nombre, -30, 4); g.shadowBlur = 0; if (nombre) estrella(g, -30 - g.measureText(nombre).width / 2 - 8, -20, 12);
    g.restore();
    }
    // el collar cromado
    g.fillStyle = cromo(g, -W, W); k.redondo(g, -W, TOP - COLLAR, 2 * W, COLLAR + 4, 4); g.fill();
  }
  // la tapa: cerrada, o subiendo con la varita
  if (conTapa) {
    if (abierto <= 0) {
      g.fillStyle = material(g, -W - 4, W + 4, colorTapa); k.redondo(g, -W - 4, TOP - COLLAR - TAPA, 2 * W + 8, TAPA, 10); g.fill();
      g.fillStyle = colorTapa === "negro" ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.55)"; g.fillRect(-W + 8, TOP - COLLAR - TAPA + 8, 10, TAPA - 16);
    } else {
      const sube = 330 * abierto;
      tapa(g, 0, TOP - COLLAR + 300 - sube + 26, 1, 0, luz, t, "luz", colorTapa);
      g.save(); g.beginPath(); g.rect(-400, -2000, 800, 2000 + TOP - COLLAR + 2); g.clip(); // la varita sale del tubo
      tapa(g, 0, TOP - COLLAR + 300 - sube + 26, 1, 0, luz, t, "objeto", colorTapa);
      g.restore();
    }
  }
  g.restore();
}

// Un destello en cruz (el «brillo» que cruza el gloss).
export function destello(g, x, y, u, tam = 160) {
  if (u <= 0) return;
  g.save(); g.globalCompositeOperation = "lighter"; g.translate(x, y);
  for (const [a, l] of [[0, 1], [Math.PI / 2, 1], [Math.PI / 4, 0.45], [-Math.PI / 4, 0.45]]) {
    g.save(); g.rotate(a);
    const gr = g.createLinearGradient(-tam * l, 0, tam * l, 0);
    gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(0.5, `rgba(255,250,235,${u})`); gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr; g.fillRect(-tam * l, -4, 2 * tam * l, 8);
    g.restore();
  }
  k.brillo(g, 0, 0, tam * 0.8, "blanca", u);
  g.restore();
}
