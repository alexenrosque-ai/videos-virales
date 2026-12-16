// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-flash.js";
import { momentos as m2 } from "./video/planos/02-misma.js";
import { momentos as m3 } from "./video/planos/03-frente.js";
import { momentos as m4 } from "./video/planos/04-planos.js";
import { momentos as m5 } from "./video/planos/05-mate.js";
import { momentos as m6 } from "./video/planos/06-gloss.js";
import { momentos as m7 } from "./video/planos/07-llenos.js";
import { momentos as m8 } from "./video/planos/08-retoque.js";
import { momentos as m9 } from "./video/planos/09-marca.js";
import { momentos as m10 } from "./video/planos/10-cierre.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// 1. la foto
pon("aire", 0, { ancla: "empieza", db: -14, vel: 0.7, que: "el visor" });
pon("clic", m1.flash - 0.05, { db: -10, que: "el disparo" });
pon("estallido", m1.flash, { db: -15, que: "¡flash!" });
pon("hueco", m1.mate, { db: -13, que: "el mate se lava" });
pon("cristal", m1.brilla, { db: -12, que: "el gloss brilla" });
// 2. la misma luz
pon("clic", m2.flash, { db: -12, que: "dispara el flash" });
pon("aire", m2.luz, { db: -14, vel: 0.8, que: "baja la luz" });
pon("cristal", m2.distinto + 0.1, { db: -13, que: "el punto de luz" });
// 3. de frente
pon("clic", m3.flash, { db: -12, que: "se enciende el flash" });
pon("aire", m3.frente - 0.1, { db: -13, que: "el haz viaja" });
pon("golpe", m3.frente + 0.1, { db: -14, que: "le da en la cara" });
pon("tic", m3.camara, { db: -14, que: "el aro" });
// 4. sin sombras
pon("desliza", m4.frente, { db: -13, vel: 0.9, que: "el foquito al centro" });
pon("hueco", m4.borra, { db: -14, que: "se borran las sombras" });
pon("tic", v.frase(4).t("sombras"), { db: -14, que: "las flechitas" });
pon("toque", v.frase(4).t("forma"), { db: -15, que: "la forma" });
pon("aprieta", m4.planos, { db: -13, que: "la boca se aplana" });
// 5. el mate
pon("aire", m5.mate, { db: -13, que: "entra la lupa" });
pon("cruje", m5.aspero, { db: -15, que: "los picos" });
pon("pelota", m5.reparte + 0.1, { db: -16, que: "los rayos rebotan" });
pon("aire", v.frase(5).t("lados"), { db: -15, vel: 0.9, que: "salen para todos lados" });
pon("tic", v.frase(5).t("color"), { db: -14, que: "la muestra del color" });
pon("hueco", m5.lavado, { db: -14, que: "lavado" });
// 6. el gloss
pon("desliza", m6.gloss, { db: -13, que: "cae el gloss" });
pon("cristal", m6.liso + 0.1, { db: -13, que: "liso como espejo" });
pon("sube", m6.devuelve, { db: -13, que: "la luz vuelve" });
pon("aire", m6.punto - 0.2, { db: -14, vel: 0.8, que: "sale de la lupa" });
pon("cristal", m6.punto + 0.15, { db: -11, que: "el punto de luz" });
// 7. más llenos
pon("aire", m7.brillo, { db: -14, vel: 0.9, que: "la franja de luz" });
pon("sube", m7.llenos, { db: -13, que: "se inflan" });
pon("toque", m7.hidrata, { db: -13, que: "la gotita" });
pon("cristal", m7.dura + 0.05, { db: -14, que: "dura" });
pon("sube", m7.volumen, { db: -12, que: "volumen" });
// 8. el retoque
pon("aire", m8.sube, { db: -14, que: "sube el gloss" });
pon("enganche", m8.abre + 0.1, { db: -12, que: "se abre la tapa" });
pon("sube", m8.enciende, { db: -12, que: "se enciende la luz" });
pon("desliza", m8.gira - 0.2, { db: -13, que: "gira el gloss" });
pon("cristal", m8.espejo + 0.1, { db: -12, que: "el espejo" });
// 9. la marca
pon("aire", m9.llega, { db: -13, que: "llega el gloss" });
pon("clic", m9.logo, { db: -11, que: "llega el logo" });
pon("cristal", m9.brillo + 0.15, { db: -12, que: "destellos dorados" });
pon("cristal", m9.naciste + 0.2, { db: -14, vel: 0.9, que: "destello en el gloss" });
// 10. el cierre
pon("aire", v.frase(10).inicio + 0.15, { db: -14, vel: 0.7, que: "vuelve la foto" });
pon("tic", m10.amiga + 0.1, { db: -13, que: "el aro" });
pon("hueco", m10.palida, { db: -14, que: "pálida" });
pon("clic", m10.flash - 0.05, { db: -10, que: "el disparo" });
pon("estallido", m10.flash, { db: -15, que: "¡flash!" });
pon("cristal", m10.flash + 0.35, { db: -12, que: "las dos brillan" });

export default e;
