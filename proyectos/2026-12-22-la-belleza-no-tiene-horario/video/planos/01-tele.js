// «Ya, se acabó la novela. Todo el mundo a dormir». · Y mi mamá apagó la tele.
// La sala de noche, con la luz azulada de la tele (a la izquierda). Fotograma 0: la mamá en el sofá, de cerca, con el
// control en la mano y cara de satisfecha. La cámara se aleja hasta ver la tele y la sala:
// - «novela»: en la tele, «FIN»; «dormir»: levanta el control, «¡a dormir!».
// - «apagó»: clic; la tele se apaga y la sala queda totalmente a oscuras.
import * as k from "#kit";
import { v } from "#voz";
import { vista, sinVista } from "#piezas/estudio.js";
import { velo, marca, sala, mama, tele, luzTele, control, oscuro } from "../mundo.js";

const { suave: su, tramo: tr, mez, entra } = k;
const f1 = v.frase(1), f2 = v.frase(2);
const Tnovela = f1.t("novela"), Tdormir = f1.t("dormir"), Tapaga = f2.t("apagó");
export const desde = 0;
export const momentos = { novela: Tnovela, dormir: Tdormir, apaga: Tapaga };

export function dibuja(g, t) {
  const a = su(tr(t, 0.1, Tapaga - 0.1));
  vista(g, mez(1.45, 1.0, a), mez(560, 520, a), mez(980, 1000, a));
  const on = 1 - su(tr(t, Tapaga, Tapaga + 0.12));
  sala(g, t, { luz: 0.35 });
  tele(g, t, -60, 1020, on);
  if (on > 0.01 && t > Tnovela) {
    const fa = su(tr(t, Tnovela, Tnovela + 0.3)) * on;
    g.save(); g.globalAlpha = fa; g.fillStyle = "rgba(0,0,0,0.55)"; g.fillRect(-60, 1020, 420, 260);
    g.fillStyle = "#f6efe2"; g.font = "700 92px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("FIN", 150, 1150); g.restore();
  }
  // la mamá, satisfecha (los ojos entrecerrados de gusto)
  mama(g, 660, 880, 0.62, { t, risa: 0.35, pelo: 0.3, luz: "150,180,255", luzAl: 0.5 * on });
  // el control: lo levanta en «dormir» y aprieta en «apagó»
  const sube = entra(tr(t, Tdormir - 0.25, Tdormir + 0.2)), clic = su(tr(t, Tapaga - 0.08, Tapaga)) * (1 - su(tr(t, Tapaga + 0.15, Tapaga + 0.35)));
  control(g, mez(470, 430, sube), mez(1250, 1170, sube), 0.75, mez(0.25, -0.15, sube) + 0.05 * clic, clic);
  luzTele(g, t, 150, 1150, on);
  sinVista(g);
  const p = (txt, a0, a1, c = "255,214,240", tam = 62, y = 1700) => { const al = su(tr(t, a0, a0 + 0.2)) * (1 - su(tr(t, a1 - 0.2, a1))); if (al > 0.01) k.pastilla(g, 540, y, txt, "", c, al, tam); };
  p("se acabó la novela", Tnovela, Tdormir, "200,215,255");
  p("¡a dormir!", Tdormir, Tapaga);
  // a oscuras
  oscuro(g, su(tr(t, Tapaga + 0.02, Tapaga + 0.22)) * 0.985);
  const cl = su(tr(t, Tapaga, Tapaga + 0.1)) * (1 - su(tr(t, Tapaga + 0.6, Tapaga + 0.9)));
  if (cl > 0.01) k.pastilla(g, 540, 1180, "clic", "", "255,255,255", cl * 0.8, 52);
  velo(g, 0.45 * (1 - su(tr(t, Tapaga, Tapaga + 0.3))));
  marca(g, 0.32 * (1 - su(tr(t, Tapaga, Tapaga + 0.3))));
}
