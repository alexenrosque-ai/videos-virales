// Lo que comparten los planos de este vídeo: los colores de la fiesta, los haces, el velo y la marca de agua.
import * as k from "#kit";
import { v } from "#voz";
import { loadImage } from "@napi-rs/canvas";
import { fileURLToPath } from "node:url";

const { azar } = k;
export const NEON = ["255,70,170", "170,80,255", "60,200,255", "255,120,200", "120,90,255"];

// Haces de luz que barren desde el techo (en pantalla).
const azH = azar(77);
const HACES = Array.from({ length: 6 }, (_, i) => ({ x: 120 + i * 170 + azH() * 60, c: NEON[i % NEON.length], f: 0.6 + azH() * 0.8, fa: azH() * 6.28, abre: 0.12 + azH() * 0.08 }));
export function haces(g, t, al = 1, y0 = -40) {
  g.save(); g.globalCompositeOperation = "lighter";
  for (const h of HACES) {
    const a = Math.sin(t * h.f + h.fa) * 0.55, L = 2300;
    const gr = g.createLinearGradient(h.x, y0, h.x + Math.sin(a) * L, y0 + Math.cos(a) * L);
    gr.addColorStop(0, `rgba(${h.c},${0.32 * al})`); gr.addColorStop(0.6, `rgba(${h.c},${0.08 * al})`); gr.addColorStop(1, `rgba(${h.c},0)`);
    g.fillStyle = gr; g.beginPath(); g.moveTo(h.x, y0); g.lineTo(h.x + Math.sin(a - h.abre) * L, y0 + Math.cos(a - h.abre) * L); g.lineTo(h.x + Math.sin(a + h.abre) * L, y0 + Math.cos(a + h.abre) * L); g.closePath(); g.fill();
  }
  g.restore();
}

// El velo oscuro detrás del subtítulo.
export function velo(g, al = 0.5) {
  const gr = g.createLinearGradient(0, 230, 0, 600);
  gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(0.35, `rgba(4,2,10,${al})`); gr.addColorStop(0.7, `rgba(4,2,10,${al})`); gr.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = gr; g.fillRect(0, 230, 1080, 370);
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
