// «Y casi ninguna entra a usarlo. Van a buscar luz.»
// Dentro del baño, con una sola cámara que pasa de lado:
// - «Y»: entra con la luz blanca de la puerta, que se apaga; las cabinas, todas abiertas y vacías, con «LIBRE» en verde.
// - «ninguna»: la cámara pasa por delante de ellas; los letreros se encienden uno a uno.
// - «luz»: la cámara llega al espejo; los bombillos se encienden fuerte y todas se apretujan delante, labial en mano.
import * as k from "#kit";
import { v } from "#voz";
import { silueta, velo, f, NEON , marca } from "../mundo.js";
import { vista, sinVista, camino2D } from "#piezas/estudio.js";

export const desde = "y";

const { suave: su, tramo: tr, mez, azar } = k;
const f2 = f(2), f3 = f(3);
const T0 = f2.inicio, Tninguna = f2.t("ninguna"), Tvan = f3.t("van"), Tluz = f3.t("luz"), Tfin = v.frase(4).inicio;
export const momentos = { libres: [0, 1, 2, 3].map((i) => Tninguna + 0.1 + i * 0.22), luz: Tluz };

// El mundo en 2D: las cabinas de x = 0 a 1700; el espejo de x = 1900 a 3100. El suelo en y = 1500.
const cam = camino2D([[T0, [1.15, 420, 1090]], [Tninguna + 0.2, [1.05, 800, 1081]], [Tvan, [1.0, 1300, 1081]], [Tluz + 0.05, [0.95, 2480, 1060]], [Tfin, [0.98, 2480, 1060]]]);
const SUELO = 1500;

function pared(g) {
  // azulejos claros, rosados, con su junta
  const gr = g.createLinearGradient(0, 300, 0, SUELO);
  gr.addColorStop(0, "#f3d9e4"); gr.addColorStop(1, "#d9b3c6");
  g.fillStyle = gr; g.fillRect(-800, -200, 4800, SUELO + 200);
  g.strokeStyle = "rgba(150,90,120,0.25)"; g.lineWidth = 3;
  for (let y = -200; y < SUELO; y += 110) { g.beginPath(); g.moveTo(-800, y); g.lineTo(4000, y); g.stroke(); }
  for (let x = -800; x < 4000; x += 110) { g.beginPath(); g.moveTo(x, -200); g.lineTo(x, SUELO); g.stroke(); }
  // el suelo, brillante
  const sg = g.createLinearGradient(0, SUELO, 0, SUELO + 700);
  sg.addColorStop(0, "#8f5f7a"); sg.addColorStop(1, "#3b2232");
  g.fillStyle = sg; g.fillRect(-800, SUELO, 4800, 900);
  // la parte de arriba, en penumbra (detrás del subtítulo)
  const tg = g.createLinearGradient(0, 380, 0, 700); tg.addColorStop(0, "rgba(40,14,32,0.97)"); tg.addColorStop(1, "rgba(40,14,32,0)");
  g.fillStyle = tg; g.fillRect(-800, -400, 4800, 1100);
  g.fillStyle = "rgba(255,255,255,0.12)"; g.fillRect(-800, SUELO, 4800, 8);
}

function inodoro(g, x) {
  // el inodoro blanco, de frente: tanque, taza y su sombra
  g.save(); g.translate(x, SUELO);
  g.fillStyle = "rgba(60,20,40,0.25)"; g.beginPath(); g.ellipse(0, 0, 150, 26, 0, 0, Math.PI * 1.98); g.fill();
  const blanco = (x0, x1) => { const gr = g.createLinearGradient(x0, 0, x1, 0); gr.addColorStop(0, "#c9ccd6"); gr.addColorStop(0.4, "#ffffff"); gr.addColorStop(1, "#aab0bf"); return gr; };
  g.fillStyle = blanco(-110, 110); k.redondo(g, -110, -560, 220, 170, 24); g.fill();               // el tanque
  g.fillStyle = blanco(-60, 60); k.redondo(g, -55, -390, 110, 120, 10); g.fill();                  // el pie
  g.fillStyle = blanco(-150, 150); g.beginPath(); g.ellipse(0, -330, 150, 70, 0, 0, Math.PI * 1.98); g.fill(); // la taza
  g.fillStyle = "#e9ecf3"; g.beginPath(); g.ellipse(0, -345, 128, 48, 0, 0, Math.PI * 1.98); g.fill();
  g.fillStyle = "rgba(120,170,220,0.5)"; g.beginPath(); g.ellipse(0, -340, 90, 30, 0, 0, Math.PI * 1.98); g.fill();
  g.fillStyle = "rgba(255,255,255,0.8)"; k.redondo(g, -80, -545, 60, 14, 7); g.fill();               // el brillo
  g.restore();
}

function cabina(g, x, t, i) {
  // una cabina abierta: el marco, el inodoro dentro, la puerta abierta hacia fuera y el letrero «LIBRE»
  const w = 380, top = 760;
  g.fillStyle = "#b98aa3"; g.fillRect(x - w / 2 - 22, top, 22, SUELO - top);                        // el tabique
  const dentro = g.createLinearGradient(0, top, 0, SUELO); dentro.addColorStop(0, "#e9c6d6"); dentro.addColorStop(1, "#c69ab0");
  g.fillStyle = dentro; g.fillRect(x - w / 2, top, w, SUELO - top);
  g.fillStyle = "rgba(90,30,60,0.18)"; g.fillRect(x - w / 2, top, w, 60);                            // la sombra de arriba
  inodoro(g, x);
  // la puerta abierta, en perspectiva (se ve casi de canto)
  const pd = g.createLinearGradient(x + w / 2, 0, x + w / 2 + 120, 0); pd.addColorStop(0, "#7a3d5e"); pd.addColorStop(1, "#a85a83");
  g.fillStyle = pd; g.beginPath(); g.moveTo(x + w / 2, top + 20); g.lineTo(x + w / 2 + 130, top - 30); g.lineTo(x + w / 2 + 130, SUELO - 10); g.lineTo(x + w / 2, SUELO - 40); g.closePath(); g.fill();
  // el letrero, arriba: «LIBRE» en verde, que se enciende en su momento
  const en = su(tr(t, momentos.libres[i] - 0.06, momentos.libres[i] + 0.12));
  g.save(); g.translate(x, top - 85);
  g.fillStyle = "#2a1424"; k.redondo(g, -120, -42, 240, 84, 18); g.fill();
  g.font = "800 56px Figtree"; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillStyle = `rgba(${mez(70, 90, en)},${mez(90, 255, en)},${mez(80, 140, en)},1)`;
  if (en > 0) { g.shadowColor = "rgba(90,255,140,0.9)"; g.shadowBlur = 30 * en; }
  g.fillText("LIBRE", 0, 4);
  g.restore();
}

// Las del espejo: de espaldas, apretadas, con el brazo levantado para pintarse.
const azE = azar(4242);
const ESPEJO_M = Array.from({ length: 5 }, (_, i) => ({ x: 2030 + i * 225 + (azE() - 0.5) * 40, alto: 760 + azE() * 70, pelo: Math.floor(azE() * 4), vestido: ["200,40,120", "120,40,200", "40,120,200", "230,150,60", "60,160,140"][i % 5], bolso: azE() < 0.5 ? -1 : 1, borde: "255,200,170", fase: azE() * 6 }));

function espejo(g, t) {
  const en = su(tr(t, Tluz - 0.1, Tluz + 0.2)), arriba = su(tr(t, Tvan, Tluz + 0.25));
  // el mueble y el espejo, con el reflejo de la luz
  g.fillStyle = "#5c2c47"; g.fillRect(1880, 620, 1240, 640);
  const eg = g.createLinearGradient(1900, 640, 3100, 1240); eg.addColorStop(0, "#8f9cb8"); eg.addColorStop(0.5, "#c9d3e6"); eg.addColorStop(1, "#7f8bab");
  g.fillStyle = eg; g.fillRect(1910, 650, 1180, 600);
  g.fillStyle = `rgba(255,226,190,${0.08 + 0.22 * en})`; g.fillRect(1910, 650, 1180, 600);
  g.strokeStyle = "rgba(255,255,255,0.5)"; g.lineWidth = 16; g.beginPath(); g.moveTo(2000, 1220); g.lineTo(2250, 680); g.stroke();
  // los bombillos de camerino, arriba
  for (let i = 0; i < 9; i++) {
    const bx = 1950 + i * 137, by = 610;
    g.fillStyle = "#fff4dc"; g.beginPath(); g.arc(bx, by, 30, 0, Math.PI * 1.98); g.fill();
    g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, bx, by, 120 + 140 * en, "amarilla", 0.3 + 0.5 * en); g.restore();
  }
  // el lavamanos
  g.fillStyle = "#f4eef2"; k.redondo(g, 1880, 1250, 1240, 60, 12); g.fill();
  g.fillStyle = "rgba(255,255,255,0.7)"; g.fillRect(1890, 1256, 1220, 8);
  // las mujeres, delante, con el borde de la luz cálida
  for (const m of ESPEJO_M) {
    const acerca = mez(0, 60, arriba) * (m.x < 2500 ? 1 : -1);
    silueta(g, m.x + acerca, SUELO + 30, m.alto, { ...m, luz: 0.3 + 0.6 * en, maquilla: arriba, cadera: Math.sin(t * 1.4 + m.fase) * 0.012 });
  }
  // la luz que lo baña todo en «luz»
  if (en > 0) {
    g.save(); g.globalCompositeOperation = "lighter";
    const lg = g.createRadialGradient(2500, 620, 0, 2500, 620, 1300); lg.addColorStop(0, `rgba(255,220,180,${0.18 * en})`); lg.addColorStop(1, "rgba(255,200,180,0)");
    g.fillStyle = lg; g.fillRect(1500, -400, 2200, 2400); g.restore();
  }
}

export function dibuja(g, t) {
  const [Z, cx, cy] = cam(t);
  vista(g, Z, cx, cy);
  pared(g);
  for (let i = 0; i < 4; i++) cabina(g, 230 + i * 440, t, i);
  espejo(g, t);
  sinVista(g);
  // la luz blanca de la puerta, que se apaga al entrar
  const blanco = 1 - su(tr(t, T0, T0 + 0.45));
  if (blanco > 0) { g.fillStyle = `rgba(255,251,244,${blanco})`; g.fillRect(0, 0, 1080, 1920); }
  velo(g, 0.4);
  // antes del corte a la pista oscura, la imagen reposa
  marca(g);
}
