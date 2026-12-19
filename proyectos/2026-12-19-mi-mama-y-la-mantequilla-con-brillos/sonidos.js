// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-cocina.js";
import { momentos as m2 } from "./video/planos/02-piel.js";
import { momentos as m3 } from "./video/planos/03-reina.js";
import { momentos as m4 } from "./video/planos/04-combo.js";
import { momentos as m5 } from "./video/planos/05-guino.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// 1. la cocina
pon("late", 0, { ancla: "empieza", db: -18, que: "la cocina" });
pon("desliza", m1.abre, { db: -14, que: "abre el frasco" });
pon("tic", 2.8, { db: -16, que: "la cocina" });
pon("metal", m1.cuchillo, { db: -15, que: "el cuchillo" });
pon("aire", m1.baja, { db: -15, que: "baja a la arepa" });
pon("empujon", m1.entra, { db: -14, que: "entra la hija" });
pon("golpe", m1.no, { db: -13, que: "¡NO!" });
pon("aire", 7.6, { db: -16, que: "se para todo" });
pon("toque", 9.1, { db: -15, que: "¿y entonces?" });
pon("cristal", m1.brilla, { db: -12, que: "brilla" });
// 2. la piel
pon("sube", m2.corporal - 0.1, { db: -15, que: "el frasco grande" });
pon("cristal", m2.brillos, { db: -13, que: "brillos" });
pon("desliza", m2.piel - 0.2, { db: -14, que: "entra el brazo" });
// 3. la reina
pon("aire", v.frase(6).inicio + 0.1, { db: -15, que: "sube el brazo" });
pon("cristal", m3.brazos, { db: -13, que: "el brazo brilla" });
pon("lingote", m3.reina, { db: -14, que: "la corona" });
// 4. el combo
pon("golpe", m4.combo, { db: -14, que: "COMBO" });
pon("golpe", m4.glow, { db: -13, que: "GLOW" });
pon("desliza", m4.gloss - 0.2, { db: -14, que: "entra el gloss" });
pon("sube", m4.luz, { db: -13, que: "se enciende" });
pon("madera", m4.preventa, { db: -14, que: "cae la etiqueta" });
// 5. el guiño y el quiero
pon("toque", m5.regalan, { db: -14, que: "el moño" });
pon("clic", m5.cierto + 0.05, { db: -13, que: "guiño" });
pon("tic", m5.quiero - 0.1, { db: -13, que: "comentario" });
pon("timbre", m5.avisamos, { db: -15, que: "la campanita" });

export default e;
