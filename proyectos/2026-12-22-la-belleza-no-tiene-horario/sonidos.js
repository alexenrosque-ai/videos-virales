// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-tele.js";
import { momentos as m2 } from "./video/planos/02-retoque.js";
import { momentos as m3 } from "./video/planos/03-puerta.js";
import { momentos as m4 } from "./video/planos/04-horario.js";
import { momentos as m5 } from "./video/planos/05-marca.js";
import { momentos as m6 } from "./video/planos/06-cierre.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// 1. la novela y el apagón
pon("aire", 0.1, { ancla: "empieza", db: -15, vel: 0.8, que: "la cámara se aleja" });
pon("tic", m1.novela, { db: -14, que: "FIN" });
pon("sube", m1.dormir - 0.2, { db: -14, que: "levanta el control" });
pon("clic", m1.apaga, { db: -9, que: "apaga la tele" });
pon("hueco", m1.apaga + 0.05, { db: -13, que: "a oscuras" });
// 2. el retoquito
pon("cristal", m2.luz + 0.2, { db: -12, que: "se enciende la luz" });
pon("sube", m2.sube, { db: -15, vel: 0.9, que: "sube el gloss" });
pon("cristal", m2.retoque + 0.5, { db: -12, que: "destello en los labios" });
// 3. la puerta
pon("madera", m3.puerta + 0.2, { db: -14, que: "se abre la puerta" });
pon("tic", m3.once, { db: -12, que: "11:00 p. m." });
// 4. la belleza no tiene horario
pon("aire", m4.cara + 0.1, { db: -16, vel: 0.8, que: "la cara de cerca" });
pon("cristal", m4.horario + 0.1, { db: -11, que: "destello" });
// 5. la marca
pon("aire", m5.llega + 0.2, { db: -14, que: "llega el gloss" });
pon("cristal", m5.innata + 0.15, { db: -13, que: "destello en la marca" });
pon("clic", m5.luz - 0.2, { db: -11, que: "se abre y se enciende" });
pon("cristal", m5.brillo, { db: -13, que: "el logo" });
pon("cristal", m5.naciste, { db: -15, vel: 0.9, que: "chispitas" });
// 6. el cierre
pon("aire", m6.cama + 0.1, { db: -15, vel: 0.8, que: "la cama" });
pon("toque", m6.amiga, { db: -13, que: "el corazón" });
pon("desliza", m6.dormir, { db: -15, que: "baja el antifaz" });

export default e;
