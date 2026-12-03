// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-obsidiana.js";
import { momentos as m2 } from "./video/planos/02-metal.js";
import { momentos as m3 } from "./video/planos/03-plata.js";
import { momentos as m4 } from "./video/planos/04-refleja.js";
import { momentos as m5 } from "./video/planos/05-espejo-gloss.js";
import { momentos as m6 } from "./video/planos/06-ves.js";
import { momentos as m7 } from "./video/planos/07-marca.js";
import { momentos as m8 } from "./video/planos/08-cierre.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// 1. la obsidiana
pon("aire", 0, { ancla: "empieza", db: -13, vel: 0.7, que: "la cueva" });
pon("cristal", m1.cara + 0.1, { db: -13, que: "la cara en la piedra" });
pon("aire", v.frase(2).inicio, { db: -14, vel: 0.8, que: "la cámara entra" });
pon("roca", v.frase(2).t("piedras"), { db: -14, vel: 1.1, que: "las piedras" });
pon("tierra", m1.volcan, { db: -12, que: "el volcán" });
pon("roca", m1.pulida - 0.05, { db: -12, que: "la piedra pulida" });
pon("desliza", m1.pulida + 0.35, { db: -14, vel: 0.9, que: "la pulen" });
pon("tic", m1.anos, { db: -14, que: "los años" });
pon("aire", v.frase(2).t("anos") + 0.3, { db: -15, vel: 0.7, que: "pasa el tiempo" });
// 2. el metal
pon("metal", m2.metal, { db: -12, que: "el espejo de metal" });
pon("metal", m2.cobre, { db: -14, vel: 1.15, que: "cobre" });
pon("metal", m2.bronce, { db: -14, vel: 0.9, que: "bronce" });
// 3. la plata
pon("aire", v.frase(3).t("bronce") + 0.6, { db: -15, vel: 0.7, que: "el bronce gira" });
pon("aire", v.frase(4).inicio + 0.1, { db: -14, vel: 0.8, que: "llega el vidrio" });
pon("golpe-hondo", m3.ano, { db: -11, que: "1835" });
pon("clic", m3.frasco, { db: -13, que: "el frasco" });
pon("toque", m3.frasco + 0.45, { db: -14, que: "el frasco se inclina" });
pon("desliza", m3.vierte, { db: -13, vel: 0.8, que: "vierte la plata" });
pon("tic", v.frase(4).t("capa"), { db: -15, que: "la capa" });
pon("cristal", m3.plata, { db: -12, que: "la plata brilla" });
// 4. refleja
pon("desliza", v.frase(5).t("detras") + 0.35, { db: -14, vel: 0.8, que: "la cámara pasa detrás" });
pon("aire", m4.plata, { db: -14, vel: 0.7, que: "la capa" });
pon("sube", m4.rayos, { db: -13, que: "los rayos vuelven" });
pon("desliza", m4.gira, { db: -13, que: "gira el espejo" });
pon("cristal", v.frase(5).t("ves") + 0.1, { db: -12, que: "te ves" });
// 5. el espejo del gloss
pon("aire", v.frase(6).inicio + 0.1, { db: -14, vel: 0.7, que: "llega el gloss" });
pon("desliza", m5.gira, { db: -12, que: "gira el gloss" });
pon("cristal", m5.espejo + 0.15, { db: -12, que: "el espejo" });
// 6. te ves
pon("aire", m6.sube, { db: -14, que: "sube el gloss" });
pon("enganche", m6.abre + 0.15, { db: -12, que: "se abre la tapa" });
pon("sube", m6.ilumina, { db: -11, que: "se enciende la luz" });
pon("cristal", m6.labios + 0.15, { db: -12, que: "los labios brillan" });
// 7. la marca
pon("aire", m7.llega, { db: -13, que: "llega el gloss" });
pon("clic", m7.logo, { db: -11, que: "llega el logo" });
pon("cristal", m7.brillo + 0.15, { db: -12, que: "destellos dorados" });
pon("cristal", m7.naciste + 0.2, { db: -14, vel: 0.9, que: "destello en el gloss" });
// 8. el cierre
pon("aire", v.frase(9).inicio + 0.15, { db: -14, vel: 0.6, que: "la cámara se acerca" });
pon("cristal", m8.amiga + 0.15, { db: -12, que: "destellos" });

export default e;
