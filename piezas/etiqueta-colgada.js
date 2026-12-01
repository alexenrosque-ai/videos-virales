// La etiqueta colgada (pieza compartida; para precios, ofertas y sellos: «PAGO ÚNICO», «PRECIO DE HOY», «AGENCIA
// US$300»): una etiqueta de punta arriba con su agujero, colgada de un hilo corto desde un clavito, que se balancea.
// (x, y): el clavito; ponlo debajo de los subtítulos (y > 482) para que el hilo no los cruce. Para que caiga al entrar:
// y desde fuera del cuadro (y - 900) hasta su lugar con k.entra, y giro: balanceo(t - t0).
// o: { hilo (110), ancho (600), alto (430), fondo ("amarilla", "blanca" o un color), giro, escala, brillo ("r,g,b"),
//      brilloAl (0 a 1), lineas: [{ texto, y (desde la punta), tam, peso (900), color }],
//      franja: { texto, e (0 a 1: aparece), y } }: la franja oscura de abajo («DE POR VIDA»).
//   import { etiquetaColgada, balanceo } from "#piezas/etiqueta-colgada.js";
//   etiquetaColgada(g, 540, 500 - 700 * (1 - k.entra(k.tramo(t, t0, t0 + 0.3))), { giro: balanceo(t - t0 - 0.2), lineas: [
//     { texto: "PAGO ÚNICO", y: 190, tam: 82 }, { texto: "una sola vez", y: 268, tam: 44, peso: 700 }],
//     franja: { texto: "DE POR VIDA", e: k.entra(k.tramo(t, t1, t1 + 0.3)) } });
import * as k from "#kit";

// El vaivén de algo colgado que se va quietando: dt, los segundos desde que empezó a moverse.
export function balanceo(dt, amp = 0.35, frec = 7, amort = 2.2) {
  return dt <= 0 ? 0 : amp * Math.exp(-amort * dt) * Math.sin(frec * dt);
}

const FONDOS = { amarilla: ["#ffe24a", "#f0b400"], blanca: ["#f4f4f0", "#e6e6e0"] };

export function etiquetaColgada(g, x, y, o = {}) {
  const W = (o.ancho ?? 600) / 2, H = o.alto ?? 430, hilo = o.hilo ?? 110;
  const [f1, f2] = FONDOS[o.fondo ?? "amarilla"] ?? [o.fondo, o.fondo];
  g.save(); g.translate(x, y); g.rotate(o.giro ?? 0);
  // el clavito y el hilo
  g.beginPath(); g.arc(0, 0, 10, 0, Math.PI * 2); g.fillStyle = "#c9ccd2"; g.fill();
  g.strokeStyle = "rgba(255,255,255,0.75)"; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, hilo); g.stroke();
  g.translate(0, hilo); const e = o.escala ?? 1; g.scale(e, e);
  if (o.brillo) k.brillo(g, 0, H / 2, Math.max(W * 4, 1000), o.brillo, o.brilloAl ?? 0.35);
  // la etiqueta: punta arriba, esquinas de abajo redondeadas
  g.beginPath(); g.moveTo(0, 0); g.lineTo(W, 90); g.lineTo(W, H - 30); g.quadraticCurveTo(W, H, W - 30, H); g.lineTo(-W + 30, H); g.quadraticCurveTo(-W, H, -W, H - 30); g.lineTo(-W, 90); g.closePath();
  const c = g.createLinearGradient(0, 0, 0, H); c.addColorStop(0, f1); c.addColorStop(1, f2);
  g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 40; g.shadowOffsetY = 16; g.fillStyle = c; g.fill(); g.shadowColor = "rgba(0,0,0,0)";
  g.save(); g.clip(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.1; g.drawImage(k.manchas, -W, 0, 2 * W, H); g.restore();
  g.beginPath(); g.arc(0, 58, 20, 0, Math.PI * 2); g.fillStyle = "rgba(10,10,14,0.9)"; g.fill();
  // las líneas de texto (cada una se achica si no entra)
  g.textAlign = "center"; g.textBaseline = "middle";
  for (const l of o.lineas ?? []) {
    g.font = `${l.peso ?? 900} ${l.tam}px Figtree`;
    const ancho = g.measureText(l.texto).width, cabe = Math.min(1, (2 * W - 50) / ancho);
    g.save(); g.translate(0, l.y); g.scale(cabe, cabe); g.fillStyle = l.color ?? "#14130c"; g.fillText(l.texto, 0, 0); g.restore();
  }
  const fr = o.franja;
  if (fr && (fr.e ?? 1) > 0) {
    g.save(); g.translate(0, fr.y ?? H - 78); const fe = fr.e ?? 1; g.scale(fe, fe);
    g.font = "900 46px Figtree"; const fw = Math.min(2 * W - 60, g.measureText(fr.texto).width + 80);
    k.redondo(g, -fw / 2, -40, fw, 80, 40); g.fillStyle = "#14130c"; g.fill();
    g.fillStyle = "#ffd500"; g.fillText(fr.texto, 0, 3);
    g.restore();
  }
  g.restore();
}
