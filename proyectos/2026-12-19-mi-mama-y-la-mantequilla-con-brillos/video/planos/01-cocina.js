// «Mija, ¿y esta mantequilla tan rara?». Mi mamá, en la cocina, con el cuchillo y la arepa lista.
//  «¡Mamá, no! ¡Eso no es para la arepa!». «¿Y entonces por qué brilla?».
// La cocina: la mamá a la derecha, con el cuchillo; en el mesón, el frasco abierto y la arepa en su plato.
// - «arepa»: el cuchillo, con crema, baja hacia la arepa. «no»: la hija entra corriendo por la izquierda y todo se para.
// - «brilla»: la cámara se acerca al frasco y la crema brilla con un destello.
import * as k from "#kit";
import { v } from "#voz";
import { vista, sinVista } from "#piezas/estudio.js";
import { destello } from "#piezas/gloss-luz.js";
import { velo, marca, mama, hija, cocina, meson, arepa, cuchillo, mantequilla } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f1 = v.frase(1), f2 = v.frase(2), f3 = v.frase(3), f4 = v.frase(4);
const Tmant = f1.t("mantequilla"), Tcuchillo = f2.t("cuchillo"), Tarepa = f2.t("arepa"), T3 = f3.inicio, Tno = f3.t("no"), T4 = f4.inicio, Tbrilla = f4.t("brilla"), Tfin = v.frase(5).inicio;
export const desde = 0;
export const momentos = { abre: Tmant, cuchillo: Tcuchillo, baja: Tarepa, entra: T3, no: Tno, brilla: Tbrilla + 0.1 };

export function dibuja(g, t) {
  const zoom = su(tr(t, T4 - 0.1, Tbrilla));
  const Z = mez(1.0, 2.0, zoom), cx = mez(540, 600, zoom), cy = mez(1000, 1340, zoom);
  vista(g, Z, cx, cy);
  cocina(g);
  // la mamá y la hija, detrás del mesón
  mama(g, 760, 900, 0.68, { t, risa: 0 });
  const llega = entra(tr(t, T3 - 0.25, T3 + 0.25));
  if (llega > 0) hija(g, mez(-400, 270, llega), 920, 0.6, { t, risa: 0.5 * (1 - su(tr(t, T4, T4 + 0.3))) });
  meson(g);
  // el frasco y la arepa
  mantequilla(g, 600, 1360, 0.5, { t, abierto: su(tr(t, Tmant - 0.2, Tmant + 0.4)) });
  arepa(g, 300, 1400, 0.9);
  // el cuchillo: en la mano, saca crema y baja hacia la arepa; en «no» se queda quieto
  const saca = su(tr(t, Tcuchillo - 0.2, Tcuchillo + 0.3)), baja = su(tr(t, Tarepa - 0.1, T3 + 0.2)), para = su(tr(t, Tno - 0.05, Tno + 0.1));
  const cxk = mez(mez(720, 620, saca), 360, baja * (1 - para * 0.4)), cyk = mez(mez(1200, 1290, saca), 1290, baja);
  cuchillo(g, cxk + 6 * para * Math.sin(t * 50) * (1 - su(tr(t, Tno + 0.1, Tno + 0.5))), cyk, 0.8, mez(-0.3, -1.2, baja), saca);
  sinVista(g);
  if (zoom > 0.01) {
    g.save(); g.globalCompositeOperation = "lighter";
    const rg = g.createRadialGradient(540, 960, 20, 540, 960, 600); rg.addColorStop(0, `rgba(255,214,150,${0.45 * zoom})`); rg.addColorStop(1, "rgba(255,190,120,0)");
    g.fillStyle = rg; g.fillRect(0, 0, 1080, 1920); g.restore();
  }
  destello(g, 540, 900, pulso(t, Tbrilla + 0.1, 0.35), 380);
  const p = (txt, a0, a1, c = "255,214,240", tam = 62) => { const a = su(tr(t, a0, a0 + 0.2)) * (1 - su(tr(t, a1 - 0.2, a1))); if (a > 0.01) k.pastilla(g, 540, 1700, txt, "", c, a, tam); };
  p("¿mantequilla?", Tmant, f2.inicio, "255,226,180", 64);
  p("¡NO!", Tno, T4, "255,214,240", 110);
  p("¿por qué brilla?", Tbrilla, Tfin + 0.1, "255,226,180", 62);
  velo(g, 0.45);
  marca(g);
}
