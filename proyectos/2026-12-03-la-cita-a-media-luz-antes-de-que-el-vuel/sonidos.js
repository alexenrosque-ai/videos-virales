// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-mesa.js";
import { momentos as m2 } from "./video/planos/02-bano.js";
import { momentos as m3 } from "./video/planos/03-cuchara.js";
import { momentos as m4 } from "./video/planos/04-gloss.js";
import { momentos as m6 } from "./video/planos/06-pasada.js";
import { momentos as m7 } from "./video/planos/07-beneficios.js";
import { momentos as m8 } from "./video/planos/08-vuelve.js";
import { momentos as m9 } from "./video/planos/09-marca.js";
import { momentos as m10 } from "./video/planos/10-cierre.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// 1. la mesa
pon("aire", 0, { ancla: "empieza", db: -14, vel: 0.6, que: "la cámara se acerca" });
pon("madera", m1.levanta, { db: -14, que: "él se levanta" });
pon("aire", m1.levanta + 0.25, { db: -14, vel: 0.9, que: "sale de cuadro" });
pon("toque", v.frase(1).t("momento"), { db: -15, que: "un momento" });
pon("tic", m1.reloj, { db: -12, que: "2:00" });
pon("tic", m1.reloj + 1, { db: -15, que: "la cuenta atrás" });
pon("tic", m1.reloj + 2.15, { db: -16, que: "la cuenta atrás" });
pon("tic", m1.reloj + 3.15, { db: -16, que: "la cuenta atrás" });
// 2. el baño
pon("sube", m2.vela, { db: -14, que: "la vela se aviva" });
pon("clic", m2.bano, { db: -12, que: "se enciende el baño" });
pon("aire", m2.bano + 0.2, { db: -14, vel: 0.8, que: "la cámara sube" });
pon("desliza", m2.camino, { db: -13, vel: 1.1, que: "el camino de puntos" });
// 3. el celular y la cuchara
pon("aire", m3.celular + 0.1, { db: -14, que: "sube el celular" });
pon("hueco", m3.oscura, { db: -13, que: "toda oscura" });
pon("pelota", m3.oscura + 0.3, { db: -15, que: "el ?" });
pon("metal", m3.cuchara, { db: -15, que: "entra la cuchara" });
pon("desliza", m3.reves, { db: -13, vel: 1.2, que: "da la vuelta" });
// 4. el gloss
pon("aire", m4.saca - 0.1, { db: -14, que: "sube el gloss" });
pon("cristal", m4.innata + 0.15, { db: -13, que: "destello" });
pon("enganche", m4.abre + 0.1, { db: -12, que: "se abre la tapa" });
pon("sube", m4.enciende, { db: -11, que: "se enciende la luz" });
pon("aire", m4.labios, { db: -14, vel: 0.8, que: "la cámara a la boca" });
pon("desliza", m4.gira - 0.2, { db: -13, que: "gira el gloss" });
pon("cristal", m4.espejo + 0.15, { db: -12, que: "el espejo" });
// 6. la pasada
pon("desliza", m6.pasada, { db: -12, vel: 0.9, que: "una pasada" });
pon("cristal", m6.lista + 0.1, { db: -13, que: "lista" });
pon("tic", m6.lista + 0.4, { db: -15, que: "el reloj" });
pon("aire", m6.mesa, { db: -14, vel: 0.7, que: "la cámara se aleja" });
pon("madera", v.frase(6).t("mesa") + 0.1, { db: -15, que: "la mesa" });
// 7. los beneficios
pon("cristal", m7.hidrata + 0.1, { db: -13, que: "hidrata" });
pon("toque", m7.dura, { db: -13, que: "dura" });
pon("aire", v.frase(7).t("cena"), { db: -15, vel: 0.8, que: "la vela tiembla" });
pon("aire", m7.volumen - 0.2, { db: -14, vel: 0.8, que: "la cámara entra" });
pon("sube", m7.volumen, { db: -12, que: "volumen" });
// 8. vuelve
pon("madera", m8.vuelve, { db: -14, que: "él vuelve" });
pon("pelota", m8.sabe, { db: -14, que: "el ?" });
pon("cristal", m8.brilla + 0.05, { db: -11, que: "ella brilla" });
pon("aire", m8.vela, { db: -15, vel: 0.8, que: "la llama se achica" });
// 9. la marca
pon("aire", m9.llega, { db: -13, que: "llega el gloss" });
pon("clic", m9.logo, { db: -11, que: "llega el logo" });
pon("cristal", m9.brillo + 0.15, { db: -12, que: "destellos dorados" });
pon("cristal", m9.naciste + 0.2, { db: -14, vel: 0.9, que: "destello en el gloss" });
// 10. el cierre
pon("aire", v.frase(10).inicio + 0.15, { db: -14, vel: 0.6, que: "la cámara se acerca" });
pon("cristal", m10.amiga + 0.3, { db: -13, que: "destello" });
pon("late", m10.cita, { db: -15, que: "la cita" });

export default e;
