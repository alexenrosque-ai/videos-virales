// Los efectos: cada uno en lo que se mueve, en el fotograma en que se mueve (mira guia/sonido.md).
import { v } from "#voz";
import { momentos as m1 } from "./video/planos/01-taxi.js";
import { momentos as m2 } from "./video/planos/02-retrovisor.js";
import { momentos as m3 } from "./video/planos/03-frontal.js";
import { momentos as m4 } from "./video/planos/04-gloss.js";
import { momentos as m5 } from "./video/planos/05-pasada.js";
import { momentos as m6 } from "./video/planos/06-fiesta.js";
import { momentos as m7 } from "./video/planos/07-apagon.js";
import { momentos as m8 } from "./video/planos/08-marca.js";
import { momentos as m9 } from "./video/planos/09-cierre.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });

// 1. el taxi: la cámara entra, las luces pasan, se apaga, el celular, la linterna, el fogonazo
pon("empujon", 0.9, { db: -9, que: "la cámara entra entre los cabezales" });
pon("aire", m1.taxi, { db: -15, vel: 0.6, que: "pasan las luces de la calle" });
pon("aire", m1.apaga, { db: -15, vel: 0.5, reves: true, que: "se acaban las farolas" });
pon("clic", v.frase(1).t("espejo") + 0.2, { db: -16, vel: 1.2, que: "parpadea" });
pon("desliza", m1.linterna - 0.1, { db: -13, que: "sube el celular" });
pon("clic", m1.flash, { db: -11, vel: 1.1, que: "se enciende la linterna" });
pon("estallido", m1.encandila + 0.05, { db: -12, lp: 3000, vel: 1.4, que: "el fogonazo de la linterna" });
// 2. el retrovisor
pon("aire", v.frase(3).inicio + 0.12, { db: -14, vel: 0.7, que: "la cámara se acerca al retrovisor" });
pon("clic", v.frase(3).inicio + 0.7, { db: -17, vel: 1.3, que: "el taxista parpadea" });
pon("toque", m2.mira + 0.1, { db: -12, vel: 0.9, que: "la mira y alza la ceja" });
// 3. la cámara frontal
pon("aire", m3.sube + 0.05, { db: -13, que: "sube el celular" });
pon("toque", v.frase(4).t("camara") + 0.1, { db: -14, vel: 1.2, que: "la cámara frontal" });
pon("aire", m3.baja + 0.1, { db: -13, vel: 0.8, reves: true, que: "el celular se baja" });
// 4. el gloss
pon("clic", v.frase(5).t("preocupa") + 0.3, { db: -17, vel: 1.2, que: "parpadea, tranquila" });
pon("desliza", m4.saca, { db: -12, que: "saca el gloss" });
pon("cristal", m4.innata + 0.15, { db: -12, que: "el destello" });
pon("enganche", m4.abre, { db: -12, que: "se abre la tapa" });
pon("sube", m4.enciende, { db: -10, que: "se enciende la luz" });
pon("aire", v.frase(6).t("ilumina"), { db: -15, vel: 0.7, que: "la cámara se acerca a la boca" });
pon("aire", m4.gira - 0.2, { db: -13, que: "el gloss pasa delante y gira" });
pon("cristal", m4.espejo + 0.3, { db: -12, vel: 1.1, que: "sus labios en el espejo" });
// 5. la pasada
pon("desliza", m5.pasada, { db: -14, vel: 1.2, que: "primera pasada" });
pon("desliza", m5.dos, { db: -14, vel: 1.3, que: "segunda pasada" });
pon("aire", v.frase(8).t("segundos"), { db: -14, vel: 0.7, que: "la cámara se aleja" });
pon("cristal", m5.lista + 0.25, { db: -10, que: "lista" });
pon("sube", m5.hidrata, { db: -15, vel: 1.1, que: "el brillo corre" });
pon("aire", m5.dura - 0.3, { db: -15, vel: 0.6, que: "pasan las farolas" });
pon("aire", m5.volumen - 0.2, { db: -14, vel: 0.9, que: "la cámara entra a los labios" });
pon("cristal", m5.volumen + 0.35, { db: -13, que: "destello" });
// 6. la fiesta y la foto
pon("sube", m6.fiesta - 0.2, { db: -12, que: "entran las luces de la fiesta" });
pon("estallido", m6.foto + 0.05, { db: -13, lp: 3500, vel: 1.6, que: "el flash de la foto" });
pon("papel", m6.foto + 0.5, { db: -13, que: "la foto se congela" });
// 7. el apagón
pon("aire", v.frase(11).inicio + 0.1, { db: -15, vel: 0.8, que: "sube el gloss encendido" });
pon("cristal", v.frase(11).t("brillo") + 0.15, { db: -14, que: "sus labios brillan" });
pon("golpe-hondo", m7.apagon, { db: -10, que: "se apagan las luces" });
pon("aire", v.frase(11).t("luz") + 0.2, { db: -15, vel: 0.6, que: "la cámara se acerca al gloss" });
pon("cristal", m7.contigo + 0.25, { db: -11, que: "destello en el gloss" });
// 8. la marca
pon("aire", m8.llega, { db: -13, que: "llega el gloss" });
pon("clic", m8.logo, { db: -11, que: "llega el logo" });
pon("cristal", m8.brillo + 0.15, { db: -12, que: "destellos dorados" });
pon("cristal", m8.naciste + 0.2, { db: -14, vel: 0.9, que: "destello en el gloss" });
// 9. el cierre
pon("aire", v.frase(13).inicio + 0.15, { db: -14, vel: 0.6, que: "las luces pasan" });
pon("cristal", m9.amiga + 0.35, { db: -13, que: "destello en sus labios" });
pon("empujon", m9.taxi - 0.3, { db: -12, vel: 0.8, reves: true, que: "la cámara sale entre los cabezales" });

export default e;
