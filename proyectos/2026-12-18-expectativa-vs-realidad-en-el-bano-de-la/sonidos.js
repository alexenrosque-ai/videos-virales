// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-split.js";
import { momentos as m2 } from "./video/planos/02-innata.js";
import { momentos as m3 } from "./video/planos/03-perfecta.js";
import { momentos as m4 } from "./video/planos/04-amiga.js";
import { momentos as m5 } from "./video/planos/05-selfie.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// 1. expectativa vs realidad
pon("late", 0, { ancla: "empieza", db: -17, que: "el baño de comercial" });
pon("aire", v.frase(1).t("comercial"), { db: -15, que: "comercial" });
pon("sube", m1.bombillos, { db: -14, que: "se prenden los bombillos" });
pon("cristal", m1.modelo, { db: -13, que: "el brillo de modelo" });
pon("hueco", m1.realidad, { db: -13, que: "la realidad" });
pon("toque", m1.fila, { db: -15, que: "la fila" });
pon("clic", m1.celular, { db: -13, que: "la linterna" });
pon("desliza", m1.torcido, { db: -13, vel: 0.9, que: "torcido" });
pon("golpe", m1.apurate, { db: -14, que: "golpe en la puerta" });
pon("golpe", m1.apurate + 0.28, { db: -15, que: "golpe" });
pon("tic", v.frase(1).t("bano"), { db: -17, que: "el baño" });
pon("desliza", v.frase(2).t("retocas") + 0.1, { db: -16, que: "se retoca" });
pon("aire", v.frase(3).t("oscuro"), { db: -16, que: "oscuro" });
pon("tic", v.frase(4).t("alumbra"), { db: -16, que: "la amiga" });
pon("golpe", v.frase(5).t("fila"), { db: -16, que: "otro golpe" });
// 2. con Innata
pon("aire", m2.innata, { db: -15, que: "con Innata" });
pon("desliza", m2.sacas, { db: -13, que: "saca el gloss" });
pon("clic", m2.abres, { db: -13, que: "lo abre" });
pon("sube", m2.luz, { db: -13, que: "la luz" });
// 3. perfecta
pon("aire", m3.espejo, { db: -15, que: "el espejo" });
pon("desliza", m3.quedas, { db: -15, que: "la varita" });
pon("cristal", m3.perfecta, { db: -12, que: "perfecta" });
// 4. la amiga
pon("aire", m4.amiga, { db: -15, que: "entra la amiga" });
pon("tic", m4.pregunta, { db: -13, que: "¿y eso qué es?" });
pon("tic", m4.responde, { db: -13, que: "mi gloss trae luz" });
// 5. la selfie
pon("aire", v.frase(9).inicio + 0.25, { db: -15, que: "el celular" });
pon("cristal", v.frase(9).t("brillo") + 0.1, { db: -14, vel: 0.9, que: "brillan los labios" });
pon("cuadro", m5.foto, { db: -12, que: "la foto" });
pon("toque", m5.envia, { db: -15, que: "envíaselo" });

export default e;
