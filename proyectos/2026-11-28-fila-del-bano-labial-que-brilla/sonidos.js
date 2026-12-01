// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-hook.js";
import { momentos as m2 } from "./video/planos/02-bano.js";
import { momentos as m3 } from "./video/planos/03-labios.js";
import { momentos as m4 } from "./video/planos/04-bolsos.js";
import { momentos as m5 } from "./video/planos/05-ella.js";
import { momentos as m6 } from "./video/planos/06-producto.js";
import { momentos as m7 } from "./video/planos/07-cierre.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// 1. el pasillo: el vuelo junto a la fila, la subida y el lanzarse a la puerta
pon("aire", 0, { ancla: "empieza", db: -10, vel: 0.85, que: "la cámara vuela junto a la fila" });
pon("aire", m1.eterna, { db: -13, vel: 0.65, que: "la cámara sube sobre la fila" });
pon("empujon", m1.blanco, { db: -8, que: "se lanza a la puerta y se abre en blanco" });
// 2. el baño: los «LIBRE» que se encienden y los bombillos del espejo
m2.libres.forEach((t, i) => pon("clic", t, { db: -14 - (i % 2), vel: 1 + i * 0.04, que: "un «LIBRE» se enciende" }));
pon("cristal", m2.luz, { db: -11, que: "los bombillos se encienden" });
// 3. los labios a oscuras: el haz que pasa y el que se para; el círculo en la mancha
pon("aire", v.t("oscuridad") + 0.3, { db: -16, vel: 0.7, que: "un haz cruza la boca" });
pon("aire", m3.para - 0.3, { db: -14, vel: 0.8, que: "el haz llega y se para" });
pon("clic", m3.corrio + 0.15, { db: -12, que: "el círculo marca el labial corrido" });
// 4. los bolsos: los cierres que se abren, los labiales que salen, la cámara que se acerca y la luz que baja
m4.abre.forEach((t, i) => i % 2 === 0 && pon("enganche", t + 0.2, { db: -14, vel: 1 + i * 0.05, que: "un bolso se abre" }));
pon("desliza", m4.sale[0] + 0.25, { db: -14, que: "salen los labiales" });
pon("desliza", m4.sale[3] + 0.25, { db: -16, vel: 1.1, que: "salen los labiales" });
pon("aire", m4.opaco - 0.1, { db: -13, vel: 0.6, que: "la cámara se acerca al labial" });
pon("aire", v.t("ni") + 0.2, { db: -17, vel: 0.5, reves: true, que: "la luz baja y se pierde" });
// 5. ella: la risa, el bolso, el gloss que sale y brilla, la luz que alumbra, se lo pone, la miran, baila
pon("aire", v.frase(7).inicio + 0.2, { db: -15, vel: 0.8, que: "aparece ella en la pista" });
pon("aire", v.frase(9).t("oscuridad"), { db: -14, vel: 0.6, reves: true, que: "la pista se apaga" });
pon("desliza", m5.pone + 1.2, { db: -16, vel: 1.1, que: "la varita recorre los labios" });
pon("cristal", v.frase(10).t("pista") + 0.1, { db: -14, vel: 1.2, que: "los labios quedan brillando" });
pon("sube", v.frase(11).t("ella") + 0.05, { db: -16, vel: 0.9, que: "ella empieza a bailar" });
pon("aire", m5.rie + 0.15, { db: -16, vel: 1.1, que: "echa la cabeza atrás riéndose" });
pon("enganche", m5.abre + 0.1, { db: -14, que: "abre su bolso" });
pon("desliza", m5.saca + 0.2, { db: -13, que: "sale el gloss" });
pon("cristal", m5.brillo, { db: -11, que: "el destello en el gloss" });
pon("sube", m5.alumbra, { db: -9, que: "se enciende la luz del gloss" });
pon("cristal", m5.alumbra + 0.05, { db: -12, vel: 0.8, que: "se enciende la luz del gloss" });
pon("desliza", m5.pone, { db: -15, vel: 0.8, que: "la varita va a los labios" });
pon("clic", m5.notan, { db: -13, que: "las de alrededor se encienden" });
pon("aire", v.t("mientras") + 0.1, { db: -13, vel: 0.6, que: "la cámara se aleja" });
pon("sube", m5.baila, { db: -15, vel: 1.1, que: "ella baila" });
// 6. el producto: llega, el reflejo, se abre y alumbra, los corazones, la cuenta
pon("aire", m6.llega + 0.05, { db: -12, que: "el gloss llega flotando" });
pon("cristal", v.frase(12).t("buscar") + 0.1, { db: -14, vel: 1.1, que: "el reflejo en la tapa" });
pon("sube", m6.trae, { db: -9, que: "la tapa se abre y alumbra" });
pon("cristal", m6.trae + 0.08, { db: -12, vel: 0.8, que: "la luz se enciende" });
m6.corazones.slice(0, 4).forEach((t, i) => pon("toque", t + 0.1, { db: -16, vel: 1 + i * 0.08, que: "sube un corazón" }));
pon("cash", m6.cuenta + 0.1, { db: -11, que: "aparece @somosinnata" });
// 7. el cierre: la cámara se aleja sobre la fila; llega la luz rosa
pon("aire", v.frase(14).inicio + 0.15, { db: -12, vel: 0.6, que: "la cámara se aleja sobre la fila" });
pon("sube", m7.amiga, { db: -14, que: "la luz rosa llega a la fila" });

export default e;
