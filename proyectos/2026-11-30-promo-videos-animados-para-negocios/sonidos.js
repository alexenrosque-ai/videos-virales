// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-feed.js";
import { momentos as m2 } from "./video/planos/02-descuento.js";
import { momentos as m3 } from "./video/planos/03-calle.js";
import { momentos as m4 } from "./video/planos/04-dibujo.js";
import { momentos as m5 } from "./video/planos/05-sin.js";
import { momentos as m6 } from "./video/planos/06-chat.js";
import { momentos as m7 } from "./video/planos/07-cta.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// 1. el scroll rápido y el frenazo en el video
m1.pasa.forEach((t, i) => pon("aire", t, { ancla: "empieza", db: i === 0 ? -9 : -13, vel: 1.1 + 0.05 * (i % 2), que: "pasa una publicación" }));
pon("toque", m1.pasa[0] + 0.02, { db: -14, que: "el pulgar toca la pantalla" });
pon("clic", m1.aterriza, { db: -11, que: "frena en el video" });
pon("late", v.t("este") + 0.08, { db: -12, que: "el video late" });
pon("aire", m1.aleja, { ancla: "empieza", db: -13, vel: 0.7, que: "la cámara se aleja" });
m1.insignias.forEach((t, i) => pon("clic", t + 0.08, { db: -13, vel: 1 + 0.08 * i, que: "llega una insignia" }));
pon("sube", v.t("vende") + 0.1, { db: -16, vel: 0.9, que: "el video sigue, la barra avanza" });
pon("tic", v.t("nada") + 0.1, { db: -16, que: "la barra avanza" });
// 2. la etiqueta del descuento y el signo de interrogación
pon("aire", m2.cae, { ancla: "empieza", db: -13, que: "cae la etiqueta" });
pon("enganche", m2.cae + 0.38, { db: -13, que: "la etiqueta se engancha" });
pon("aire", m2.suelta, { ancla: "empieza", db: -13, vel: 0.8, que: "la etiqueta se suelta y cae" });
pon("sube", m2.sube + 0.1, { db: -11, que: "sube el signo" });
pon("estallido", m2.curiosidad + 0.05, { db: -12, lp: 2000, vel: 1.3, corta: v.frase(4).inicio, que: "fogonazo de curiosidad" });
// 3. la calle
pon("aire", m3.empana, { ancla: "empieza", db: -15, vel: 0.6, que: "el vaho sube" });
pon("clic", m3.letrero1 + 0.05, { db: -13, que: "se enciende el letrero" });
pon("aire", m3.viaja, { ancla: "empieza", db: -12, vel: 0.7, que: "la cámara viaja por la calle" });
pon("hueco", m3.dolor + 0.08, { db: -15, vel: 1.2, que: "el rayo de dolor" });
pon("cristal", m3.frio + 0.2, { db: -14, que: "la escarcha" });
pon("clic", m3.letrero2 + 0.05, { db: -13, que: "se enciende el letrero" });
pon("empujon", m3.entra + 0.75, { db: -11, que: "la cámara entra en la vitrina" });
pon("desliza", m3.cierre, { ancla: "empieza", db: -15, que: "sube el cierre del video" });
pon("clic", v.frase(5).t("final") + 0.75, { db: -13, que: "llega el logo" });
pon("clic", v.frase(5).t("respuesta") + 0.1, { db: -14, vel: 1.1, que: "llega el nombre" });
pon("late", m3.logo + 0.12, { db: -11, que: "el logo se enciende" });
// 4. el dibujo
pon("papel", m4.traza, { ancla: "empieza", db: -15, que: "empieza el trazo" });
pon("tic", m4.traza + 1.2, { db: -17, que: "el lápiz dibuja" });
pon("tic", m4.traza + 2.2, { db: -17, que: "el lápiz dibuja" });
pon("pelota", m4.animado + 0.02, { db: -12, que: "las gafas saltan con color" });
m4.palabras.forEach((t, i) => pon("clic", t + 0.06, { db: -14, vel: 1 + 0.1 * i, que: "sale una palabra" }));
// 5. las tarjetas tachadas
m5.llegan.forEach((t, i) => pon("aire", t + 0.12, { ancla: "empieza", db: -14, vel: 1.2, que: "llega una tarjeta" }));
m5.tachas.forEach((t, i) => pon("golpe", t + 0.1, { db: -12, vel: 1 + 0.05 * i, que: "la X tacha" }));
// 6. el chat
m6.mensajes.forEach((t, i) => pon("aviso", t + 0.05, { db: -15, vel: 1 + 0.04 * i, que: "llega un mensaje" }));
pon("golpe", m6.sello + 0.18, { db: -12, que: "el sello de aprobado" });
pon("clic", m6.listo + 0.1, { db: -14, que: "los vistos se ponen azules" });
pon("aire", m6.portada, { ancla: "empieza", db: -12, que: "la portada salta fuera" });
m6.textos.forEach((t, i) => pon("papel", t + 0.15, { db: -16, vel: 1.1 + 0.05 * i, que: "sale un texto" }));
// 7. el botón y el regalo
pon("aire", v.frase(10).inicio + 0.05, { ancla: "empieza", db: -13, que: "entra el botón" });
pon("aprieta", m7.aprieta, { db: -9, que: "el pulgar aprieta el botón" });
pon("estallido", m7.aprieta + 0.03, { db: -14, lp: 2500, vel: 1.4, que: "fogonazo y confeti" });
pon("aire", m7.cae, { ancla: "empieza", db: -13, que: "cae la etiqueta" });
pon("enganche", m7.cae + 0.4, { db: -13, que: "la etiqueta se engancha" });
pon("cash", m7.sello + 0.1, { db: -10, que: "el sello GRATIS" });

export default e;
