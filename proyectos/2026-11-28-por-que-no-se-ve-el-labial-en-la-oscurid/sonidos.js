// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-hook.js";
import { momentos as m2 } from "./video/planos/02-luz.js";
import { momentos as m3 } from "./video/planos/03-gloss.js";
import { momentos as m4 } from "./video/planos/04-beneficios.js";
import { momentos as m5 } from "./video/planos/05-brillo.js";
import { momentos as m6 } from "./video/planos/06-marca.js";
import { momentos as m7 } from "./video/planos/07-cierre.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// 1. la pista: la cámara se acerca; el foco se apaga, vuelve y se apaga; sube al ojo y baja a la boca
pon("aire", 0, { ancla: "empieza", db: -12, vel: 0.7, que: "la cámara se acerca a la boca" });
pon("clic", m1.apaga1, { db: -10, vel: 0.8, que: "el foco se apaga" });
pon("clic", m1.enciende, { db: -11, vel: 1.1, que: "el foco vuelve" });
pon("cristal", m1.enciende + 0.08, { db: -14, que: "el rojo brilla" });
pon("clic", m1.apaga2, { db: -10, vel: 0.8, que: "el foco se apaga otra vez" });
pon("aire", v.frase(3).t("culpa") + 0.6, { db: -14, vel: 0.6, que: "la cámara sube al ojo" });
pon("aire", m1.rojo - 0.4, { db: -14, vel: 0.7, reves: true, que: "baja a la boca" });
pon("aire", v.frase(3).t("desaparecer"), { db: -16, vel: 0.5, reves: true, que: "el rojo se apaga" });
pon("aire", v.frase(2).t("te") + 0.1, { db: -16, vel: 0.6, que: "la cámara sigue acercándose" });
pon("aire", v.frase(2).t("negro") + 0.3, { db: -16, vel: 0.5, reves: true, que: "los labios quedan negros" });
pon("clic", v.frase(3).t("ojos"), { db: -15, que: "llega al ojo" });
pon("aire", v.frase(3).t("colores"), { db: -16, vel: 0.7, que: "todo en grises" });
// 2. la luz que devuelve el color
pon("aire", v.frase(4).inicio + 0.2, { db: -14, vel: 0.6, que: "la boca a oscuras" });
pon("clic", v.frase(4).t("labial") + 0.1, { db: -16, vel: 0.9, que: "la luz se prepara" });
pon("sube", v.frase(4).t("color") + 0.1, { db: -14, que: "llega la luz" });
pon("aire", m2.luz - 0.3, { db: -14, vel: 0.8, que: "la luz recorre los labios" });
pon("cristal", m2.luz + 0.2, { db: -12, que: "vuelve el rojo" });
// 3. el gloss: llega, destello, la tapa, gira al espejo, se abre, se enciende, te miras, vuelve el color
pon("aire", m3.llega + 0.05, { db: -12, que: "el gloss llega flotando" });
pon("cristal", v.frase(5).t("Innata") + 0.15, { db: -14, vel: 1.1, que: "el destello" });
pon("clic", m3.luzTapa + 0.1, { db: -13, que: "la tapa se enciende un instante" });
pon("desliza", m3.gira, { db: -13, que: "el gloss gira y enseña el espejo" });
pon("enganche", m3.abre, { db: -12, que: "se abre la tapa" });
pon("sube", m3.enciende, { db: -9, que: "se enciende la luz" });
pon("cristal", m3.enciende + 0.06, { db: -12, vel: 0.8, que: "se enciende la luz" });
pon("aire", m3.miras - 0.2, { db: -15, vel: 0.8, que: "aparecen sus labios en el espejo" });
pon("cristal", m3.color + 0.3, { db: -12, vel: 1.2, que: "vuelve el color" });
// 4. los beneficios: la gota, el reloj, los labios que se llenan
pon("toque", m4.gota, { db: -11, vel: 0.8, que: "cae la gota" });
pon("tic", m4.reloj + 0.2, { db: -15, que: "el reloj" });
pon("tic", m4.reloj + 0.45, { db: -16, vel: 1.05, que: "el reloj" });
pon("aprieta", m4.volumen + 0.1, { db: -13, vel: 1.2, que: "los labios se llenan" });
pon("clic", m4.apaga, { db: -11, vel: 0.8, que: "se apaga la luz alrededor" });
pon("cristal", m4.apaga + 0.35, { db: -14, que: "los labios brillan" });
pon("cristal", m4.destella + 0.1, { db: -15, vel: 1.15, que: "destellan en la oscuridad" });
// 5. el brillo con el que naciste: las chispas, la luz que vuelve
pon("sube", m5.chispas - 0.1, { db: -14, vel: 0.9, que: "nacen las chispas" });
pon("aire", v.frase(8).t("oscuridad"), { db: -16, vel: 0.6, que: "las chispas suben" });
pon("desliza", v.frase(8).t("hay"), { db: -15, vel: 0.9, que: "entra la varita" });
pon("sube", m5.luz, { db: -10, que: "vuelve todo el color" });
pon("cristal", m5.luz + 0.3, { db: -13, que: "el destello en los labios" });
// 6. la marca
pon("aire", m6.logo + 0.05, { db: -13, que: "llega el gloss y el logo" });
pon("cristal", v.frase(9).t("brillo"), { db: -12, que: "el destello en el logo" });
// 7. el cierre
pon("aire", v.frase(10).inicio + 0.15, { db: -13, vel: 0.6, que: "la cámara se aleja" });
pon("sube", m7.amiga, { db: -16, vel: 1.1, que: "ella se retoca con la luz" });

export default e;
