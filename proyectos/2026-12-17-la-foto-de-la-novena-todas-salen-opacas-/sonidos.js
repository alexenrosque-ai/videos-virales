// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-foto.js";
import { momentos as m2 } from "./video/planos/02-fila.js";
import { momentos as m3 } from "./video/planos/03-levanta.js";
import { momentos as m4 } from "./video/planos/04-gloss.js";
import { momentos as m5 } from "./video/planos/05-pasada.js";
import { momentos as m6 } from "./video/planos/06-beneficios.js";
import { momentos as m7 } from "./video/planos/07-flash.js";
import { momentos as m8 } from "./video/planos/08-foto.js";
import { momentos as m9 } from "./video/planos/09-marca.js";
import { momentos as m10 } from "./video/planos/10-cierre.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// 1. la foto
pon("late", 0, { ancla: "empieza", db: -15, que: "la novena" });
pon("clic", m1.flash, { db: -12, que: "el obturador" });
pon("hueco", m1.opacas, { db: -14, que: "todas opacas" });
pon("cristal", m1.ella + 0.1, { db: -12, que: "ella brilla" });
// 2. la fila
pon("desliza", m2.corren, { db: -13, vel: 1.1, que: "corren" });
pon("toque", m2.mirarse, { db: -14, que: "se miran" });
pon("madera", m2.fila, { db: -13, que: "la puerta, la fila" });
// 3. ella no se levanta
pon("toque", m3.levanta, { db: -14, que: "ni se levanta" });
pon("aire", m3.saca - 0.1, { db: -14, que: "saca el gloss" });
pon("cristal", m3.innata + 0.15, { db: -13, que: "destello" });
// 4. el gloss
pon("enganche", m4.abre + 0.1, { db: -12, que: "se abre la tapa" });
pon("sube", m4.enciende, { db: -11, que: "se enciende" });
pon("cristal", m4.labios + 0.1, { db: -14, vel: 1.1, que: "luz en los labios" });
pon("desliza", m4.gira - 0.2, { db: -13, que: "gira el gloss" });
pon("cristal", m4.espejo + 0.15, { db: -12, que: "el espejo" });
// 5. la pasada
pon("desliza", m5.pasada, { db: -12, vel: 0.9, que: "una pasada" });
pon("cristal", m5.lista + 0.1, { db: -12, que: "lista" });
// 6. los beneficios
pon("cristal", m6.hidrata + 0.1, { db: -13, que: "hidrata" });
pon("toque", m6.dura + 0.2, { db: -13, que: "dura" });
pon("sube", m6.volumen, { db: -12, que: "volumen" });
// 7. el flash
pon("clic", m7.flash, { db: -11, que: "el flash" });
pon("aire", m7.liso, { db: -14, vel: 0.8, que: "la cámara entra" });
pon("cristal", m7.punto + 0.1, { db: -12, que: "el punto de luz" });
// 8. la foto
pon("papel", m8.pesebre, { db: -14, que: "la foto impresa" });
pon("toque", m8.bunuelos, { db: -14, que: "buñuelos" });
pon("late", m8.villancicos, { db: -15, que: "villancicos" });
pon("cristal", m8.brilla + 0.1, { db: -12, que: "brilla" });
// 9. la marca
pon("aire", m9.llega, { db: -13, que: "llega el gloss" });
pon("clic", m9.logo, { db: -11, que: "el logo" });
pon("cristal", m9.brillo + 0.15, { db: -12, que: "destellos" });
pon("cristal", m9.naciste + 0.2, { db: -14, vel: 0.9, que: "destello" });
// 10. el cierre
pon("aire", v.frase(10).inicio + 0.15, { db: -14, vel: 0.6, que: "la cámara se aleja" });
pon("cristal", m10.amiga + 0.3, { db: -13, que: "destello" });
pon("late", m10.novena, { db: -14, que: "la novena" });

// rellenos: que nada quede mudo más de 2 s
pon("aire", 1.55, { db: -15, vel: 0.8, que: "el visor recorre la foto" });
pon("tic", 5.35, { db: -15, que: "las amigas se miran" });
pon("toque", 17.0, { db: -15, que: "la luz en el gloss" });
pon("desliza", 29.25, { db: -15, vel: 0.8, que: "el reflejo vuelve" });

export default e;
