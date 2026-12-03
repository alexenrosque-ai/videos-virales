// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-velas.js";
import { momentos as m2 } from "./video/planos/02-vela.js";
import { momentos as m3 } from "./video/planos/03-rosa.js";
import { momentos as m4 } from "./video/planos/04-gloss.js";
import { momentos as m5 } from "./video/planos/05-espejo.js";
import { momentos as m6 } from "./video/planos/06-beneficios.js";
import { momentos as m7 } from "./video/planos/07-marca.js";
import { momentos as m8 } from "./video/planos/08-cierre.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// 1. las velitas
pon("aire", 0, { ancla: "empieza", db: -12, vel: 0.6, que: "la cámara avanza entre las velas" });
pon("sube", m1.amarillo - 0.1, { db: -14, vel: 0.9, que: "todo se vuelve naranja" });
pon("desliza", m1.ella - 0.4, { db: -12, vel: 0.8, que: "las velas se abren" });
pon("cristal", m1.ella + 0.2, { db: -11, que: "sus labios brillan" });
// 2. la vela
pon("aire", v.frase(2).inicio + 0.15, { db: -15, vel: 0.7, que: "la llama" });
pon("sube", m2.naranja, { db: -12, vel: 0.8, que: "la luz naranja se abre" });
pon("aire", m2.tine, { db: -15, vel: 0.6, que: "el aro avanza" });
pon("toque", v.frase(2).t("todo"), { db: -15, vel: 1.1, que: "el aro alcanza la mesa" });
pon("toque", m2.labial + 0.1, { db: -12, que: "alcanza el labial" });
// 3. el rosa que se apaga
pon("clic", m3.rosa, { db: -13, que: "la muestra rosa" });
pon("aire", m3.velas - 0.2, { db: -14, vel: 0.7, que: "la luz de las velas y la cámara baja" });
pon("aprieta", m3.apagado, { db: -14, que: "el rosa se apaga" });
pon("clic", m3.anaranjado, { db: -12, vel: 0.9, que: "la muestra naranja" });
// 4. el gloss
pon("desliza", m4.saca, { db: -12, que: "sube el gloss" });
pon("cristal", m4.innata + 0.15, { db: -12, que: "el destello" });
pon("enganche", m4.abre, { db: -12, que: "se abre la tapa" });
pon("sube", m4.enciende, { db: -10, que: "se enciende la luz" });
pon("cristal", m4.labios + 0.3, { db: -11, que: "los labios rosas" });
pon("aire", v.frase(5).t("alrededor"), { db: -15, vel: 0.6, que: "la cámara se aleja" });
pon("cristal", v.frase(5).t("amarillo"), { db: -15, vel: 0.9, que: "brillan sus labios entre lo amarillo" });
// 5. el espejo
pon("aire", v.frase(6).inicio + 0.12, { db: -13, que: "el gloss gira" });
pon("cristal", m5.espejo + 0.3, { db: -12, que: "los labios en el espejo" });
pon("aire", m5.velas, { db: -15, vel: 0.6, que: "las velitas pasan" });
pon("cristal", v.frase(6).t("vela") + 0.1, { db: -15, vel: 1.1, que: "brillo de las velas" });
pon("toque", v.frase(7).t("hidrata") - 0.3, { db: -15, que: "cae la gota" });
// 6. los beneficios
pon("toque", m6.toca, { db: -13, vel: 0.9, que: "la gota toca el labio" });
pon("sube", m6.dura - 0.05, { db: -15, vel: 1.1, que: "el aro dorado" });
pon("aprieta", m6.volumen + 0.1, { db: -14, reves: true, que: "los labios se inflan" });
pon("cristal", m6.llenos + 0.15, { db: -13, que: "destello" });
// 7. la marca
pon("aire", m7.llega, { db: -13, que: "llega el gloss" });
pon("clic", m7.logo, { db: -11, que: "llega el logo" });
pon("cristal", m7.brillo + 0.15, { db: -12, que: "destellos dorados" });
pon("cristal", m7.naciste + 0.2, { db: -14, vel: 0.9, que: "destello en el gloss" });
// 8. el cierre
pon("aire", v.frase(9).inicio + 0.1, { db: -13, vel: 0.6, que: "la cámara retrocede entre las velas" });
pon("desliza", m8.prendes - 0.2, { db: -13, vel: 0.8, reves: true, que: "las velas se cierran" });

export default e;
