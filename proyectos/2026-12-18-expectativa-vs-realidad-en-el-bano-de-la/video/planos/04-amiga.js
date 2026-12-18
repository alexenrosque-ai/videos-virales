// «Y tu amiga: «¿y eso qué es?». «Mi gloss trae luz, amiga».»
// Las dos en el baño, alumbradas de rosa: ella de frente a la izquierda, con el gloss encendido; la amiga de perfil a la
// derecha, mirándola con la boca abierta. Sus globos de texto, cada uno en su frase.
import * as k from "#kit";
import { v } from "#voz";
import { gloss } from "#piezas/gloss-luz.js";
import { chicaFrente } from "#piezas/chica-frente.js";
import { chica } from "#piezas/chica-perfil.js";
import { velo, marca, banoReal, luzRosa, torsoAmiga } from "../mundo.js";

const { suave: su, tramo: tr, mez, pulso, entra } = k;
const f = v.frase(8);
const T0 = f.inicio, Tamiga = f.t("amiga"), Tpregunta = f.t("eso"), Tmi = f.t("mi"), Tluz = f.t("luz"), Tfin = v.frase(9).inicio;
export const desde = (vv) => vv.frase(8).inicio;
export const momentos = { amiga: Tamiga, pregunta: Tpregunta - 0.1, responde: Tmi };

function globo(g, x, y, txt, al, cola = 1) {
  if (al <= 0.01) return;
  g.save(); g.globalAlpha = al; g.translate(x, y); g.scale(mez(0.6, 1, al), mez(0.6, 1, al));
  g.font = "800 46px Figtree"; const w = g.measureText(txt).width + 70;
  g.fillStyle = "#ffffff"; g.shadowColor = "rgba(0,0,0,0.4)"; g.shadowBlur = 20; k.redondo(g, -w / 2, -50, w, 100, 50); g.fill();
  g.beginPath(); g.moveTo(cola * 40, 40); g.lineTo(cola * 90, 100); g.lineTo(cola * 90 - cola * 10, 40); g.fill(); g.shadowBlur = 0;
  g.fillStyle = "#2a1630"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 0, 2);
  g.restore();
}

export function dibuja(g, t) {
  const z = mez(1.0, 1.05, su(tr(t, T0, Tfin)));
  g.save(); g.translate(540, 1100); g.scale(z, z); g.translate(-540, -1100);
  banoReal(g, t, 1);
  g.save(); g.translate(330, 1130); g.scale(0.62, 0.62); g.translate(-540, -1060);
  chicaFrente(g, t, { cierra: pulso(t, Tmi - 0.2, 0.06), gloss: 1 });
  g.restore();
  const entraA = entra(tr(t, T0 - 0.1, Tamiga + 0.2));
  const ax = mez(1400, 790, entraA);
  torsoAmiga(g, ax + 20, 1000, 0.75);
  chica(g, ax, 1000, 0.75, { risa: 0.35 * su(tr(t, Tpregunta - 0.3, Tpregunta)), t, luz: "255,150,200", luzAl: 0.35, pelo: 0.2 });
  g.fillStyle = "rgba(5,3,10,0.35)"; g.fillRect(-600, -600, 2280, 3120);
  luzRosa(g, 400, 1350, 1, 800);
  g.save(); g.translate(470, 1520); g.rotate(-0.5);
  gloss(g, 0, 0, 0.5, { nombre: "innata", cara: "marca", abierto: 0.5, luz: 0.9, t, colorTapa: "cromo" });
  g.restore();
  g.restore();
  const a1 = su(tr(t, Tpregunta - 0.3, Tpregunta - 0.1)) * (1 - su(tr(t, Tfin - 0.2, Tfin)));
  globo(g, 760, 700, "¿y eso qué es?", a1, -1);
  const a2 = su(tr(t, Tmi - 0.1, Tmi + 0.1)) * (1 - su(tr(t, Tfin - 0.2, Tfin)));
  globo(g, 400, 860, "Mi gloss trae luz, amiga", a2, 1);
  velo(g, 0.45);
  marca(g);
}
