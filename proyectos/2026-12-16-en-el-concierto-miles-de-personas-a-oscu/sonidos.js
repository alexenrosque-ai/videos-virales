// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-estadio.js";
import { momentos as m2 } from "./video/planos/02-puesto.js";
import { momentos as m3 } from "./video/planos/03-segundo.js";
import { momentos as m4 } from "./video/planos/04-linterna.js";
import { momentos as m5 } from "./video/planos/05-gloss.js";
import { momentos as m6 } from "./video/planos/06-pasada.js";
import { momentos as m7 } from "./video/planos/07-beneficios.js";
import { momentos as m8 } from "./video/planos/08-pantalla.js";
import { momentos as m9 } from "./video/planos/09-marca.js";
import { momentos as m10 } from "./video/planos/10-cierre.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// 1. el estadio
pon("aire", 0, { ancla: "empieza", db: -13, vel: 0.7, que: "el estadio" });
pon("late", m1.miles, { db: -13, que: "la multitud" });
pon("hueco", m1.oscuras, { db: -13, que: "bajan las luces" });
pon("sube", m1.ella - 0.1, { db: -12, que: "el foco cae sobre ella" });
pon("aire", m1.ella + 0.6, { db: -14, vel: 0.7, que: "la cámara se acerca" });
pon("toque", v.frase(1).t("retocarse"), { db: -15, que: "parpadea" });
pon("late", v.frase(1).t("cancion"), { db: -14, que: "su canción" });
// 2. el puesto
pon("tic", m2.bano, { db: -13, que: "el letrero del baño" });
pon("desliza", m2.bano + 0.3, { db: -14, vel: 1.1, que: "el camino de puntos" });
pon("empujon", m2.cierra + 0.1, { db: -12, que: "cierran su puesto" });
pon("pitido", m2.cierra + 0.55, { db: -16, que: "la X" });
// 3. un segundo
pon("aire", m3.luces - 0.2, { db: -13, que: "entra el haz" });
pon("cristal", m3.alumbran, { db: -13, que: "le alumbra la cara" });
pon("tic", m3.segundo, { db: -12, que: "1 s" });
pon("aire", m3.segundo + 0.35, { db: -14, vel: 0.8, que: "el haz se va" });
// 4. la linterna
pon("clic", m4.linterna, { db: -11, que: "se enciende la linterna" });
pon("golpe", m4.encandila + 0.05, { db: -12, que: "la encandila" });
pon("aire", m4.atras - 0.3, { db: -14, vel: 0.8, que: "la cámara se aleja" });
pon("toque", m4.atras + 0.75, { db: -13, que: "¡ey!" });
// 5. el gloss
pon("aire", m5.saca - 0.1, { db: -14, que: "sube el gloss" });
pon("cristal", m5.innata + 0.15, { db: -13, que: "destello" });
pon("enganche", m5.abre + 0.1, { db: -12, que: "se abre la tapa" });
pon("sube", m5.enciende, { db: -11, que: "se enciende la luz" });
pon("aire", m5.labios, { db: -14, vel: 0.8, que: "la cámara a la boca" });
pon("cristal", v.frase(5).t("labios") + 0.1, { db: -14, vel: 1.1, que: "la luz en sus labios" });
pon("desliza", m5.gira - 0.3, { db: -13, que: "gira el gloss" });
pon("cristal", m5.espejo + 0.15, { db: -12, que: "el espejo" });
// 6. la pasada
pon("desliza", m6.pasada, { db: -12, vel: 0.9, que: "una pasada" });
pon("cristal", m6.justo + 0.1, { db: -13, que: "destello" });
pon("aire", m6.justo + 0.4, { db: -14, vel: 0.8, que: "la cámara se aleja" });
pon("estallido", m6.coro - 0.05, { db: -14, que: "el coro" });
// 7. los beneficios
pon("cristal", m7.hidrata + 0.1, { db: -13, que: "hidrata" });
pon("toque", m7.dura, { db: -13, que: "dura" });
pon("aire", m7.dura + 0.6, { db: -15, vel: 0.8, que: "los haces barren" });
pon("sube", m7.volumen, { db: -12, que: "volumen" });
// 8. la pantalla
pon("golpe-hondo", m8.luces, { db: -11, que: "vuelven las luces" });
pon("desliza", m8.pantalla - 0.1, { db: -13, vel: 0.8, que: "baja la pantalla" });
pon("clic", m8.enfoca, { db: -12, que: "REC" });
pon("cristal", m8.enfoca + 0.75, { db: -13, que: "destello en la pantalla" });
// 9. la marca
pon("aire", m9.llega, { db: -13, que: "llega el gloss" });
pon("clic", m9.logo, { db: -11, que: "llega el logo" });
pon("cristal", m9.brillo + 0.15, { db: -12, que: "destellos dorados" });
pon("cristal", m9.naciste + 0.2, { db: -14, vel: 0.9, que: "destello en el gloss" });
// 10. el cierre
pon("aire", v.frase(10).inicio + 0.15, { db: -14, vel: 0.6, que: "la cámara se aleja" });
pon("cristal", m10.amiga + 0.3, { db: -12, que: "destello" });
pon("late", m10.concierto, { db: -14, que: "el estadio" });

export default e;
