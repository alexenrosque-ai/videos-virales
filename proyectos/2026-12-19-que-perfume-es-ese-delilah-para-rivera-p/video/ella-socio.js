// La protagonista de la edición (la mujer de la imagen del socio): de perfil, mirando a la izquierda, piel morena,
// pelo negro recogido hacia atrás en un moño, aretes de perla y gafas de sol oscuras. Hecha sobre la chica de perfil
// (#piezas/chica-perfil.js), con su mismo perfil y ojo.
//   mujer(g, x, y, esc, { risa, t, gafas, bajaGafas, luz, luzAl, capa });
// x, y: el centro de la cabeza; esc 1 = la cabeza mide ~620 px. risa (0..1) cierra el ojo y abre la boca (el guiño);
// gafas (0..1): las gafas puestas; bajaGafas (0..1): se las baja por la nariz y se le ve el ojo.
// capa: "cara" (todo menos el moño de delante) y luego "pelo"; o "todo".
import * as k from "#kit";

const PIEL = ["#b07a55", "#8a5636", "#5c3520"];

function perfil(g) {
  g.beginPath();
  g.moveTo(0.05, -0.47);
  g.bezierCurveTo(-0.1, -0.47, -0.19, -0.38, -0.2, -0.24);
  g.bezierCurveTo(-0.205, -0.19, -0.215, -0.16, -0.205, -0.13);
  g.bezierCurveTo(-0.2, -0.1, -0.235, -0.05, -0.262, 0.0);
  g.bezierCurveTo(-0.275, 0.025, -0.27, 0.045, -0.245, 0.05);
  g.bezierCurveTo(-0.228, 0.058, -0.215, 0.065, -0.218, 0.085);
  g.bezierCurveTo(-0.225, 0.1, -0.245, 0.108, -0.24, 0.125);
  g.bezierCurveTo(-0.235, 0.135, -0.215, 0.14, -0.218, 0.145);
  g.bezierCurveTo(-0.24, 0.155, -0.24, 0.18, -0.22, 0.19);
  g.bezierCurveTo(-0.205, 0.2, -0.2, 0.21, -0.205, 0.23);
  g.bezierCurveTo(-0.215, 0.27, -0.2, 0.305, -0.16, 0.31);
  g.bezierCurveTo(-0.1, 0.315, -0.04, 0.27, 0.06, 0.2);
  g.lineTo(-0.07, 0.3);
  g.bezierCurveTo(-0.075, 0.45, -0.08, 0.62, -0.07, 0.8);
  g.lineTo(0.17, 0.8);
  g.bezierCurveTo(0.15, 0.6, 0.16, 0.4, 0.2, 0.2);
  g.bezierCurveTo(0.27, 0.0, 0.27, -0.3, 0.18, -0.42);
  g.bezierCurveTo(0.14, -0.46, 0.1, -0.47, 0.05, -0.47);
  g.closePath();
}

// el pelo recogido: pegado a la cabeza, de la frente a la nuca, con las líneas del peinado hacia atrás
function recogido(g) {
  g.beginPath();
  g.moveTo(-0.185, -0.3);
  g.bezierCurveTo(-0.16, -0.46, 0.0, -0.53, 0.14, -0.49);
  g.bezierCurveTo(0.28, -0.44, 0.31, -0.24, 0.27, -0.06);
  g.bezierCurveTo(0.25, 0.05, 0.22, 0.12, 0.19, 0.16);
  g.bezierCurveTo(0.15, 0.08, 0.12, 0.0, 0.11, -0.06);             // detrás de la oreja
  g.bezierCurveTo(0.06, -0.14, 0.0, -0.2, -0.06, -0.24);
  g.bezierCurveTo(-0.11, -0.27, -0.15, -0.28, -0.185, -0.3);        // el nacimiento sobre la frente
  g.closePath();
}

export function mujer(g, x, y, esc, o = {}) {
  const { risa = 0, t = 0, gafas = 1, bajaGafas = 0, luz = "255,150,200", luzAl = 0, capa = "todo" } = o;
  g.save(); g.translate(x, y); g.scale(esc * 620, esc * 620);
  if (capa === "pelo") { moño(g, t); g.restore(); return; }
  // la piel
  const pg = g.createLinearGradient(-0.3, -0.1, 0.25, 0.2);
  pg.addColorStop(0, PIEL[0]); pg.addColorStop(0.55, PIEL[1]); pg.addColorStop(1, PIEL[2]);
  perfil(g); g.fillStyle = pg; g.fill();
  g.save(); perfil(g); g.clip();
  const sm = g.createLinearGradient(0, 0.25, 0, 0.45); sm.addColorStop(0, "rgba(50,22,10,0.55)"); sm.addColorStop(1, "rgba(50,22,10,0)");
  g.fillStyle = sm; g.beginPath(); g.moveTo(-0.2, 0.26); g.bezierCurveTo(-0.1, 0.33, 0.0, 0.3, 0.1, 0.22); g.lineTo(0.2, 0.5); g.lineTo(-0.2, 0.5); g.closePath(); g.fill();
  const ru = g.createRadialGradient(-0.12, 0.03, 0, -0.12, 0.03, 0.11); ru.addColorStop(0, "rgba(200,80,80,0.3)"); ru.addColorStop(1, "rgba(200,80,80,0)");
  g.fillStyle = ru; g.fillRect(-0.3, -0.1, 0.3, 0.3);
  g.fillStyle = "rgba(255,220,190,0.35)"; g.beginPath(); g.ellipse(-0.13, -0.035, 0.045, 0.014, -0.3, 0, Math.PI * 1.98); g.fill();
  g.fillStyle = "rgba(255,225,200,0.4)"; g.beginPath(); g.ellipse(-0.245, 0.02, 0.012, 0.022, -0.5, 0, Math.PI * 1.98); g.fill();
  if (luzAl > 0) {
    const lg = g.createLinearGradient(-0.3, 0, 0.1, 0); lg.addColorStop(0, `rgba(${luz},${0.45 * luzAl})`); lg.addColorStop(1, `rgba(${luz},0)`);
    g.globalCompositeOperation = "lighter"; g.fillStyle = lg; g.fillRect(-0.3, -0.5, 0.5, 1.4); g.globalCompositeOperation = "source-over";
  }
  g.restore();
  // el pelo recogido (sobre la cabeza), y su brillo
  const hg = g.createLinearGradient(-0.15, -0.5, 0.3, 0.1); hg.addColorStop(0, "#2a1d18"); hg.addColorStop(1, "#0c0807");
  recogido(g); g.fillStyle = hg; g.fill();
  g.save(); recogido(g); g.clip(); g.lineCap = "round";
  for (let i = 0; i < 9; i++) {
    g.strokeStyle = i % 2 ? "rgba(120,90,80,0.35)" : "rgba(0,0,0,0.35)"; g.lineWidth = 0.008;
    g.beginPath(); g.moveTo(-0.17 + i * 0.012, -0.32 + i * 0.02); g.bezierCurveTo(-0.05, -0.45 + i * 0.03, 0.15, -0.42 + i * 0.04, 0.27, -0.16 + i * 0.02); g.stroke();
  }
  g.strokeStyle = "rgba(200,170,160,0.35)"; g.lineWidth = 0.022; g.beginPath(); g.arc(0.06, -0.12, 0.33, -2.3, -1.25); g.stroke();
  g.restore();
  // la oreja, con su arete de perla
  g.fillStyle = PIEL[1]; g.beginPath(); g.ellipse(0.075, -0.02, 0.035, 0.065, 0.15, 0, Math.PI * 1.98); g.fill();
  g.strokeStyle = "rgba(60,25,12,0.6)"; g.lineWidth = 0.008; g.beginPath(); g.ellipse(0.078, -0.02, 0.018, 0.04, 0.15, -1.2, 1.6); g.stroke();
  const pe = g.createRadialGradient(0.062, 0.058, 0.002, 0.068, 0.065, 0.024); pe.addColorStop(0, "#ffffff"); pe.addColorStop(0.6, "#ece6df"); pe.addColorStop(1, "#b8aea6");
  g.fillStyle = pe; g.beginPath(); g.arc(0.068, 0.066, 0.022, 0, Math.PI * 1.98); g.fill();
  // la ceja
  g.fillStyle = "#140906"; g.beginPath(); g.moveTo(-0.205, -0.15); g.quadraticCurveTo(-0.17, -0.185, -0.1, -0.175); g.quadraticCurveTo(-0.14, -0.168, -0.2, -0.138); g.closePath(); g.fill();
  // el ojo (se ve si no tiene gafas o si se las baja)
  const cierra = risa * 0.85;
  g.save(); g.translate(-0.165, -0.095); g.scale(1, 1 - cierra);
  g.fillStyle = "#f6efe8"; g.beginPath(); g.moveTo(-0.032, 0.002); g.quadraticCurveTo(-0.01, -0.018, 0.02, -0.01); g.quadraticCurveTo(0.0, 0.012, -0.032, 0.002); g.fill();
  g.fillStyle = "#2a130a"; g.beginPath(); g.ellipse(-0.016, -0.002, 0.009, 0.011, 0, 0, Math.PI * 1.98); g.fill();
  g.fillStyle = "#fff"; g.beginPath(); g.arc(-0.019, -0.006, 0.003, 0, Math.PI * 1.98); g.fill();
  g.restore();
  g.strokeStyle = "#0e0503"; g.lineCap = "round";
  g.lineWidth = 0.007; g.beginPath(); g.moveTo(-0.198, -0.093 + cierra * 0.005); g.quadraticCurveTo(-0.17, -0.112 + cierra * 0.016, -0.143, -0.103); g.stroke();
  g.lineWidth = 0.004;
  for (let i = 0; i < 6; i++) { const px = -0.195 + i * 0.008, py = -0.095 + Math.abs(i - 2) * 0.002 + cierra * 0.012; g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px - 0.018, py - 0.012, px - 0.024, py - 0.03); g.stroke(); }
  // los labios
  const abre = risa * 0.018;
  const lab = g.createLinearGradient(-0.25, 0.1, -0.2, 0.2); lab.addColorStop(0, "#9a4a52"); lab.addColorStop(1, "#5e2530");
  g.fillStyle = lab;
  g.beginPath(); g.moveTo(-0.218, 0.142); g.bezierCurveTo(-0.225, 0.125, -0.24, 0.112, -0.242, 0.122); g.bezierCurveTo(-0.246, 0.132, -0.238, 0.14, -0.226, 0.142 - abre * 0.3); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(-0.218, 0.146); g.bezierCurveTo(-0.226, 0.15 + abre, -0.245, 0.16 + abre, -0.236, 0.18 + abre); g.bezierCurveTo(-0.228, 0.19 + abre, -0.215, 0.17 + abre, -0.218, 0.146); g.closePath(); g.fill();
  if (abre > 0.002) { g.fillStyle = "#3a0e14"; g.beginPath(); g.ellipse(-0.228, 0.146 + abre / 2, 0.01, abre / 2, 0, 0, Math.PI * 1.98); g.fill(); }
  g.fillStyle = "rgba(255,220,220,0.5)"; g.beginPath(); g.ellipse(-0.234, 0.165 + abre, 0.005, 0.003, -0.4, 0, Math.PI * 1.98); g.fill();
  // las gafas de sol: la patilla hasta la oreja y el lente oscuro sobre el ojo; al bajarlas, bajan por la nariz
  if (gafas > 0.01) {
    g.save(); g.globalAlpha *= gafas; g.translate(-0.03 * bajaGafas, 0.085 * bajaGafas); g.rotate(-0.1 * bajaGafas);
    g.strokeStyle = "#0b0908"; g.lineWidth = 0.014; g.beginPath(); g.moveTo(-0.13, -0.11); g.quadraticCurveTo(-0.02, -0.12, 0.07, -0.06); g.stroke();
    const lg = g.createLinearGradient(-0.22, -0.14, -0.12, -0.05); lg.addColorStop(0, "#3a2c2a"); lg.addColorStop(1, "#0a0707");
    g.fillStyle = lg; g.beginPath(); g.ellipse(-0.17, -0.092, 0.064, 0.05, -0.08, 0, Math.PI * 1.98); g.fill();
    g.strokeStyle = "#050303"; g.lineWidth = 0.008; g.stroke();
    g.fillStyle = "rgba(255,255,255,0.35)"; g.beginPath(); g.ellipse(-0.19, -0.11, 0.016, 0.007, -0.5, 0, Math.PI * 1.98); g.fill();
    g.restore();
  }
  if (capa === "todo") moño(g, t);
  g.restore();
}

// el moño, atrás en la nuca
function moño(g, t) {
  const mg = g.createRadialGradient(0.27, -0.12, 0.01, 0.29, -0.1, 0.13); mg.addColorStop(0, "#3a2a24"); mg.addColorStop(1, "#0a0605");
  g.fillStyle = mg; g.beginPath(); g.ellipse(0.29, -0.1 + 0.003 * Math.sin(t * 2), 0.1, 0.11, 0.3, 0, Math.PI * 1.98); g.fill();
  g.strokeStyle = "rgba(150,120,110,0.35)"; g.lineWidth = 0.008; g.beginPath(); g.arc(0.29, -0.1, 0.07, -2.4, 0.4); g.stroke();
  g.beginPath(); g.arc(0.29, -0.1, 0.04, -1.6, 1.4); g.stroke();
}
