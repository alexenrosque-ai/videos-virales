// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-mesa.js";
import { momentos as m2 } from "./video/planos/02-gloss.js";
import { momentos as m3 } from "./video/planos/03-combo.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// 1. la mesa
pon("late", 0, { ancla: "empieza", db: -17, que: "el taller" });
for (const [k, t] of Object.entries(m1)) pon(["papel", "desliza", "cristal", "aire"][Object.keys(m1).indexOf(k) % 4], t, { db: -14, que: k });
// 2. el gloss
pon("desliza", m2.gloss, { db: -13, que: "entra el gloss" });
pon("sube", m2.luz, { db: -13, que: "se enciende la luz" });
pon("aire", m2.juntos, { db: -14, que: "llega el tarro" });
pon("cristal", m2.combo + 0.1, { db: -12, que: "el combo" });
// 3. el nombre
pon("golpe", m3.combo, { db: -14, que: "COMBO" });
pon("golpe", m3.glow, { db: -13, que: "GLOW" });
pon("aprieta", m3.pronto, { db: -12, que: "el sello" });
pon("toque", m3.preventa, { db: -15, que: "preventa" });
pon("madera", m3.primeras, { db: -14, que: "cae la etiqueta" });
pon("cash", m3.primeras + 1.4, { db: -15, que: "precio especial" });
pon("tic", m3.quiero, { db: -13, que: "comentario" });
pon("tic", m3.quiero + 0.32, { db: -14, que: "comentario" });
pon("tic", m3.quiero + 0.64, { db: -14, que: "comentario" });
pon("timbre", m3.avisamos + 0.1, { db: -15, que: "la campanita" });

export default e;
