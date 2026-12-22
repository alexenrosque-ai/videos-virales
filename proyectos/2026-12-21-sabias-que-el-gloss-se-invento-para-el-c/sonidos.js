// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-cine.js";
import { momentos as m2 } from "./video/planos/02-reflectores.js";
import { momentos as m3 } from "./video/planos/03-neon.js";
import { momentos as m4 } from "./video/planos/04-reflector.js";
import { momentos as m5 } from "./video/planos/05-marca.js";
import { momentos as m6 } from "./video/planos/06-cierre.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// 1. el cine
pon("clic", m1.foco, { ancla: "empieza", db: -11, que: "se enciende el foco" });
pon("cristal", m1.cine + 0.1, { db: -14, que: "cine" });
pon("tic", m1.cien, { db: -13, que: "1930" });
pon("desliza", m1.maquillador, { db: -13, que: "entra el pincel" });
pon("cristal", m1.jugosas + 0.1, { db: -12, que: "le brillan los labios" });
pon("aire", m1.pantalla, { db: -14, vel: 0.8, que: "la cámara se aleja a la sala" });
// 2. los reflectores
pon("cristal", m2.brillaban + 0.15, { db: -13, que: "destello" });
pon("golpe", m2.reflectores, { db: -14, que: "golpe de luz" });
pon("clic", m2.apagan, { db: -11, que: "se apagan" });
// 3. neón
pon("estallido", m3.color + 0.15, { db: -15, que: "fogonazo a color" });
pon("aire", m3.llega, { db: -14, que: "llega el gloss" });
pon("cristal", m3.innata + 0.2, { db: -13, que: "destello" });
pon("clic", m3.luz, { db: -12, que: "se abre y se enciende" });
// 4. el reflector
pon("sube", m4.entra, { db: -14, que: "entra la varita" });
pon("aire", m4.ilumina, { db: -15, vel: 0.9, que: "cae el cono de luz" });
pon("golpe", m4.reflector, { db: -15, que: "golpe de luz" });
pon("cristal", m4.cine + 0.15, { db: -13, que: "destello" });
// 5. la marca
pon("clic", m5.logo, { db: -12, que: "el logo" });
pon("cristal", m5.brillo + 0.1, { db: -13, que: "destello" });
pon("cristal", m5.naciste + 0.15, { db: -15, vel: 0.9, que: "chispitas" });
// 6. el cierre
pon("tic", m6.amiga + 0.2, { db: -14, que: "parpadea" });
pon("cristal", m6.divina + 0.15, { db: -14, que: "destello" });
pon("clic", m6.flash, { db: -10, que: "el flash de la foto" });

// relleno: que nada quede mudo más de 2 s
pon("aire", 5.9, { db: -15, vel: 0.8, que: "la cámara entra a la boca" });

export default e;
