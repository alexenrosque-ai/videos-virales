// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-olor.js";
import { momentos as m2 } from "./video/planos/02-pregunta.js";
import { momentos as m3 } from "./video/planos/03-tio.js";
import { momentos as m4 } from "./video/planos/04-pelo.js";
import { momentos as m5 } from "./video/planos/05-pronto.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// 1. el olor
pon("aire", m1.huele, { ancla: "empieza", db: -14, vel: 0.9, que: "se huele el pelo" });
pon("sube", m1.bunuelo, { db: -13, que: "sale volando el buñuelo" });
pon("sube", m1.natilla, { db: -14, vel: 1.15, que: "sale la natilla" });
pon("tic", m1.noche, { db: -13, que: "24 DIC" });
pon("hueco", m1.horror, { db: -13, que: "horrorizada" });
pon("toque", m1.perfume, { db: -13, que: "el perfume" });
// 2. la pregunta
pon("aire", v.frase(4).inicio + 0.3, { db: -15, vel: 0.9, que: "corta a la mamá" });
pon("tic", m2.tio, { db: -12, que: "el ?" });
// 3. el tío
pon("desliza", m3.senala + 0.3, { db: -13, que: "entra el brazo" });
pon("late", m3.dormido, { db: -15, que: "las z" });
pon("clic", m3.manchada, { db: -12, que: "el círculo en la mancha" });
// 4. es para el pelo
pon("empujon", m4.es + 0.3, { db: -14, que: "sacude el perfume" });
pon("toque", m4.pelo, { db: -12, que: "¡es para el pelo!" });
// 5. muy pronto
pon("aire", m5.perfume, { db: -13, que: "llega el frasco" });
pon("clic", m5.pronto, { db: -11, que: "cae la etiqueta" });
pon("cristal", m5.mama, { db: -13, que: "el corazón" });
pon("tic", m5.etiqueta, { db: -13, que: "@mamá" });

// rellenos: que nada quede mudo más de 2 s
pon("aire", 4.7, { db: -15, vel: 0.8, que: "la cámara se aleja" });
pon("aire", 7.6, { db: -16, vel: 0.8, que: "la cámara sigue" });

export default e;
