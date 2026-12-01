// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-tapa.js";
import { momentos as m2 } from "./video/planos/02-labios.js";
import { momentos as m3 } from "./video/planos/03-espejo.js";
import { momentos as m4 } from "./video/planos/04-lugares.js";
import { momentos as m5 } from "./video/planos/05-mejor.js";
import { momentos as m6 } from "./video/planos/06-beneficios.js";
import { momentos as m7 } from "./video/planos/07-tuyo.js";
import { momentos as m8 } from "./video/planos/08-marca.js";
import { momentos as m9 } from "./video/planos/09-cierre.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// 1. la tapa
pon("empujon", 0.9, { db: -10, que: "el gloss entra girando y frena" });
pon("cristal", m1.secreto + 0.1, { db: -11, que: "el brillo recorre la tapa" });
pon("enganche", m1.abre, { db: -11, que: "se abre la tapa" });
pon("estallido", m1.enciende + 0.03, { db: -12, lp: 3000, vel: 1.4, que: "se enciende la luz" });
pon("sube", m1.enciende + 0.05, { db: -12, que: "la luz rosa" });
// 2. los labios a oscuras
pon("desliza", m2.varita, { db: -13, que: "entra la varita con luz" });
pon("cristal", m2.labios + 0.1, { db: -14, vel: 1.2, que: "la luz en los labios" });
pon("aire", m2.detalle - 0.4, { db: -14, vel: 0.7, que: "la cámara entra a los labios" });
pon("aire", m2.oscuras - 0.2, { db: -16, vel: 0.5, reves: true, que: "todo se oscurece" });
// 3. el espejo
pon("desliza", m3.gira, { db: -12, que: "el gloss gira" });
pon("cristal", m3.envase + 0.1, { db: -14, vel: 1.1, que: "el brillo baja por el espejo" });
pon("aire", m3.espejo - 0.5, { db: -15, vel: 0.8, que: "la cámara se acerca al espejo" });
pon("cristal", m3.espejo + 0.4, { db: -13, que: "sus labios en el espejo" });
// 4. los lugares
pon("aire", v.frase(5).inicio + 0.3, { db: -15, vel: 0.7, que: "el gloss gira despacio" });
pon("aprieta", m4.mano, { db: -14, vel: 1.2, que: "se encoge al tamaño de bolsillo" });
pon("aire", m4.carro - 0.1, { db: -12, vel: 1.1, que: "entra el carro" });
pon("sube", m4.fiesta - 0.1, { db: -13, que: "entra la fiesta" });
pon("aire", m4.cine - 0.1, { db: -13, vel: 0.9, que: "entra el cine" });
// 5. lo mejor
pon("aire", v.frase(6).t("mejor"), { db: -14, vel: 0.7, que: "la cámara entra a los labios" });
pon("cristal", m5.labios + 0.3, { db: -12, que: "destello" });
// 6. los beneficios
pon("toque", m6.toca, { db: -10, vel: 0.8, que: "la gota toca el labio" });
pon("sube", m6.dura, { db: -14, vel: 0.9, que: "el aro dorado" });
pon("aire", m6.dura + 0.8, { db: -16, vel: 0.6, que: "pasan las luces" });
pon("aprieta", m6.volumen + 0.1, { db: -12, vel: 1.2, reves: true, que: "los labios se inflan" });
pon("cristal", m6.llenos + 0.15, { db: -13, que: "destello" });
// 7. resalta el tuyo
pon("aire", v.frase(10).inicio + 0.1, { db: -15, vel: 0.6, que: "la cámara se aleja" });
pon("sube", m7.resalta, { db: -12, que: "su luz sale de dentro" });
pon("cristal", m7.tuyo + 0.15, { db: -12, que: "destello en los labios" });
// 8. la marca
pon("aire", m8.llega, { db: -13, que: "llega el gloss" });
pon("clic", m8.logo, { db: -11, que: "llega el logo" });
pon("cristal", m8.brillo + 0.15, { db: -12, que: "destellos dorados" });
pon("cristal", m8.naciste + 0.2, { db: -14, vel: 0.9, que: "destello en el gloss" });
// 9. el cierre
pon("aire", v.frase(12).inicio + 0.15, { db: -14, vel: 0.6, que: "la cámara se aleja" });
pon("cristal", m9.amiga + 0.1, { db: -12, que: "el brillo recorre la tapa" });
pon("aire", v.frase(12).t("labial"), { db: -16, vel: 0.5, que: "el gloss gira" });

export default e;
