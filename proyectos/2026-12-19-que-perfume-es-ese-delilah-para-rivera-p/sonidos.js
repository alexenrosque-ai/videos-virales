// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-ascensor.js";
import { momentos as m2 } from "./video/planos/02-delilah.js";
import { momentos as m3, pines } from "./video/planos/03-precio.js";
import { momentos as m4 } from "./video/planos/04-cierre.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// escena 1-2: el ascensor
pon("clic", 0.08, { db: -12, que: "primer globo" });
pon("clic", m1.tres + 0.05, { db: -13, vel: 1.08, que: "segundo globo" });
pon("clic", m1.veces + 0.05, { db: -13, vel: 1.15, que: "tercer globo" });
for (let i = 1; i <= 3; i++) pon("tic", 0.6 + (i / 4) * (m1.cinco + 0.1 - 0.6), { db: -15, vel: 1 + i * 0.05, que: "el piso sube" });
pon("pitido", m1.cinco + 0.05, { db: -13, que: "el piso llega al 5" });
pon("aire", m1.piso2 + 0.4, { db: -14, vel: 0.7, que: "la cámara va a el muchacho" });
pon("tic", m1.piso2 + 0.03, { db: -14, que: "el piso cambia a 2" });
pon("aire", v.frase(2).t("camiseta"), { db: -19, vel: 0.6, lp: 4000, que: "el aroma ronda al muchacho" });
pon("aire", v.frase(3).t("rayas"), { db: -19, vel: 0.6, lp: 4000, que: "el aroma ronda al señor" });
pon("aire", v.frase(2).t("acerco") - 0.1, { db: -15, vel: 0.8, que: "el muchacho se inclina" });
pon("aire", m1.olerme + 0.05, { db: -15, vel: 1.4, lp: 5000, que: "el muchacho huele" });
pon("tic", m1.piso3 + 0.03, { db: -14, que: "el piso cambia a 3" });
pon("aire", m1.piso3 + 0.4, { db: -14, vel: 0.7, que: "la cámara va al señor" });
pon("clic", m1.mira + 0.2, { db: -14, que: "levanta la vista" });
pon("tic", m1.piso4 + 0.03, { db: -14, que: "el piso cambia a 4" });
pon("aire", m1.piso4 + 0.4, { db: -14, vel: 0.7, que: "la cámara va al de la camisa de puntos" });
pon("aire", v.frase(4).t("puntos"), { db: -16, vel: 0.5, que: "el aroma llega al de la camisa de puntos" });
pon("enganche", m1.quita + 0.2, { db: -13, que: "se quita los audífonos" });
pon("clic", v.frase(4).t("preguntarme") + 0.1, { db: -12, que: "su globo" });
// escena 3: la mañana y Delilah
pon("sube", m2.manana + 0.3, { db: -15, vel: 0.8, que: "sale el sol" });
pon("aire", m2.echado + 0.15, { db: -12, vel: 1.6, lp: 7000, que: "el spray" });
pon("clic", v.frase(5).t("temprano") + 0.3, { db: -16, que: "el sol llega arriba" });
pon("aire", m2.delilah - 0.3, { db: -13, vel: 0.6, que: "se funde al terciopelo" });
pon("cristal", m2.delilah + 0.15, { db: -11, que: "el frasco brilla" });
pon("sube", m2.delilah + 1.1, { db: -17, vel: 0.6, que: "las chispas del terciopelo" });
pon("aire", m2.olor, { db: -14, vel: 0.6, que: "el aroma gira" });
for (let i = 0; i < 4; i++) pon("tic", m2.dura + i * 0.35, { db: -16, vel: 1 + i * 0.04, que: "el reloj corre" });
// escena 4: el precio
pon("desliza", m3.rivera - 0.1, { db: -14, que: "el frasco se corre" });
pon("golpe", m3.precio + 0.15, { db: -12, que: "cae la etiqueta" });
pon("clic", m3.envio + 0.2, { db: -12, que: "ENVÍO GRATIS" });
pines.forEach((t, i) => pon("tic", t, { db: -15, vel: 1 + i * 0.05, que: "un pin" }));
// escena 5: el cierre
pon("clic", m4.pregunten + 0.1, { db: -13, que: "el globo de la pregunta" });
pon("pitido", m4.ascensor + 0.05, { db: -11, vel: 0.9, que: "ding: piso 5" });
pon("clic", m4.ya + 0.15, { db: -12, que: "Es Delilah" });
pon("toque", m4.guino + 0.15, { db: -15, que: "el guiño" });
pon("sube", m4.escribeme + 0.2, { db: -12, que: "sube el WhatsApp" });
pon("toque", m4.whatsapp + 0.1, { db: -12, que: "el botón late" });
pon("aviso", m4.catalogo - 0.05, { db: -9, que: "llega el mensaje" });
for (let i = 0; i < 4; i++) pon("tic", m4.catalogo + 0.2 + i * 0.12, { db: -16, vel: 1 + i * 0.05, que: "un frasquito" });

export default e;
