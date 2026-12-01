// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-hook.js";
import { momentos as m2 } from "./video/planos/02-capas.js";
import { momentos as m3 } from "./video/planos/03-agua.js";
import { momentos as m4 } from "./video/planos/04-saliva.js";
import { momentos as m5 } from "./video/planos/05-gloss.js";
import { momentos as m6 } from "./video/planos/06-noche.js";
import { momentos as m7 } from "./video/planos/07-marca.js";
import { momentos as m8 } from "./video/planos/08-cierre.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// 1. los labios se agrietan
pon("aire", 0, { ancla: "empieza", db: -12, vel: 0.7, que: "la cámara se aleja de los labios" });
pon("cruje", m1.resecan + 0.1, { db: -9, que: "los labios se agrietan" });
pon("aire", m1.brillo, { db: -15, vel: 0.8, que: "el reflejo cruza la piel" });
// 2. las capas caen
m2.cara.forEach((t, i) => { if (i % 2 === 0 && i > 0) pon("papel", t, { db: -15 - (i % 4), vel: 1 + (i % 3) * 0.08, que: `capa ${i + 1}` }); });
pon("clic", m2.cara[19] + 0.05, { db: -11, que: "20 capas" });
pon("aire", v.frase(2).t("labios") - 0.4, { db: -14, vel: 0.8, que: "la cámara se corre" });
m2.labios.forEach((t, i) => pon("papel", t, { db: -13, vel: 1.1, que: `capa del labio ${i + 1}` }));
pon("clic", m2.labios[4] + 0.05, { db: -10, que: "solo 5" });
// 3. el agua
pon("sube", m3.grasa, { db: -15, vel: 1.1, que: "brilla la grasa de la mejilla" });
m3.gotas.forEach((t, i) => { if (i % 2 === 0) pon("toque", t + 0.2, { db: -17, vel: 1.3 + (i % 3) * 0.1, que: "se escapa una gota" }); });
pon("clic", m3.tres, { db: -11, que: "×3" });
// 4. la saliva
pon("desliza", m4.lame, { db: -12, que: "la lengua pasa" });
pon("golpe-hondo", m4.peor + 0.05, { db: -13, que: "Peor" });
pon("aire", m4.evapora, { db: -13, vel: 0.6, que: "el vapor sube" });
pon("toque", m4.lleva + 0.2, { db: -15, vel: 1.3, que: "se escapan gotitas" });
pon("cruje", m4.quedaba + 0.1, { db: -12, vel: 1.1, que: "más grietas" });
// 5. el gloss
pon("desliza", m5.entra, { db: -12, que: "entra el gloss" });
pon("cristal", m5.innata + 0.15, { db: -12, que: "el destello" });
pon("desliza", m5.pasa, { db: -11, vel: 0.8, que: "la varita pasa por los labios" });
pon("cristal", m5.brillo + 0.15, { db: -11, que: "los labios brillan" });
pon("sube", m5.dura - 0.05, { db: -14, que: "el aro dorado" });
pon("toque", v.frase(6).t("retocarte"), { db: -15, vel: 1.2, que: "el aro sigue dando la vuelta" });
pon("clic", v.frase(6).t("rato") + 0.1, { db: -14, que: "el aro se cierra" });
pon("aprieta", m5.volumen + 0.1, { db: -13, reves: true, que: "los labios se inflan" });
// 6. la noche
pon("aire", v.frase(7).inicio + 0.1, { db: -14, vel: 0.6, que: "la calle de noche" });
pon("cruje", m6.reseca + 0.1, { db: -15, vel: 1.2, que: "se resecan" });
pon("enganche", m6.abre, { db: -12, que: "se abre la tapa" });
pon("sube", m6.enciende, { db: -10, que: "se enciende la luz" });
pon("aire", m6.gira - 0.2, { db: -13, que: "el gloss pasa delante y gira" });
pon("cristal", m6.espejo + 0.2, { db: -13, que: "los labios en el espejo" });
pon("desliza", m6.aplica - 0.2, { db: -11, que: "la varita pasa por los labios" });
pon("cristal", v.frase(7).t("problema") + 0.25, { db: -12, que: "los labios brillan" });
// 7. la marca
pon("aire", m7.llega, { db: -13, que: "llega el gloss" });
pon("clic", m7.logo, { db: -11, que: "llega el logo" });
pon("cristal", m7.brillo + 0.15, { db: -12, que: "destellos dorados" });
pon("cristal", m7.naciste + 0.2, { db: -14, vel: 0.9, que: "destello en el gloss" });
// 8. el cierre
pon("aire", v.frase(9).inicio + 0.15, { db: -14, vel: 0.6, que: "la cámara se acerca" });
pon("cristal", m8.amiga + 0.15, { db: -12, que: "destellos en los labios" });
pon("aire", m8.lamiendo, { db: -15, vel: 0.8, que: "el reflejo cruza" });

export default e;
