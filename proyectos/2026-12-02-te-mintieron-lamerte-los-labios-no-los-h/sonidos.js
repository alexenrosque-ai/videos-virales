// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-mito.js";
import { momentos as m2 } from "./video/planos/02-enzimas.js";
import { momentos as m3 } from "./video/planos/03-desgasta.js";
import { momentos as m4 } from "./video/planos/04-evapora.js";
import { momentos as m5 } from "./video/planos/05-circulo.js";
import { momentos as m6 } from "./video/planos/06-gloss.js";
import { momentos as m7 } from "./video/planos/07-espejo.js";
import { momentos as m8 } from "./video/planos/08-marca.js";
import { momentos as m9 } from "./video/planos/09-cierre.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// 1. el mito
pon("aire", 0, { ancla: "empieza", db: -13, vel: 0.7, que: "los labios" });
pon("golpe-hondo", m1.mito + 0.05, { db: -9, que: "cae el sello MITO" });
pon("desliza", m1.lame, { db: -12, que: "la lengua pasa" });
pon("cristal", v.frase(1).t("hidrata"), { db: -14, que: "brillan" });
pon("aire", m1.evapora, { db: -13, vel: 0.6, que: "el vapor sube" });
pon("cruje", m1.quedaba, { db: -11, que: "se agrietan" });
// 2. las enzimas
pon("aire", v.frase(2).inicio + 0.12, { db: -14, vel: 0.7, que: "la gota" });
pon("toque", m2.agua + 0.1, { db: -13, vel: 0.8, que: "la gota tiembla" });
m2.enzimas.forEach((t, i) => { if (i % 3 === 0) pon("clic", t + 0.15, { db: -15, vel: 1.2 + (i % 2) * 0.15, que: "aparece una enzima" }); });
pon("cruje", m2.muerde, { db: -11, vel: 1.2, que: "muerden la galleta" });
// 3. el muro
pon("aire", m3.llegan - 0.1, { db: -14, que: "bajan las enzimas" });
pon("cruje", m3.muerden, { db: -12, vel: 1.1, que: "muerden el muro" });
pon("papel", m3.muerden + 0.6, { db: -14, que: "se cae el cemento" });
pon("clic", v.frase(3).t("finita"), { db: -13, que: "la cota" });
pon("aire", v.frase(3).t("labios"), { db: -15, vel: 0.7, que: "la cámara se aleja" });
pon("aire", v.frase(4).inicio + 0.12, { db: -14, vel: 0.7, que: "los labios mojados" });
// 4. se evapora
pon("aire", m4.evapora, { db: -12, vel: 0.6, que: "el vapor" });
pon("tic", m4.evapora + 0.6, { db: -15 }); pon("tic", m4.evapora + 1.2, { db: -15, vel: 1.1 });
pon("toque", m4.lleva + 0.2, { db: -14, vel: 1.3, que: "se van las gotas" });
pon("cruje", m4.tenian, { db: -12, que: "más secos" });
// 5. el círculo
m5.pasadas.forEach((t, i) => pon("desliza", t + 0.1, { db: -13 - i, vel: 1 + i * 0.15, que: `pasada ${i + 1}` }));
pon("sube", m5.circulo, { db: -13, que: "la flecha en círculo" });
// 6. el gloss
pon("desliza", m6.entra, { db: -12, que: "entra el gloss" });
pon("cristal", m6.innata + 0.15, { db: -12, que: "el destello" });
pon("desliza", m6.pasa, { db: -11, vel: 0.8, que: "la varita pasa" });
pon("sube", m6.dura - 0.05, { db: -14, que: "el aro dorado" });
pon("aprieta", m6.volumen + 0.1, { db: -13, reves: true, que: "los labios se inflan" });
// 7. el espejo
pon("enganche", m7.abre + 0.2, { db: -12, que: "se abre la tapa" });
pon("sube", m7.enciende, { db: -11, que: "se enciende la luz" });
pon("cristal", m7.espejo + 0.2, { db: -13, que: "los labios en el espejo" });
pon("desliza", m7.aplica - 0.2, { db: -12, que: "la varita pasa" });
pon("cristal", v.frase(7).t("ponerlo") + 0.25, { db: -12, que: "los labios brillan" });
// 8. la marca
pon("aire", m8.llega, { db: -13, que: "llega el gloss" });
pon("clic", m8.logo, { db: -11, que: "llega el logo" });
pon("cristal", m8.brillo + 0.15, { db: -12, que: "destellos dorados" });
pon("cristal", m8.naciste + 0.2, { db: -14, vel: 0.9, que: "destello en el gloss" });
// 9. el cierre
pon("aire", v.frase(9).inicio + 0.15, { db: -14, vel: 0.6, que: "la cámara se acerca" });
pon("cristal", m9.amiga + 0.15, { db: -12, que: "destellos en los labios" });
pon("aire", m9.lamiendo, { db: -15, vel: 0.8, que: "el reflejo cruza" });

export default e;
