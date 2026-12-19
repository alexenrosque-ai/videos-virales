// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-madrugada.js";
import { momentos as m2 } from "./video/planos/02-rocia.js";
import { momentos as m3 } from "./video/planos/03-pelo.js";
import { momentos as m4 } from "./video/planos/04-pronto.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// 1. la madrugada
pon("late", 0, { ancla: "empieza", db: -18, que: "la noche" });
pon("aire", m1.huele, { db: -14, que: "la olfatea" });
pon("tic", m1.fritanga, { db: -15, que: "el olor" });
pon("tic", m1.fritanga + 0.3, { db: -15, que: "el olor" });
pon("toque", 3.92, { db: -16, que: "madrugada" });
pon("aire", 5.44, { db: -15, que: "la huele" });
pon("golpe", m1.asco, { db: -15, que: "cara de asco" });
pon("desliza", v.frase(3).inicio + 0.2, { db: -15, que: "la hija responde" });
pon("cristal", m1.perfume, { db: -13, que: "sale el perfume" });
// 2. la mamá rocía todo
pon("aire", v.frase(4).inicio + 0.2, { db: -13, que: "pfff" });
pon("cristal", m2.rico, { db: -14, que: "qué rico" });
pon("aire", m2.perro, { db: -12, que: "al perro" });
pon("aire", m2.sofa, { db: -12, que: "al sofá" });
pon("aire", m2.papa, { db: -12, que: "al papá" });
// 3. ¡es para el pelo!
pon("golpe", m3.mama + 0.2, { db: -15, que: "¡mamá!" });
pon("aire", m3.pelo - 0.1, { db: -13, que: "le rocía el pelo" });
pon("cristal", m3.pelo + 0.15, { db: -14, que: "el pelo brilla" });
// 4. muy pronto
pon("sube", m4.perfume, { db: -14, que: "el frasco" });
pon("madera", m4.pronto, { db: -14, que: "cae la etiqueta" });
pon("toque", m4.mama, { db: -14, que: "corazón" });
pon("clic", m4.etiqueta, { db: -13, que: "etiqueta" });

export default e;
