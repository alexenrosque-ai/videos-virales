// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-payaso.js";
import { momentos as m2 } from "./video/planos/02-gris.js";
import { momentos as m3 } from "./video/planos/03-borde.js";
import { momentos as m4 } from "./video/planos/04-luz.js";
import { momentos as m5 } from "./video/planos/05-innata.js";
import { momentos as m6 } from "./video/planos/06-real.js";
import { momentos as m7 } from "./video/planos/07-marca.js";
import { momentos as m8 } from "./video/planos/08-cierre.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// la rumba, de fondo
pon("late", 0, { ancla: "empieza", db: -16, que: "el bajo de la rumba" });
// 1. boca de payaso
pon("sube", m1.payaso - 0.4, { db: -13, que: "la cámara entra a la boca" });
pon("toque", m1.payaso + 0.1, { db: -12, que: "boca de payaso" });
pon("pitido", m1.torpe, { db: -17, que: "no eres torpe" });
pon("aire", m1.luz - 0.3, { db: -13, que: "la cámara sale" });
pon("estallido", m1.luz, { db: -16, que: "barren los neones" });
// 2. el gris
pon("hueco", m2.poca, { db: -13, que: "se apagan los neones" });
pon("aire", m2.ojo - 0.3, { db: -14, vel: 0.9, que: "sube al ojo" });
pon("aire", m2.rojo - 0.3, { db: -14, que: "baja a la boca" });
pon("toque", m2.rojos, { db: -13, que: "muestra roja" });
pon("toque", m2.rosados, { db: -13, vel: 1.1, que: "muestra rosada" });
pon("hueco", m2.grises, { db: -14, que: "todo gris" });
// 3. el borde
pon("tic", m3.termina, { db: -14, que: "parpadea el borde" });
pon("desliza", m3.gloss, { db: -12, que: "la varita pinta" });
pon("pitido", m3.sale, { db: -16, que: "se sale" });
pon("aire", m3.cuenta - 0.3, { db: -15, que: "la cámara se aleja" });
pon("tic", m3.cuenta + 0.3, { db: -15, que: "ella sonríe" });
pon("aire", v.frase(6).inicio + 0.3, { db: -15, vel: 0.9, que: "la solución" });
// 4. la luz blanca
pon("clic", m4.luz - 0.05, { db: -11, que: "se enciende el foco" });
pon("sube", m4.luz, { db: -13, que: "cae la luz" });
pon("aire", m4.boca - 0.5, { db: -14, que: "baja a la boca" });
// 5. el gloss de Innata
pon("sube", m5.innata - 0.6, { db: -13, que: "sube el gloss" });
pon("desliza", m5.luz - 0.3, { db: -13, que: "se abre la tapa" });
pon("clic", m5.luz, { db: -12, que: "se enciende la luz" });
pon("desliza", m5.espejo - 0.2, { db: -13, que: "gira el gloss" });
pon("cristal", m5.espejo + 0.25, { db: -12, que: "el espejo" });
// 6. tu color real
pon("desliza", m6.abres + 0.1, { db: -13, que: "entra la varita" });
pon("desliza", m6.ves - 0.1, { db: -13, vel: 1.1, que: "pasa por los labios" });
pon("cristal", m6.real + 0.1, { db: -11, que: "el brillo" });
// 7. la marca
pon("aire", m7.llega, { db: -13, que: "llega el gloss" });
pon("clic", m7.llega + 0.15, { db: -12, que: "el logo" });
pon("toque", m7.hidrata, { db: -13, que: "hidrata" });
pon("toque", m7.dura, { db: -13, vel: 1.05, que: "dura" });
pon("toque", m7.volumen, { db: -13, vel: 1.1, que: "volumen" });
pon("cristal", m7.brillo + 0.15, { db: -12, que: "destellos" });
pon("cristal", m7.naciste + 0.2, { db: -14, vel: 0.9, que: "destello" });
// 8. el cierre
pon("late", v.frase(10).inicio + 0.15, { db: -16, que: "vuelve la rumba" });
pon("aire", m8.amiga - 0.2, { db: -14, que: "entra el gloss" });
pon("pitido", m8.corrida, { db: -17, que: "sale corrida" });

export default e;
