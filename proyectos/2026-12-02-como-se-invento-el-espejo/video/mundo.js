// Lo que comparten los planos: el velo del subtítulo, la marca de agua, la oscuridad con motas y el fondo dorado.
import * as k from "#kit";
import { loadImage } from "@napi-rs/canvas";
import { fileURLToPath } from "node:url";

const { mez, azar } = k;

export function velo(g, al = 0.45) {
  if (al <= 0.01) return;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const gr = g.createLinearGradient(0, 220, 0, 620);
  gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(0.3, `rgba(8,3,10,${al})`); gr.addColorStop(0.7, `rgba(8,3,10,${al})`); gr.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = gr; g.fillRect(0, 220, 1080, 400); g.restore();
}

const LOGO = await loadImage(fileURLToPath(new URL("./marca-innata.svg", import.meta.url)));
const REC = { x: 262, y: 458, w: 556, h: 162 };
export function marca(g, al = 0.32) {
  const w = 260, h = (w * REC.h) / REC.w, x = 540 - w / 2, y = 1490;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = al; g.globalCompositeOperation = "source-over";
  g.shadowColor = "rgba(0,0,0,0.35)"; g.shadowBlur = 6;
  g.drawImage(LOGO, REC.x, REC.y, REC.w, REC.h, x, y, w, h); g.restore();
}
export { LOGO, REC };

// la oscuridad: ciruela casi negra, con motas doradas que flotan y una luz rosa que crece con `luz`
const azM = azar(41);
const MOTAS = Array.from({ length: 60 }, () => ({ x: azM() * 1080, y: azM() * 1920, r: 2 + azM() * 6, f: azM() * 6, v: 10 + azM() * 30 }));
export function oscuridad(g, t, luz = 0, cx = 540, cy = 1000) {
  g.fillStyle = "#08030a"; g.fillRect(0, 0, 1080, 1920);
  const rg = g.createRadialGradient(cx, cy, 20, cx, cy, 1100);
  rg.addColorStop(0, `rgba(${Math.round(mez(70, 255, luz))},${Math.round(mez(25, 150, luz))},${Math.round(mez(60, 200, luz))},${0.35 + 0.4 * luz})`); rg.addColorStop(1, "rgba(10,4,14,0)");
  g.fillStyle = rg; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalCompositeOperation = "lighter";
  for (const m of MOTAS) { const y = ((m.y - t * m.v) % 1920 + 1920) % 1920; g.fillStyle = `rgba(236,196,110,${0.12 + 0.22 * Math.max(0, Math.sin(t * 2 + m.f))})`; g.beginPath(); g.arc(m.x, y, m.r, 0, Math.PI * 1.98); g.fill(); }
  g.restore();
}

// el fondo de marca, dorado y crema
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


// La cueva: oscura, con la luz de una fogata que tiembla desde abajo.
export function cueva(g, t, al = 1) {
  const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#120a06"); bg.addColorStop(1, "#2a160b"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  const ti = 0.85 + 0.1 * Math.sin(t * 9) + 0.05 * Math.sin(t * 23);
  g.save(); g.globalCompositeOperation = "lighter";
  const rg = g.createRadialGradient(540, 2100, 50, 540, 2100, 1500); rg.addColorStop(0, `rgba(255,140,40,${0.45 * ti * al})`); rg.addColorStop(1, "rgba(255,100,20,0)"); g.fillStyle = rg; g.fillRect(0, 0, 1080, 1920);
  g.restore();
}

// Un espejo de piedra (obsidiana): óvalo negro brillante de bordes tallados. (x, y): el centro; s: 1 ≈ 700 px de alto.
// pulida (0..1): de mate y rugosa a lisa con reflejos. dentro(g): lo que refleja (se dibuja recortado, oscurecido).
const BORDE = Array.from({ length: 40 }, (_, i) => 1 + ((i * 37) % 11) / 90);
export function obsidiana(g, x, y, s, { pulida = 1, t = 0, dentro = null, ang = 0 } = {}) {
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
  const forma = () => { g.beginPath(); for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI * 2, r = BORDE[i]; g.lineTo(Math.cos(a) * 270 * r, Math.sin(a) * 350 * r); } g.closePath(); };
  g.save(); g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 40; forma(); g.fillStyle = "#050507"; g.fill(); g.restore();
  forma(); const og = g.createRadialGradient(-80, -120, 20, 0, 0, 380); og.addColorStop(0, "#3a3a46"); og.addColorStop(0.5, "#121218"); og.addColorStop(1, "#020203"); g.fillStyle = og; g.fill();
  if (dentro && pulida > 0.3) { g.save(); forma(); g.clip(); g.globalAlpha *= (pulida - 0.3) / 0.7 * 0.55; g.globalCompositeOperation = "screen"; dentro(g); g.globalCompositeOperation = "multiply"; g.globalAlpha = 1; g.fillStyle = "rgba(70,70,90,1)"; g.fillRect(-400, -500, 800, 1000); g.restore(); }
  // rugosa: manchas mates; pulida: reflejos
  g.save(); forma(); g.clip();
  g.globalAlpha = 0.6 * (1 - pulida); g.strokeStyle = "rgba(120,120,135,0.6)"; g.lineWidth = 4; for (let i = 0; i < 26; i++) { const x0 = ((i * 97) % 500) - 250, y0 = ((i * 131) % 660) - 330; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + 40 + (i % 3) * 20, y0 + 18 - (i % 4) * 10); g.lineTo(x0 + 70, y0 + 40); g.stroke(); }
  g.globalAlpha = pulida; g.globalCompositeOperation = "lighter";
  const d = ((t * 0.3) % 1.4 - 0.2) * 700 - 350;
  const lg = g.createLinearGradient(d - 120, -400, d + 120, 400); lg.addColorStop(0, "rgba(255,255,255,0)"); lg.addColorStop(0.5, "rgba(255,240,220,0.35)"); lg.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = lg; g.fillRect(-300, -400, 600, 800);
  g.fillStyle = "rgba(255,255,255,0.5)"; g.beginPath(); g.ellipse(-120, -190, 40, 90, 0.5, 0, Math.PI * 1.98); g.fill();
  g.restore();
  g.strokeStyle = "rgba(160,160,180,0.5)"; g.lineWidth = 6; forma(); g.stroke();
  g.restore();
}

// Un espejo de metal pulido, redondo, con mango (cobre o bronce). (x, y): el centro del disco; s: 1 ≈ 480 px de diámetro.
export function espejoMetal(g, x, y, s, { tono = "cobre", t = 0, dentro = null, ang = 0 } = {}) {
  const c = tono === "cobre" ? ["#ffcf9e", "#d4743a", "#7a3412"] : ["#fff1b8", "#c9a24b", "#6b4c16"];
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
  // el mango
  const mg = g.createLinearGradient(-30, 0, 30, 0); mg.addColorStop(0, c[2]); mg.addColorStop(0.5, c[1]); mg.addColorStop(1, c[2]);
  g.fillStyle = mg; k.redondo(g, -32, 220, 64, 300, 24); g.fill();
  // el aro y el disco
  g.save(); g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 30; g.fillStyle = c[2]; g.beginPath(); g.arc(0, 0, 250, 0, Math.PI * 1.98); g.fill(); g.restore();
  const dg = g.createRadialGradient(-80, -90, 20, 0, 0, 240); dg.addColorStop(0, c[0]); dg.addColorStop(0.55, c[1]); dg.addColorStop(1, c[2]);
  g.fillStyle = dg; g.beginPath(); g.arc(0, 0, 230, 0, Math.PI * 1.98); g.fill();
  if (dentro) { g.save(); g.beginPath(); g.arc(0, 0, 230, 0, Math.PI * 1.98); g.clip(); g.globalAlpha *= 0.4; g.globalCompositeOperation = "multiply"; dentro(g); g.restore(); }
  g.save(); g.beginPath(); g.arc(0, 0, 230, 0, Math.PI * 1.98); g.clip(); g.globalCompositeOperation = "lighter";
  const d = ((t * 0.35) % 1.4 - 0.2) * 520 - 260; const lg = g.createLinearGradient(d - 90, -260, d + 90, 260); lg.addColorStop(0, "rgba(255,255,255,0)"); lg.addColorStop(0.5, "rgba(255,250,230,0.45)"); lg.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = lg; g.fillRect(-260, -260, 520, 520);
  g.restore();
  g.strokeStyle = c[0]; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 238, 0, Math.PI * 1.98); g.stroke();
  g.restore();
}
