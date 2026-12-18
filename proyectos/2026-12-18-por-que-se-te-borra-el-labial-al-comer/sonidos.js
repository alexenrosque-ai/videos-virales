// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-mordisco.js";
import { momentos as m2 } from "./video/planos/02-ceras.js";
import { momentos as m3 } from "./video/planos/03-grasa.js";
import { momentos as m4 } from "./video/planos/04-cada.js";
import { momentos as m5 } from "./video/planos/05-dura.js";
import { momentos as m6 } from "./video/planos/06-mesa.js";
import { momentos as m7 } from "./video/planos/07-sigue.js";
import { momentos as m8 } from "./video/planos/08-marca.js";
import { momentos as m9 } from "./video/planos/09-cierre.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// 1. el mordisco
pon("cruje", m1.bocado, { db: -11, que: "el mordisco" });
pon("pitido", m1.borra, { db: -17, que: "se borra" });
pon("cruje", m1.mordisco, { db: -12, que: "otro mordisco" });
pon("papel", m1.servilleta, { db: -12, que: "la servilleta" });
pon("aire", m1.mitad - 0.4, { db: -14, vel: 0.8, que: "la cámara se aleja" });
pon("toque", m1.mitad, { db: -13, que: "medio labial" });
// 2. las ceras
pon("desliza", m2.labial + 0.12, { db: -13, que: "sube el labial" });
pon("sube", m2.ceras - 0.3, { db: -13, que: "la lupa" });
pon("madera", m2.ceras, { db: -14, que: "las ceras" });
pon("pelota", m2.aceites, { db: -14, que: "los aceites" });
pon("tic", m2.color, { db: -13, que: "el color" });
pon("enganche", m2.atrapado, { db: -13, que: "atrapado" });
// 3. la grasa
pon("aire", m3.grasa - 0.1, { db: -14, que: "llega la empanada" });
pon("pelota", m3.grasa + 0.2, { db: -13, vel: 0.9, que: "caen las gotas" });
pon("toque", m3.aceite, { db: -13, que: "aceite + aceite" });
pon("sube", m3.mezcla, { db: -13, que: "se mezclan" });
pon("hueco", m3.disuelve, { db: -13, que: "se disuelve" });
// 4. cada mordisco
pon("cruje", m4.mordisco, { db: -12, que: "el mordisco" });
pon("papel", m4.servilleta, { db: -12, que: "la servilleta" });
pon("pitido", m4.mas, { db: -17, que: "cada vez menos" });
// 5. un brillo que dure
pon("desliza", m5.brillo, { db: -12, que: "la pasada" });
pon("cristal", m5.dure + 0.4, { db: -12, que: "el brillo" });
pon("aire", m5.innata - 0.3, { db: -14, vel: 0.8, que: "entra el gloss" });
pon("cristal", m5.hidrata + 0.1, { db: -13, que: "hidrata" });
pon("toque", m5.dura + 0.2, { db: -13, que: "dura" });
pon("sube", m5.volumen, { db: -12, que: "volumen" });
// 6. en la mesa
pon("desliza", m6.retocas - 0.2, { db: -13, que: "entra el gloss" });
pon("sube", m6.luz, { db: -12, que: "se enciende" });
pon("desliza", m6.espejo - 0.4, { db: -13, que: "gira el gloss" });
pon("cristal", m6.espejo + 0.3, { db: -12, que: "el espejo" });
// 7. sigue comiendo
pon("toque", m7.pararte, { db: -14, que: "sin pararte" });
pon("toque", m7.bano, { db: -14, vel: 1.1, que: "sin ir al baño" });
pon("cruje", m7.bocado, { db: -12, que: "el mordisco" });
pon("cristal", m7.brillo, { db: -12, que: "el brillo sigue" });
// 8. la marca
pon("aire", m8.llega, { db: -13, que: "llega el gloss" });
pon("clic", m8.logo, { db: -11, que: "el logo" });
pon("cristal", m8.brillo + 0.15, { db: -12, que: "destellos" });
pon("cristal", m8.naciste + 0.2, { db: -14, vel: 0.9, que: "destello" });
// 9. el cierre
pon("cuadro", v.frase(10).inicio + 0.1, { db: -14, que: "llega el vaso" });
pon("toque", m9.labial, { db: -13, que: "la marca" });
pon("cuadro", m9.vaso - 0.3, { db: -14, que: "otro vaso" });
pon("toque", m9.vaso, { db: -13, vel: 1.1, que: "en cada vaso" });

pon("late", 0, { ancla: "empieza", db: -17, que: "el comedor" });
pon("tic", 1.9, { db: -15, que: "parpadea" });

export default e;
