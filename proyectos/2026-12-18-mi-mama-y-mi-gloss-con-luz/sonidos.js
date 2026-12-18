// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-carro.js";
import { momentos as m2 } from "./video/planos/02-cartera.js";
import { momentos as m3 } from "./video/planos/03-llaves.js";
import { momentos as m4 } from "./video/planos/04-arroz.js";
import { momentos as m5 } from "./video/planos/05-contador.js";
import { momentos as m6 } from "./video/planos/06-labios.js";
import { momentos as m7 } from "./video/planos/07-demo.js";
import { momentos as m8 } from "./video/planos/08-quedo.js";
import { momentos as m9 } from "./video/planos/09-otro.js";
import { momentos as m10 } from "./video/planos/10-cierre.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// 1. el carro
pon("late", 0, { ancla: "empieza", db: -17, que: "la noche" });
pon("clic", m1.gloss, { db: -12, que: "el gloss" });
pon("sube", m1.luz, { db: -13, que: "se enciende la luz" });
// 2. la cartera
pon("aprieta", m2.cartera, { db: -13, que: "se abre la cartera" });
pon("cristal", m2.encontro + 0.3, { db: -12, que: "¡lo encontró!" });
// 3. las llaves
pon("aire", m3.buscar - 0.3, { db: -14, que: "barre el haz" });
pon("metal", m3.llaves + 0.1, { db: -12, que: "las llaves" });
pon("metal", m3.llaves + 0.8, { db: -15, vel: 1.1, que: "tintinean" });
// 4. el arroz
pon("toque", m4.arroz, { db: -13, que: "la olla" });
pon("cristal", m4.pega, { db: -13, vel: 0.9, que: "la pega" });
// 5. el contador
pon("pitido", m5.pille, { db: -16, que: "¡la pillé!" });
pon("tic", m5.contador, { db: -12, que: "el contador" });
pon("tic", m5.contador + 0.35, { db: -14, que: "gira la rueda" });
pon("hueco", m5.luz, { db: -14, que: "la luz" });
// 6. ¡mamá!
pon("golpe", m6.mama, { db: -14, que: "¡mamá!" });
pon("desliza", m6.labios - 0.4, { db: -13, que: "entra el gloss" });
pon("cristal", m6.labios + 0.2, { db: -12, que: "brillan los labios" });
// 7. la demostración
pon("sube", v.frase(7).inicio + 0.2, { db: -14, que: "sube el gloss" });
pon("desliza", m7.abres, { db: -13, que: "se abre la tapa" });
pon("clic", m7.prende, { db: -11, que: "se prende la luz" });
pon("desliza", m7.miras - 0.05, { db: -13, que: "gira el gloss" });
pon("cristal", m7.espejo + 0.2, { db: -12, que: "el espejo" });
// 8. me lo quedo
pon("desliza", m8.puso - 0.1, { db: -13, que: "se lo pone" });
pon("cristal", m8.miro, { db: -13, que: "se mira" });
pon("toque", m8.quedo, { db: -12, que: "me lo quedo" });
pon("cristal", m8.quedo + 0.2, { db: -14, vel: 0.9, que: "destello" });
pon("aire", m8.dijo - 0.2, { db: -15, que: "la cámara se aleja" });
// 9. pedir otro
pon("aire", m9.llega, { db: -13, que: "llega el gloss" });
pon("desliza", m9.otro - 0.1, { db: -13, que: "llega otro" });
pon("clic", m9.logo, { db: -11, que: "el logo" });
pon("cristal", m9.brillo + 0.15, { db: -12, que: "destellos" });
pon("cristal", m9.naciste + 0.2, { db: -14, vel: 0.9, que: "destello" });
// 10. el cierre
pon("pelota", m10.mama, { db: -13, que: "el corazón" });
pon("toque", m10.etiqueta, { db: -12, que: "@mamá" });

export default e;
