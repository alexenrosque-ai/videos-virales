// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-visor.js";
import { momentos as m2 } from "./video/planos/02-flash.js";
import { momentos as m3 } from "./video/planos/03-pregunta.js";
import { momentos as m4 } from "./video/planos/04-respuesta.js";
import { momentos as m5 } from "./video/planos/05-marca.js";
import { momentos as m6 } from "./video/planos/06-cierre.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// 1. el visor
pon("desliza", m1.llegan, { ancla: "empieza", db: -13, vel: 1.1, que: "llegan corriendo" });
pon("tic", m1.doce, { db: -13, que: "las 12:00" });
pon("empujon", m1.apretados + 0.1, { db: -14, que: "se aprietan" });
pon("cristal", m1.arbolito + 0.05, { db: -13, que: "el arbolito chispea" });
pon("aire", m1.tio - 0.05, { db: -14, vel: 0.8, que: "la cámara se aleja al celular" });
// 2. el flash
pon("clic", m2.flash, { db: -11, que: "el obturador" });
pon("hueco", m2.palidos, { db: -14, que: "pálidos" });
pon("tic", m2.ojerosos, { db: -15, que: "ojerosos" });
pon("aire", m2.menos - 0.1, { db: -14, vel: 0.9, que: "la cámara va a la mamá" });
pon("cristal", m2.brillando + 0.1, { db: -12, que: "brillando" });
// 3. la pregunta
pon("desliza", m3.sube, { db: -13, que: "sube el celular" });
pon("hueco", m3.palidos, { db: -15, que: "pálidos" });
pon("cristal", m3.brillando + 0.1, { db: -13, que: "brillando" });
// 4. la respuesta y el guiño
pon("clic", m4.flash, { db: -12, que: "el flash" });
pon("cristal", m4.brillar + 0.3, { db: -11, que: "el punto de luz" });
pon("toque", m4.prepare + 0.1, { db: -14, que: "yo me preparé" });
pon("tic", m4.guino + 0.2, { db: -13, que: "el guiño" });
pon("sube", m4.mano - 0.2, { db: -13, que: "sube el gloss" });
pon("cristal", m4.innata + 0.1, { db: -13, que: "destello en el gloss" });
// 5. la marca
pon("aire", m5.llega, { db: -13, que: "llega el gloss" });
pon("clic", m5.logo, { db: -11, que: "el logo" });
pon("cristal", m5.brillo + 0.15, { db: -12, que: "destellos" });
pon("cristal", m5.naciste + 0.2, { db: -14, vel: 0.9, que: "destello" });
// 6. el cierre
pon("aire", v.frase(9).inicio + 0.35, { db: -15, vel: 0.8, que: "la cámara entra a la hija" });
pon("toque", m6.amiga, { db: -14, que: "el aro" });
pon("hueco", m6.palida, { db: -15, que: "pálida" });
pon("aire", m6.doce - 0.3, { db: -14, vel: 0.7, que: "la cámara se aleja" });

// rellenos: que nada quede mudo más de 2 s
pon("late", 3.4, { db: -15, que: "la hora cambia, medianoche" });
pon("aire", 9.9, { db: -15, vel: 0.8, que: "la foto se ladea" });

export default e;
