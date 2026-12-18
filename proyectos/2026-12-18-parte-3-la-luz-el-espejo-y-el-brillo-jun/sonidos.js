// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-tapa.js";
import { momentos as m2 } from "./video/planos/02-repaso.js";
import { momentos as m3 } from "./video/planos/03-enciende.js";
import { momentos as m4 } from "./video/planos/04-espejo.js";
import { momentos as m5 } from "./video/planos/05-volumen.js";
import { momentos as m6 } from "./video/planos/06-novena.js";
import { momentos as m7 } from "./video/planos/07-marca.js";
import { momentos as m8 } from "./video/planos/08-cierre.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// 1. la tapa
pon("hueco", 0, { ancla: "empieza", db: -16, que: "a oscuras" });
pon("enganche", m1.luz, { db: -12, que: "se abre la tapa" });
pon("sube", m1.luz + 0.1, { db: -12, que: "se enciende" });
pon("desliza", m1.espejo - 0.3, { db: -13, que: "gira el gloss" });
pon("cristal", m1.brillo + 0.1, { db: -12, que: "el brillo" });
pon("aire", m1.juntos, { db: -13, vel: 0.8, que: "se juntan en la tapa" });
// 2. el repaso
pon("hueco", v.frase(2).inicio + 0.2, { db: -15, que: "sin luz" });
pon("sube", m2.color, { db: -12, que: "vuelve el color" });
pon("aire", m2.espejo - 0.3, { db: -14, vel: 0.8, que: "la cámara al espejo" });
pon("desliza", m2.devuelve, { db: -13, que: "los rayos rebotan" });
pon("cristal", m2.entera + 0.1, { db: -13, que: "la luz entera" });
// 3. se enciende
pon("desliza", m3.gloss - 0.2, { db: -13, que: "entra el gloss" });
pon("enganche", m3.abre + 0.1, { db: -12, que: "se abre la tapa" });
pon("sube", m3.enciende, { db: -11, que: "se enciende" });
pon("aire", m3.labios - 0.2, { db: -14, vel: 0.8, que: "la cámara a la boca" });
pon("cristal", m3.color + 0.15, { db: -12, que: "vuelve el color" });
// 4. el espejo y el brillo
pon("desliza", m4.gira - 0.2, { db: -13, que: "gira el gloss" });
pon("cristal", m4.espejo + 0.2, { db: -12, que: "el espejo" });
pon("toque", m4.boca, { db: -14, que: "tu boca entera" });
pon("aire", m4.liso - 0.4, { db: -14, vel: 0.8, que: "la cámara entra" });
pon("desliza", m4.liso, { db: -14, vel: 1.2, que: "el reflejo cruza" });
pon("sube", m4.devuelve, { db: -13, que: "los rayos" });
pon("cristal", m4.brillo + 0.1, { db: -11, que: "el brillo" });
// 5. beneficios
pon("cristal", m5.hidrata + 0.1, { db: -13, que: "hidrata" });
pon("toque", m5.dura + 0.2, { db: -13, que: "dura" });
pon("sube", m5.volumen, { db: -12, que: "volumen" });
// 6. la novena
pon("late", m6.novena - 0.3, { db: -15, que: "la novena" });
pon("desliza", m6.retocas, { db: -13, que: "la pasada" });
pon("cristal", m6.donde + 0.3, { db: -13, que: "destello" });
pon("aire", m6.sin, { db: -14, vel: 0.8, que: "la cámara se aleja" });
// 7. la marca
pon("aire", m7.llega, { db: -13, que: "llega el gloss" });
pon("clic", m7.logo, { db: -11, que: "el logo" });
pon("cristal", m7.brillo + 0.15, { db: -12, que: "destellos" });
pon("cristal", m7.naciste + 0.2, { db: -14, vel: 0.9, que: "destello" });
// 8. el cierre
pon("cristal", m8.amiga + 0.15, { db: -13, que: "destello" });
pon("toque", m8.parte1, { db: -13, que: "parte 1" });
pon("toque", m8.parte2, { db: -13, vel: 1.1, que: "parte 2" });
pon("sube", m8.parte2 + 0.35, { db: -13, que: "parte 3" });

pon("tic", 15.75, { db: -15, que: "esa luz cae" });

export default e;
