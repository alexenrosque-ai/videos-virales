// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-tapa.js";
import { momentos as m2 } from "./video/planos/02-bombillo.js";
import { momentos as m3 } from "./video/planos/03-tapa-led.js";
import { momentos as m4 } from "./video/planos/04-chip.js";
import { momentos as m5 } from "./video/planos/05-abre.js";
import { momentos as m6 } from "./video/planos/06-espejo.js";
import { momentos as m7 } from "./video/planos/07-marca.js";
import { momentos as m8 } from "./video/planos/08-cierre.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// 1. la tapa se enciende
pon("aire", 0, { ancla: "empieza", db: -12, vel: 0.7, que: "la cámara baja hacia la tapa" });
pon("sube", m1.luz, { db: -9, que: "la luz estalla en la tapa" });
pon("cristal", m1.tapa + 0.2, { db: -13, que: "el brillo recorre la tapa" });
// 2. el bombillo
pon("aire", m2.baja, { db: -13, vel: 0.8, que: "baja el bombillo" });
pon("cristal", m2.choca, { db: -9, vel: 0.8, que: "el bombillo choca con la tapa" });
pon("golpe", m2.choca + 0.02, { db: -14, que: "el golpe" });
pon("aire", v.frase(2).t("enorme"), { db: -15, vel: 0.6, que: "el bombillo crece" });
pon("estallido", m2.quema + 0.05, { db: -15, lp: 1800, vel: 1.3, que: "se pone al rojo" });
pon("aire", m2.calor - 0.2, { db: -14, vel: 0.5, que: "las ondas de calor" });
pon("clic", m2.luz + 0.05, { db: -15, vel: 1.3, que: "el rayito de luz" });
// 3. la tapa en rayos X
pon("aire", v.frase(4).inicio + 0.1, { db: -14, vel: 0.7, que: "la cámara se acerca a la tapa" });
pon("sube", m3.rayos - 0.1, { db: -15, vel: 1.2, que: "los rayos X" });
pon("clic", m3.led + 0.05, { db: -11, que: "el aro marca el LED" });
// 4. el chip
pon("toque", m4.chip + 0.05, { db: -14, que: "el chip" });
pon("golpe", m4.cae, { db: -13, vel: 1.4, que: "cae el grano de arroz" });
pon("desliza", m4.corriente - 0.1, { db: -12, vel: 1.3, que: "la corriente corre" });
pon("sube", m4.enciende, { db: -10, que: "el chip se enciende" });
pon("clic", m4.termometro, { db: -13, que: "el termómetro" });
// 5. la tapa se abre
pon("desliza", m5.sube - 0.2, { db: -13, que: "sube el gloss" });
pon("enganche", m5.abre, { db: -12, que: "se abre la tapa" });
pon("sube", m5.ilumina - 0.1, { db: -12, vel: 1.1, que: "la luz le ilumina la cara" });
pon("cristal", m5.labios + 0.2, { db: -12, que: "destello en los labios" });
// 6. el espejo
pon("aire", m6.gira - 0.1, { db: -13, que: "el gloss gira" });
pon("cristal", m6.espejo + 0.3, { db: -12, que: "los labios en el espejo" });
pon("aire", v.frase(7).t("retocarte") - 0.2, { db: -15, vel: 0.7, que: "la cámara se aleja" });
// 7. la marca
pon("aire", m7.llega, { db: -13, que: "llega el gloss" });
pon("clic", m7.logo, { db: -11, que: "llega el logo" });
pon("cristal", m7.brillo + 0.15, { db: -12, que: "destellos dorados" });
pon("cristal", m7.naciste + 0.2, { db: -14, vel: 0.9, que: "destello en el gloss" });
// 8. el cierre
pon("aire", v.frase(9).inicio + 0.15, { db: -14, vel: 0.6, que: "el gloss gira en la oscuridad" });
pon("cristal", m8.amiga + 0.15, { db: -13, que: "el brillo recorre la tapa" });

export default e;
