// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-puerta.js";
import { momentos as m2 } from "./video/planos/02-espejo.js";
import { momentos as m3 } from "./video/planos/03-mio.js";
import { momentos as m4 } from "./video/planos/04-tonos.js";
import { momentos as m5 } from "./video/planos/05-dos.js";
import { momentos as m6 } from "./video/planos/06-cierre.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// 1. la puerta
pon("timbre", 0.05, { db: -15, que: "el timbre" });
pon("papel", m1.paquete, { db: -14, que: "la caja" });
pon("aire", m1.envio, { db: -15, que: "no pagué envío" });
pon("desliza", 4.72, { db: -15, que: "la puerta" });
pon("madera", m1.sacude, { db: -14, que: "sacude la caja" });
pon("tic", 6.4, { db: -15, que: "desconfianza" });
pon("aprieta", m1.gratis, { db: -12, que: "sello envío gratis" });
pon("sube", m1.abre, { db: -13, que: "abre: la luz rosa" });
// 2. el espejo
pon("desliza", m2.letrero + 0.1, { db: -15, que: "5 minutos después" });
pon("cristal", m2.puesto, { db: -13, que: "brillo" });
pon("aire", m2.espejo, { db: -14, que: "el espejo" });
// 3. «este es mío»
pon("aire", 15.6, { db: -15, que: "entra el plano" });
pon("toque", 16.64, { db: -15, que: "este tono" });
pon("cristal", m3.divino, { db: -13, que: "divino" });
pon("toque", m3.mio, { db: -13, que: "el corazón" });
// 4. los cinco tonos
for (let i = 0; i < 5; i++) pon("tic", v.frase(6).inicio + i * 0.22 + 0.1, { db: -15, que: `tono ${i + 1}` });
pon("cristal", m4.cinco, { db: -12, que: "se encienden" });
// 5. pido dos
pon("golpe", m5.dos, { db: -14, que: "x2" });
pon("desliza", m5.mi, { db: -14, que: "uno para mí" });
pon("desliza", m5.tia - 0.5, { db: -14, que: "otro para la tía" });
// 6. el cierre
pon("sube", v.frase(8).inicio + 0.15, { db: -14, que: "sale el gloss" });
pon("aprieta", m6.gratis, { db: -12, que: "sello" });
pon("cash", m6.colombia, { db: -16, que: "toda Colombia" });
pon("toque", m6.mama, { db: -14, que: "corazón" });
pon("clic", m6.etiqueta, { db: -13, que: "etiqueta" });

export default e;
