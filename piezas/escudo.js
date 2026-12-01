// El escudo de la garantía (pieza compartida; para «tienes 7 días para probarlo»): verde, con borde blanco, el número
// enorme y la palabra debajo, un brillo que lo cruza cada tanto y, al final, un tilde amarillo arriba a la derecha.
// Centro en (x, y), 480 × 510 a escala s. o: { numero: "7", texto: "DÍAS", tilde (0 a 1), t (el segundo, para el
// brillo), colores: [arriba, abajo] }. Para que golpee al entrar: s de 2,2 a 1 con k.entra, y un brillo verde detrás.
//   import { escudo } from "#piezas/escudo.js";
//   escudo(g, 540, 820, k.mez(2.2, 1, k.entra(k.tramo(t, T.siete - 0.12, T.siete + 0.12))), { t, tilde: k.tramo(t, T.dinero, T.dinero + 0.3) });
import * as k from "#kit";

export function escudo(g, x, y, s, o = {}) {
  const [c1, c2] = o.colores ?? ["#5cf0a0", "#1f8a4c"], t = o.t ?? 0;
  const forma = () => { g.beginPath(); g.moveTo(-210, -240); g.lineTo(210, -240); g.quadraticCurveTo(240, -240, 240, -210); g.lineTo(240, 10); g.quadraticCurveTo(230, 170, 0, 270); g.quadraticCurveTo(-230, 170, -240, 10); g.lineTo(-240, -210); g.quadraticCurveTo(-240, -240, -210, -240); g.closePath(); };
  g.save(); g.translate(x, y); g.scale(s, s);
  g.shadowColor = "rgba(0,0,0,0.55)"; g.shadowBlur = 50; g.shadowOffsetY = 20;
  forma(); const v = g.createLinearGradient(0, -240, 0, 270); v.addColorStop(0, c1); v.addColorStop(1, c2); g.fillStyle = v; g.fill();
  g.shadowColor = "rgba(0,0,0,0)";
  g.lineWidth = 14; g.strokeStyle = "#f4f4f0"; g.stroke();
  g.save(); forma(); g.clip(); g.fillStyle = "rgba(255,255,255,0.18)"; g.fillRect(-240, -240, 240, 520);
  // un brillo que cruza el escudo cada tanto
  const bx = ((t * 0.9) % 1.4) * 900 - 450; g.rotate(0.35); g.globalCompositeOperation = "lighter";
  const br = g.createLinearGradient(bx - 70, 0, bx + 70, 0); br.addColorStop(0, "rgba(255,255,255,0)"); br.addColorStop(0.5, "rgba(255,255,255,0.35)"); br.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = br; g.fillRect(bx - 70, -400, 140, 800); g.restore();
  g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = "rgba(0,40,20,0.5)"; g.shadowBlur = 16;
  g.font = "900 270px Figtree"; g.fillText(o.numero ?? "7", 0, -30);
  g.font = "900 72px Figtree"; g.fillText(o.texto ?? "DÍAS", 0, 140); g.shadowColor = "rgba(0,0,0,0)";
  const tilde = o.tilde ?? 0;
  if (tilde > 0) {
    const e = k.entra(tilde);
    g.save(); g.translate(200, -220); g.scale(e, e);
    g.beginPath(); g.arc(0, 0, 70, 0, Math.PI * 2); g.fillStyle = "#ffd500"; g.fill(); g.lineWidth = 8; g.strokeStyle = "#0a1a12"; g.stroke();
    g.strokeStyle = "#14130c"; g.lineWidth = 16; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath(); g.moveTo(-28, 2); g.lineTo(-8, 24); g.lineTo(30, -22); g.stroke();
    g.restore();
  }
  g.restore();
}
