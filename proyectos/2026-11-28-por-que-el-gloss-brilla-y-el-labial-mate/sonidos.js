// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-hook.js";
import { momentos as m2 } from "./video/planos/02-superficie.js";
import { momentos as m3 } from "./video/planos/03-punto.js";
import { momentos as m4 } from "./video/planos/04-gloss.js";
import { momentos as m5 } from "./video/planos/05-beneficios.js";
import { momentos as m6 } from "./video/planos/06-tuyo.js";
import { momentos as m7 } from "./video/planos/07-marca.js";
import { momentos as m8 } from "./video/planos/08-cierre.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// 1. el hook: la franja barre; destello en el gloss; en el mate, nada; las muestras caen; el foco; la gotita
pon("aire", 0, { ancla: "empieza", db: -11, vel: 0.7, que: "la franja de luz barre los labios" });
pon("cristal", m1.brilla + 0.05, { db: -9, que: "destello en el gloss" });
pon("aire", m1.mate, { db: -16, vel: 0.5, reves: true, que: "en el mate la luz se pierde" });
pon("pelota", v.frase(2).t("color") + 0.4, { db: -17, vel: 1.3, que: "caen las muestras de rosa" });
pon("clic", m1.luz, { db: -12, que: "se enciende el foco" });
pon("aire", m1.luz + 0.1, { db: -16, vel: 0.6, que: "el foco entra girando" });
pon("toque", m1.mojado + 0.15, { db: -12, vel: 1.1, que: "el brillo mojado y la gotita" });
// 2. la superficie: entramos, los rayos rebotan, el espejo, la cámara al mate, se rompen
pon("empujon", m2.entra + 0.25, { db: -11, que: "entramos al labio de cerca" });
pon("clic", v.frase(3).t("gloss") + 0.05, { db: -16, vel: 1.2, que: "rebota el primer grupo de rayos" });
pon("sube", m2.liso, { db: -14, que: "el reflejo corre por la capa lisa" });
pon("cristal", v.frase(3).t("devuelve") + 0.1, { db: -15, vel: 1.2, que: "los rayos rebotan juntos" });
pon("estallido", m2.espejo + 0.1, { db: -14, lp: 2400, vel: 1.3, que: "fogonazo de espejo" });
pon("cristal", m2.espejo + 0.15, { db: -11, que: "la capa se vuelve espejo" });
pon("aire", m2.mate - 0.3, { db: -12, vel: 0.6, que: "la cámara se desliza al mate" });
pon("tic", v.frase(4).t("relieves") + 0.05, { db: -16, lp: 6000, que: "los granitos" });
pon("tic", v.frase(4).t("diminutos") + 0.1, { db: -17, lp: 6000, vel: 1.1, que: "los granitos" });
pon("roca", m2.rompen + 0.05, { db: -14, vel: 1.6, que: "los rayos se rompen" });
pon("aire", v.frase(4).t("direcciones"), { db: -16, vel: 0.8, que: "salen en todas direcciones" });
// 3. el punto de luz: la cámara se aleja, el punto se enciende, los labios se llenan
pon("aire", v.frase(5).inicio + 0.15, { db: -14, vel: 0.6, que: "la cámara se aleja del labio" });
pon("cristal", m3.punto + 0.1, { db: -10, que: "el punto de luz" });
pon("aprieta", m3.llenos, { db: -13, vel: 1.2, reves: true, que: "los labios se llenan" });
// 4. el gloss: llega, destello, la tapa, gira, se abre, se enciende, te miras, el brillo
pon("empujon", m4.llega + 0.15, { db: -13, vel: 1.2, que: "el gloss llega desde abajo" });
pon("cristal", v.frase(6).t("innata") + 0.15, { db: -14, vel: 1.1, que: "el destello" });
pon("aire", m4.salta - 0.1, { db: -13, vel: 0.9, que: "el gloss da un saltito" });
pon("clic", m4.luzTapa, { db: -13, que: "la tapa se enciende un instante" });
pon("desliza", m4.gira, { db: -13, que: "gira y enseña el espejo" });
pon("enganche", m4.abre, { db: -12, que: "se abre la tapa" });
pon("sube", m4.enciende, { db: -10, que: "se enciende la luz" });
pon("aire", m4.miras - 0.2, { db: -15, vel: 0.8, que: "la cámara se acerca al espejo" });
pon("cristal", m4.brillo + 0.5, { db: -11, vel: 1.2, que: "el brillo aparece" });
// 5. los beneficios: la gota, el aro, el volumen
pon("aire", v.frase(8).inicio + 0.15, { db: -16, vel: 0.9, que: "la gota cae" });
pon("toque", m5.toca, { db: -10, vel: 0.8, que: "la gota toca el labio" });
pon("sube", m5.dura - 0.1, { db: -14, vel: 0.9, que: "el aro dorado da la vuelta" });
pon("aprieta", m5.volumen + 0.1, { db: -12, vel: 1.2, reves: true, que: "los labios se inflan" });
pon("cristal", m5.volumen + 0.3, { db: -15, que: "destello" });
// 6. es el tuyo: la cámara se acerca, su brillo, la varita, resalta
pon("aire", v.frase(9).inicio + 0.2, { db: -15, vel: 0.5, que: "la cámara se acerca a ella" });
pon("clic", v.frase(9).t("truco") + 0.1, { db: -16, vel: 1.3, que: "parpadea" });
pon("sube", m6.tuyo, { db: -13, que: "su brillo" });
pon("desliza", m6.entraVarita + 0.1, { db: -13, que: "entra la varita" });
pon("cristal", m6.resalta + 0.2, { db: -11, que: "el gloss resalta" });
// 7. la marca
pon("aire", v.frase(10).inicio + 0.1, { db: -13, que: "llega el gloss" });
pon("clic", m7.logo, { db: -11, que: "llega el logo" });
pon("cristal", m7.brillo + 0.15, { db: -12, que: "destellos dorados" });
pon("cristal", m7.naciste + 0.2, { db: -14, vel: 0.9, que: "destello en el gloss" });
// 8. el cierre: los labios partidos; el mate se vuelve gloss
pon("aire", v.frase(11).inicio + 0.15, { db: -15, vel: 0.6, que: "vuelven los labios partidos" });
pon("aire", v.frase(11).t("suelta"), { db: -13, vel: 0.8, que: "la franja barre" });
pon("cristal", m8.mate + 0.2, { db: -9, que: "el mate se vuelve gloss" });

export default e;
