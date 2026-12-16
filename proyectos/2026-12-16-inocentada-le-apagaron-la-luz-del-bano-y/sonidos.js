// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-broma.js";
import { momentos as m2 } from "./video/planos/02-amigas.js";
import { momentos as m3 } from "./video/planos/03-adentro.js";
import { momentos as m4 } from "./video/planos/04-gloss.js";
import { momentos as m5 } from "./video/planos/05-pasada.js";
import { momentos as m6 } from "./video/planos/06-beneficios.js";
import { momentos as m7 } from "./video/planos/07-sale.js";
import { momentos as m8 } from "./video/planos/08-devuelve.js";
import { momentos as m9 } from "./video/planos/09-marca.js";
import { momentos as m10 } from "./video/planos/10-cierre.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// 1. la broma
pon("late", 0, { ancla: "empieza", db: -15, que: "la fiesta" });
pon("papel", m1.fecha, { db: -14, que: "28 de diciembre" });
pon("aire", m1.apaga - 0.3, { db: -14, vel: 0.9, que: "entra la mano" });
pon("clic", m1.apaga, { db: -12, que: "el interruptor" });
pon("hueco", m1.apaga + 0.1, { db: -14, que: "a oscuras" });
pon("toque", m1.jaja, { db: -14, que: "jajaja" });
pon("sube", m1.rosa, { db: -13, que: "la luz rosa" });
pon("aire", m1.rosa + 0.3, { db: -14, vel: 0.7, que: "la cámara se acerca" });
// 2. las amigas
pon("desliza", m2.amigas, { db: -14, vel: 1.1, que: "se asoman" });
pon("pelota", m2.grito, { db: -13, que: "la nube" });
pon("hueco", m2.grito + 0.5, { db: -14, que: "no se oye nada" });
// 3. adentro
pon("aire", m3.adentro, { db: -13, que: "cruzamos la puerta" });
pon("hueco", m3.oscuras, { db: -15, que: "más oscuro" });
pon("aire", m3.saca - 0.1, { db: -14, que: "sube el gloss" });
pon("cristal", m3.innata + 0.15, { db: -13, que: "destello" });
// 4. el gloss
pon("enganche", m4.abre + 0.1, { db: -12, que: "se abre la tapa" });
pon("sube", m4.enciende, { db: -11, que: "se enciende la luz" });
pon("aire", m4.labios, { db: -14, vel: 0.8, que: "la cámara a la boca" });
pon("cristal", v.frase(4).t("labios") + 0.1, { db: -14, vel: 1.1, que: "la luz en sus labios" });
pon("desliza", m4.gira - 0.2, { db: -13, que: "gira el gloss" });
pon("cristal", m4.espejo + 0.15, { db: -12, que: "el espejo" });
// 5. la pasada
pon("desliza", m5.pasada, { db: -12, vel: 0.9, que: "una pasada" });
pon("cristal", m5.lista + 0.1, { db: -12, que: "¡lista!" });
// 6. los beneficios
pon("cristal", m6.hidrata + 0.1, { db: -13, que: "hidrata" });
pon("late", m6.dura - 0.1, { db: -15, que: "la fiesta afuera" });
pon("toque", m6.dura + 0.2, { db: -13, que: "dura" });
pon("aire", m6.volumen - 0.2, { db: -14, vel: 0.8, que: "la cámara entra" });
pon("sube", m6.volumen, { db: -12, que: "volumen" });
// 7. sale
pon("madera", m7.abre + 0.1, { db: -12, que: "se abre la puerta" });
pon("sube", m7.sale, { db: -13, que: "sale la luz rosa" });
pon("cristal", m7.sale + 0.4, { db: -13, que: "sus labios" });
pon("pitido", m7.boca, { db: -16, que: "¡¿qué?!" });
pon("aire", m7.ellas, { db: -14, vel: 0.8, que: "la cámara a ellas" });
// 8. se devuelve
pon("desliza", m8.flecha, { db: -13, vel: 1.1, que: "la flecha" });
pon("toque", m8.guino, { db: -13, que: "el guiño" });
pon("cristal", m8.guino + 0.2, { db: -11, que: "¡inocentes!" });
// 9. la marca
pon("aire", m9.llega, { db: -13, que: "llega el gloss" });
pon("clic", m9.logo, { db: -11, que: "llega el logo" });
pon("cristal", m9.brillo + 0.15, { db: -12, que: "destellos dorados" });
pon("cristal", m9.naciste + 0.2, { db: -14, vel: 0.9, que: "destello en el gloss" });
// 10. el cierre
pon("aire", v.frase(10).inicio + 0.15, { db: -14, vel: 0.6, que: "la cámara se aleja" });
pon("cristal", m10.amiga + 0.3, { db: -13, que: "destello" });
pon("late", m10.bromas, { db: -14, que: "la fiesta" });

export default e;
