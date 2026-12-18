// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-bolso.js";
import { momentos as m2 } from "./video/planos/02-gloss.js";
import { momentos as m3 } from "./video/planos/03-retoca.js";
import { momentos as m4 } from "./video/planos/04-cierre.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// 1. el bolso se llena
pon("late", 0, { ancla: "empieza", db: -17, que: "la rumba" });
pon("aire", v.frase(1).t("bolso"), { db: -15, que: "el bolso se abre" });
pon("papel", m1.cedula, { db: -12, que: "la cédula" });
pon("papel", m1.taxi, { db: -13, vel: 1.1, que: "los billetes" });
pon("enganche", m1.cargador, { db: -13, que: "el cargador" });
pon("toque", m1.chicle, { db: -13, que: "el chicle" });
pon("hueco", m1.apaga, { db: -14, que: "se apaga la luz" });
// 2. el gloss
pon("desliza", m2.cae, { db: -12, que: "cae el gloss" });
pon("sube", m2.luz, { db: -13, que: "se enciende la luz" });
pon("clic", m2.tapa, { db: -13, que: "la tapa" });
// 3. se retoca
pon("aire", m3.espejo, { db: -15, que: "el espejo" });
pon("desliza", m3.retoco, { db: -15, que: "la varita" });
pon("cristal", m3.brilla, { db: -12, que: "el brillo" });
// 4. el cierre
pon("cristal", m4.brillo, { db: -13, vel: 0.9, que: "el brillo" });
pon("toque", m4.amiga, { db: -15, que: "envíaselo" });

export default e;
