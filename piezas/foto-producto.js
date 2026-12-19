// El producto real, animado: la foto recortada (PNG con fondo transparente, de portal/recortar.py) dibujada como un
// objeto del video: flota, se inclina, tiene su sombra en el piso, un destello que la cruza y, si se quiere, un brillo
// detrás. Así el producto que sale es el de verdad, no uno parecido.
//   import { cargarProducto, fotoProducto } from "#piezas/foto-producto.js";
//   const FRASCO = await cargarProducto(new URL("../fotos/frasco.png", import.meta.url));
//   fotoProducto(g, FRASCO, 540, 1500, 900, { t, flota: 1, destello: k.tramo(t, t0, t0 + 0.7), brillo: "255,200,220" });
// (x, y): el centro de la BASE del producto (donde toca el piso); alto: su alto en píxeles del video.
// o: { t (para flotar), flota (0 a 1), ang (giro, en radianes), destello (0 a 1: la franja de luz cruza de izquierda a
//      derecha), brillo ("r,g,b" detrás), brilloAl (0.45), sombra (1), al (1), escalaX (1; -1 la voltea) }
import * as k from "#kit";
import { createCanvas, loadImage } from "@napi-rs/canvas";
import { readFileSync } from "node:fs";

export async function cargarProducto(url) {
  const img = await loadImage(readFileSync(url));
  return { img, w: img.width, h: img.height, capa: createCanvas(img.width, img.height) };
}

export function fotoProducto(g, P, x, y, alto, o = {}) {
  const al = o.al ?? 1;
  if (al <= 0.003 || !P) return;
  const s = alto / P.h, ancho = P.w * s;
  const sube = (o.flota ?? 0) * (10 + 10 * Math.sin((o.t ?? 0) * 2.2));
  g.save(); g.globalAlpha *= al;
  // la sombra en el piso (se achica cuando flota)
  if ((o.sombra ?? 1) > 0) {
    const r = ancho * 0.46 * (1 - sube / 160);
    const sg = g.createRadialGradient(x, y, 0, x, y, r);
    sg.addColorStop(0, `rgba(0,0,0,${0.38 * (o.sombra ?? 1)})`); sg.addColorStop(1, "rgba(0,0,0,0)");
    g.save(); g.translate(x, y); g.scale(1, 0.16); g.translate(-x, -y); g.fillStyle = sg; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); g.restore();
  }
  if (o.brillo) k.brillo(g, x, y - alto * 0.5 - sube, Math.max(ancho, alto) * 1.1, o.brillo, o.brilloAl ?? 0.45);
  g.translate(x, y - sube); g.rotate(o.ang ?? 0); g.scale(o.escalaX ?? 1, 1);
  // el destello: una franja de luz, solo dentro de la silueta del producto
  const d = o.destello ?? 0;
  if (d > 0 && d < 1) {
    const c = P.capa.getContext("2d");
    c.globalCompositeOperation = "source-over"; c.clearRect(0, 0, P.w, P.h); c.drawImage(P.img, 0, 0);
    const cx = -P.w * 0.4 + d * P.w * 1.8;
    const lg = c.createLinearGradient(cx - P.w * 0.25, 0, cx + P.w * 0.25, P.h * 0.3);
    lg.addColorStop(0, "rgba(255,255,255,0)"); lg.addColorStop(0.5, "rgba(255,255,255,0.55)"); lg.addColorStop(1, "rgba(255,255,255,0)");
    c.globalCompositeOperation = "source-atop"; c.fillStyle = lg; c.fillRect(0, 0, P.w, P.h);
    g.drawImage(P.capa, -ancho / 2, -alto, ancho, alto);
  } else g.drawImage(P.img, -ancho / 2, -alto, ancho, alto);
  g.restore();
}
