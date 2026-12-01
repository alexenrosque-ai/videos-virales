// Lo que comparten los planos: el fondo, las gafas, la muela, las portadas de la calle, el velo del subtítulo.
import * as k from "#kit";

const { suave, tramo, mez } = k;

// Dejar vacío hasta que el creador diga su @ o WhatsApp (sale bajo el botón del cierre).
export const CONTACTO = "";

// Un fondo con profundidad: degradado de dos colores y una luz que lo ilumina.
export function fondo(g, arriba, abajo, luz = "255,170,90", lx = 540, ly = 1000, al = 0.3) {
  const fg = g.createLinearGradient(0, 0, 0, 1920);
  fg.addColorStop(0, arriba); fg.addColorStop(1, abajo);
  g.fillStyle = fg; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.25; g.drawImage(k.manchas, 0, 0, 1080, 1920); g.restore();
  g.save(); g.globalCompositeOperation = "lighter";
  const l = g.createRadialGradient(lx, ly, 40, lx, ly, 1000);
  l.addColorStop(0, `rgba(${luz},${al})`); l.addColorStop(1, `rgba(${luz},0)`);
  g.fillStyle = l; g.fillRect(0, 0, 1080, 1920); g.restore();
}

// El velo oscuro detrás del subtítulo.
export function velo(g, al = 0.5) {
  const v = g.createLinearGradient(0, 220, 0, 620);
  v.addColorStop(0, `rgba(0,0,0,${al})`); v.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = v; g.fillRect(0, 0, 1080, 620);
}

// Texto centrado con sombra (entre save/restore, para no dejar textAlign puesto).
export function texto(g, s, x, y, tam, color = "#fff", peso = 800, sombra = 0.6) {
  g.save(); g.textAlign = "center"; g.textBaseline = "middle"; g.font = `${peso} ${tam}px Figtree`;
  g.shadowColor = `rgba(0,0,0,${sombra})`; g.shadowBlur = tam * 0.3; g.shadowOffsetY = tam * 0.06;
  g.fillStyle = color; g.fillText(s, x, y); g.restore();
}
// Texto que se encoge para caber en un ancho.
export function textoCabe(g, s, x, y, tam, ancho, color = "#fff", peso = 800) {
  g.save(); g.font = `${peso} ${tam}px Figtree`; const w = g.measureText(s).width; g.restore();
  const e = Math.min(1, ancho / w);
  g.save(); g.translate(x, y); g.scale(e, e); texto(g, s, 0, 0, tam, color, peso); g.restore();
}

// ---------------------------------------------------------------- las gafas
// Centro (x, y), escala s (a 1 miden ~620 de ancho). empaña: 0..1 el vaho que sube por los cristales.
// trazo: si se pasa (0..1), solo se ve el dibujo a lápiz que se va haciendo (sin relleno); relleno: 0..1 el color.
export function gafas(g, x, y, s, o = {}) {
  const emp = o.empana ?? 0, relleno = o.relleno ?? 1, trazo = o.trazo;
  g.save(); g.translate(x, y); g.scale(s, s);
  const lente = (cx) => { g.beginPath(); k.redondo(g, cx - 135, -105, 270, 210, 80); };
  const marco = () => {
    lente(-160); lente(160);
  };
  if (relleno > 0) {
    g.save(); g.globalAlpha *= relleno;
    // sombra
    g.save(); g.translate(14, 30); g.filter = "blur(18px)"; g.fillStyle = "rgba(0,0,0,0.35)"; lente(-160); g.fill(); lente(160); g.fill(); g.restore();
    for (const cx of [-160, 160]) {
      // el cristal: azul claro con su reflejo
      lente(cx);
      const cr = g.createLinearGradient(cx - 135, -105, cx + 135, 105);
      cr.addColorStop(0, "rgba(160,215,255,0.55)"); cr.addColorStop(0.5, "rgba(90,150,230,0.35)"); cr.addColorStop(1, "rgba(60,110,200,0.5)");
      g.fillStyle = cr; g.fill();
      g.save(); lente(cx); g.clip();
      g.fillStyle = "rgba(255,255,255,0.45)"; g.beginPath(); g.moveTo(cx - 120, -60); g.lineTo(cx - 60, -105); g.lineTo(cx - 20, -105); g.lineTo(cx - 120, -10); g.fill();
      // el vaho: sube desde abajo, blanco lechoso con gotitas
      if (emp > 0) {
        const h = 230 * emp;
        const vg = g.createLinearGradient(0, 110 - h, 0, 110);
        vg.addColorStop(0, "rgba(240,246,255,0)"); vg.addColorStop(0.35, `rgba(240,246,255,${0.85 * emp})`); vg.addColorStop(1, `rgba(250,252,255,${0.95 * emp})`);
        g.fillStyle = vg; g.fillRect(cx - 140, -110, 280, 220);
        const az = k.azar(cx + 500);
        for (let i = 0; i < 26; i++) { const gx = cx - 125 + az() * 250, gy = 100 - az() * h; g.fillStyle = `rgba(255,255,255,${0.7 * emp})`; g.beginPath(); g.arc(gx, gy, 3 + az() * 6, 0, Math.PI * 2); g.fill(); }
      }
      g.restore();
    }
    // la montura: carey vino con brillo
    g.lineWidth = 30; g.lineJoin = "round";
    const mt = g.createLinearGradient(0, -120, 0, 120); mt.addColorStop(0, "#d2455f"); mt.addColorStop(0.5, "#9c1f3a"); mt.addColorStop(1, "#5e0f22");
    g.strokeStyle = mt; marco(); lente(-160); g.stroke(); lente(160); g.stroke();
    g.beginPath(); g.moveTo(-28, -30); g.quadraticCurveTo(0, -58, 28, -30); g.stroke();
    g.beginPath(); g.moveTo(-292, -70); g.lineTo(-330, -84); g.stroke(); g.beginPath(); g.moveTo(292, -70); g.lineTo(330, -84); g.stroke();
    g.strokeStyle = "rgba(255,200,215,0.6)"; g.lineWidth = 6;
    g.beginPath(); g.arc(-160, 0, 118, -2.6, -1.6); g.stroke(); g.beginPath(); g.arc(160, 0, 118, -2.6, -1.6); g.stroke();
    g.restore();
  }
  if (trazo != null && trazo > 0) {
    const a = Math.min(1, trazo / 0.45), b = k.tramo(trazo, 0.4, 0.85), c = k.tramo(trazo, 0.8, 1);
    dibujoLapiz(g, a, () => lente(-160), 880);
    if (b > 0) dibujoLapiz(g, b, () => lente(160), 880);
    if (c > 0) dibujoLapiz(g, c, () => { g.beginPath(); g.moveTo(-28, -30); g.quadraticCurveTo(0, -58, 28, -30); g.moveTo(-292, -70); g.lineTo(-330, -84); g.moveTo(292, -70); g.lineTo(330, -84); }, 140);
  }
  g.restore();
}

// Un trazo de lápiz cian que se va dibujando (u: 0..1) a lo largo del camino.
export function dibujoLapiz(g, u, camino, largo = 1900) {
  g.save(); g.strokeStyle = "rgba(120,230,255,0.95)"; g.lineWidth = 7; g.lineCap = "round"; g.lineJoin = "round";
  g.shadowColor = "rgba(90,220,255,0.9)"; g.shadowBlur = 18;
  g.setLineDash([largo * u, largo * 2]); camino(); g.stroke(); g.restore();
}

// ---------------------------------------------------------------- la muela
// Centro (x, y), escala s (a 1 mide ~360 de alto). frio: 0..1 la escarcha azul; dolor: 0..1 el rayo rojo dentro.
export function muela(g, x, y, s, frio = 0, dolor = 0) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const forma = () => {
    g.beginPath(); g.moveTo(-150, -110);
    g.bezierCurveTo(-170, -200, -60, -210, 0, -160); g.bezierCurveTo(60, -210, 170, -200, 150, -110);
    g.bezierCurveTo(140, -20, 120, 30, 100, 90); g.bezierCurveTo(85, 180, 60, 200, 40, 190);
    g.bezierCurveTo(20, 150, 15, 80, 0, 70); g.bezierCurveTo(-15, 80, -20, 150, -40, 190);
    g.bezierCurveTo(-60, 200, -85, 180, -100, 90); g.bezierCurveTo(-120, 30, -140, -20, -150, -110); g.closePath();
  };
  g.save(); g.translate(12, 24); g.filter = "blur(16px)"; forma(); g.fillStyle = "rgba(0,0,0,0.35)"; g.fill(); g.restore();
  forma();
  const mg = g.createLinearGradient(-160, -200, 160, 200);
  mg.addColorStop(0, "#ffffff"); mg.addColorStop(0.5, "#f1ece3"); mg.addColorStop(1, "#c9bfae");
  g.fillStyle = mg; g.fill();
  g.save(); forma(); g.clip();
  if (frio > 0) { const fg = g.createLinearGradient(0, -200, 0, 200); fg.addColorStop(0, `rgba(120,200,255,${0.75 * frio})`); fg.addColorStop(1, `rgba(170,225,255,${0.25 * frio})`); g.fillStyle = fg; g.fillRect(-200, -220, 400, 440); }
  if (dolor > 0) {
    g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, 0, 20, 360, "255,60,60", 0.8 * dolor);
    g.strokeStyle = `rgba(255,70,70,${dolor})`; g.lineWidth = 12; g.lineJoin = "round";
    g.beginPath(); g.moveTo(-20, -120); g.lineTo(25, -50); g.lineTo(-15, -10); g.lineTo(30, 60); g.lineTo(5, 130); g.stroke(); g.restore();
  }
  g.fillStyle = "rgba(255,255,255,0.8)"; g.beginPath(); g.ellipse(-80, -130, 40, 18, -0.5, 0, Math.PI * 2); g.fill();
  g.restore();
  g.strokeStyle = "rgba(120,100,80,0.5)"; g.lineWidth = 5; forma(); g.stroke();
  // los cristalitos de hielo
  if (frio > 0) {
    const az = k.azar(77);
    g.strokeStyle = `rgba(220,245,255,${frio})`; g.lineWidth = 5; g.lineCap = "round";
    for (let i = 0; i < 6; i++) {
      const a = az() * Math.PI * 2, r = 210 + az() * 60, cx = Math.cos(a) * r, cy = Math.sin(a) * r * 0.9, tam = 22 + az() * 16;
      for (let j = 0; j < 3; j++) { const b = j * Math.PI / 3 + frio; g.beginPath(); g.moveTo(cx - Math.cos(b) * tam, cy - Math.sin(b) * tam); g.lineTo(cx + Math.cos(b) * tam, cy + Math.sin(b) * tam); g.stroke(); }
    }
  }
  g.restore();
}

// ---------------------------------------------------------------- las portadas (un reel en la vitrina)
// Una portada vertical de W × H en (x, y) (esquina), con su fondo, el dibujo y la pregunta arriba.
export const PW = 440, PH = 782;
export function portada(g, x, y, tipo, t, o = {}) {
  g.save(); g.translate(x, y);
  g.save(); k.redondo(g, 0, 0, PW, PH, 28); g.clip();
  if (tipo === "optica") {
    const fg = g.createLinearGradient(0, 0, 0, PH); fg.addColorStop(0, "#1b2a5e"); fg.addColorStop(1, "#0c1230"); g.fillStyle = fg; g.fillRect(0, 0, PW, PH);
    k.brillo(g, PW / 2, PH * 0.6, 500, "120,180,255", 0.4);
    gafas(g, PW / 2, PH * 0.62, 0.6, { empana: o.empana ?? 0.4 });
    titulo(g, "¿Por qué se empañan", "LAS GAFAS?");
  } else {
    const fg = g.createLinearGradient(0, 0, 0, PH); fg.addColorStop(0, "#12434f"); fg.addColorStop(1, "#071a22"); g.fillStyle = fg; g.fillRect(0, 0, PW, PH);
    k.brillo(g, PW / 2, PH * 0.62, 500, o.dolor > 0.3 ? "255,90,90" : "120,220,255", 0.4);
    muela(g, PW / 2, PH * 0.64, 0.75, o.frio ?? 0.3, o.dolor ?? 0);
    titulo(g, "¿Por qué duele la muela", "CON EL FRÍO?");
  }
  g.restore();
  g.strokeStyle = "rgba(255,255,255,0.25)"; g.lineWidth = 4; k.redondo(g, 2, 2, PW - 4, PH - 4, 26); g.stroke();
  g.restore();
}
function titulo(g, l1, l2) {
  const vg = g.createLinearGradient(0, 0, 0, 300); vg.addColorStop(0, "rgba(0,0,0,0.7)"); vg.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = vg; g.fillRect(0, 0, PW, 300);
  textoCabe(g, l1, PW / 2, 92, 40, PW - 40, "#fff", 800);
  textoCabe(g, l2, PW / 2, 150, 58, PW - 30, "#ffd23f", 900);
}

// Una insignia: círculo de color con su icono y un texto, para lo que pasa alrededor del celular.
export function insignia(g, x, y, s, texto1, color, icono, al = 1) {
  if (al <= 0.003) return;
  g.save(); g.globalAlpha *= al; g.translate(x, y); g.scale(s, s);
  g.font = "800 40px Figtree"; const w = g.measureText(texto1).width + 150;
  g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 30; g.shadowOffsetY = 10;
  k.redondo(g, 0, -46, w, 92, 46); g.fillStyle = "rgba(14,12,30,0.88)"; g.fill();
  g.shadowColor = "rgba(0,0,0,0)";
  g.strokeStyle = `rgba(${color},0.7)`; g.lineWidth = 3; k.redondo(g, 1.5, -44.5, w - 3, 89, 44.5); g.stroke();
  g.fillStyle = `rgb(${color})`; g.beginPath(); g.arc(46, 0, 32, 0, Math.PI * 2); g.fill();
  g.strokeStyle = "#fff"; g.fillStyle = "#fff"; g.lineWidth = 7; g.lineCap = "round"; g.lineJoin = "round";
  icono(g, 46, 0);
  g.textBaseline = "middle"; g.fillStyle = "#fff"; g.fillText(texto1, 96, 2);
  g.restore();
}
export const ICONOS = {
  ok: (g, x, y) => { g.beginPath(); g.moveTo(x - 14, y + 1); g.lineTo(x - 4, y + 12); g.lineTo(x + 15, y - 11); g.stroke(); },
  guardar: (g, x, y) => { g.beginPath(); g.moveTo(x - 11, y - 15); g.lineTo(x + 11, y - 15); g.lineTo(x + 11, y + 15); g.lineTo(x, y + 6); g.lineTo(x - 11, y + 15); g.closePath(); g.fill(); },
  enviar: (g, x, y) => { g.beginPath(); g.moveTo(x - 15, y - 2); g.lineTo(x + 16, y - 14); g.lineTo(x + 4, y + 16); g.lineTo(x, y + 3); g.closePath(); g.fill(); },
};

// Una X roja que se dibuja en dos trazos (u: 0..1), centrada en (x, y), de lado d.
export function equis(g, x, y, d, u) {
  if (u <= 0) return;
  g.save(); g.strokeStyle = "#ff2d2d"; g.lineWidth = d * 0.12; g.lineCap = "round"; g.shadowColor = "rgba(120,0,0,0.6)"; g.shadowBlur = 20;
  const a = Math.min(1, u * 2), b = Math.max(0, u * 2 - 1);
  g.beginPath(); g.moveTo(x - d / 2, y - d / 2); g.lineTo(x - d / 2 + d * a, y - d / 2 + d * a); g.stroke();
  if (b > 0) { g.beginPath(); g.moveTo(x + d / 2, y - d / 2); g.lineTo(x + d / 2 - d * b, y - d / 2 + d * b); g.stroke(); }
  g.restore();
}

export { suave, tramo, mez };
