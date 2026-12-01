// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-sonrisa.js";
import { momentos as m2 } from "./video/planos/02-amiga.js";
import { momentos as m3 } from "./video/planos/03-luces.js";
import { momentos as m4 } from "./video/planos/04-fila.js";
import { momentos as m5 } from "./video/planos/05-gloss.js";
import { momentos as m6 } from "./video/planos/06-baila.js";
import { momentos as m7 } from "./video/planos/07-presta.js";
import { momentos as m8 } from "./video/planos/08-contigo.js";
import { momentos as m9 } from "./video/planos/09-marca.js";
import { momentos as m10 } from "./video/planos/10-cierre.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// 1. la sonrisa
pon("aire", 0, { ancla: "empieza", db: -12, vel: 0.7, que: "el neón barre y la cámara se acerca" });
pon("clic", m1.dientes + 0.05, { db: -10, que: "el círculo marca la mancha" });
// 2. la amiga y sus burbujas
pon("aire", m2.amiga - 0.15, { db: -14, vel: 0.9, que: "entra la amiga" });
m2.burbujas.forEach((t, i) => pon("toque", t + 0.05, { db: -13 - (i % 2), vel: 1 + i * 0.06, que: `burbuja ${i + 1}` }));
// 3. las luces de colores
pon("sube", m3.luces - 0.1, { db: -15, vel: 1.1, que: "el neón cambia de color" });
pon("sube", m3.colores - 0.1, { db: -16, vel: 1.25, que: "otro color" });
pon("golpe-hondo", m3.nada, { db: -14, que: "todo se oscurece" });
// 4. la fila
pon("aire", m4.bano, { db: -13, vel: 0.6, que: "la cámara recorre la fila" });
pon("tic", m4.fila + 0.15, { db: -16, que: "el contador" }); pon("tic", m4.fila + 0.45, { db: -16, vel: 1.1 });
pon("clic", m4.veinte + 0.1, { db: -11, que: "20 en la fila" });
// 5. el gloss
pon("desliza", m5.saca, { db: -12, que: "sube el gloss" });
pon("cristal", m5.innata + 0.15, { db: -12, que: "el destello" });
pon("enganche", m5.abre, { db: -12, que: "se abre la tapa" });
pon("sube", m5.enciende, { db: -10, que: "se enciende la luz" });
pon("aire", v.frase(6).t("ilumina"), { db: -15, vel: 0.7, que: "la cámara se acerca a la sonrisa" });
pon("aire", m5.gira - 0.2, { db: -13, que: "el gloss pasa delante y gira" });
pon("aire", m5.espejo - 0.45, { db: -15, vel: 0.8, que: "la cámara se acerca al espejo" });
pon("cristal", m5.espejo + 0.2, { db: -12, vel: 1.1, que: "la sonrisa en el espejo" });
pon("clic", m5.comprueba + 0.1, { db: -11, que: "el círculo marca la mancha" });
pon("desliza", m5.borra + 0.05, { db: -12, vel: 1.2, que: "la mancha se borra" });
pon("cristal", m5.limpios + 0.1, { db: -13, vel: 1.2, que: "el diente brilla" });
pon("aire", m5.labios - 0.2, { db: -14, vel: 0.8, que: "el gloss se aparta" });
pon("cristal", m5.segundos + 0.15, { db: -11, que: "los labios relucen" });
// 6. baila
pon("toque", m6.toca, { db: -13, vel: 0.9, que: "la gota toca el labio" });
pon("sube", m6.dura - 0.05, { db: -15, vel: 1.1, que: "el aro dorado" });
pon("aprieta", m6.volumen + 0.1, { db: -14, reves: true, que: "los labios se inflan" });
pon("aire", m6.baile - 0.3, { db: -13, vel: 0.7, que: "la cámara se aleja" });
pon("cristal", v.frase(9).t("noche") + 0.15, { db: -15, que: "destello en los labios" });
// 7. la amiga lo pide prestado
pon("toque", m7.burbuja, { db: -13, que: "la burbuja de siempre" });
pon("papel", m7.tacha + 0.15, { db: -13, que: "se tacha" });
pon("toque", m7.pide + 0.05, { db: -12, vel: 1.15, que: "la burbuja nueva" });
pon("desliza", m7.prestado - 0.1, { db: -12, que: "llega el gloss" });
pon("cristal", m7.prestado + 0.3, { db: -12, que: "le brillan los labios" });
// 8. contigo
pon("sube", m8.brillo, { db: -13, que: "el gloss brilla más" });
pon("aire", m8.luces - 0.1, { db: -14, vel: 0.7, que: "las luces giran" });
pon("enganche", m8.cierra + 0.1, { db: -12, vel: 1.1, que: "se cierra la tapa" });
pon("cristal", m8.cierra + 0.35, { db: -13, que: "destello" });
// 9. la marca
pon("aire", m9.llega, { db: -13, que: "llega el gloss" });
pon("clic", m9.logo, { db: -11, que: "llega el logo" });
pon("cristal", m9.brillo + 0.15, { db: -12, que: "destellos dorados" });
pon("cristal", m9.naciste + 0.2, { db: -14, vel: 0.9, que: "destello en el gloss" });
// 10. el cierre
pon("aire", v.frase(13).inicio + 0.15, { db: -14, vel: 0.6, que: "las luces pasan" });
pon("cristal", m10.amiga + 0.15, { db: -13, que: "destello en los labios" });
pon("aire", v.frase(13).t("pregunta"), { db: -15, vel: 0.6, que: "la cámara se acerca" });
pon("clic", m10.dientes + 0.05, { db: -11, que: "el círculo verde" });
pon("cristal", m10.dientes + 0.5, { db: -12, que: "el diente brilla" });

export default e;
