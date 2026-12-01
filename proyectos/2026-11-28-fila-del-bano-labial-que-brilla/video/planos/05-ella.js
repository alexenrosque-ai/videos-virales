// «Pero ella no hace fila. Se ríe, abre su bolso y saca su lip gloss con brillo. Y en plena oscuridad... alumbra.
//  Se lo pone ahí mismo, en plena pista, y todos lo notan. Mientras la fila sigue esperando, ella ya está bailando.»
// La pista, con una sola cámara:
// - «ella»: ella de perfil, grande, mirando a la fila, que está al fondo, a oscuras.
// - «ríe»: echa la cabeza atrás riéndose (cierra el ojo, abre la boca); «abre su bolso»: su bolso crema se abre;
//   «saca»: sale el gloss de Innata (tubo transparente, tapa plateada) y sube delante de ella; «brillo»: un destello.
// - «oscuridad»: la pista se apaga; «alumbra»: la tapa se abre y su LED se enciende: la luz rosa la baña.
// - «pone»: la tapa con la varita encendida le pasa por los labios, que quedan rosas y brillando; «notan»: las de
//   alrededor se encienden de rosa por el lado que la mira.
// - «Mientras»: la cámara se aleja; la fila quieta al fondo; ella baila con los labios brillando.
import * as k from "#kit";
import { v } from "#voz";
import { silueta, haces, velo, f, NEON, ORO, FILA , marca } from "../mundo.js";
import { gloss, tapa, destello } from "../mundo-gloss.js";
import { chica, BOCA_CHICA } from "../mundo-chica.js";
import { golpeLuz } from "#piezas/estudio.js";

export const desde = (vv) => vv.frase(7).inicio;

const { suave: su, tramo: tr, mez, pulso } = k;
const f7 = f(7), f8 = f(8), f9 = f(9), f10 = f(10), f11 = f(11);
const T0 = f7.inicio, Trie = f8.t("rie"), Tabre = f8.t("abre"), Tsaca = f8.t("saca"), Tbrillo = f8.t("brillo");
const Tosc = f9.t("oscuridad"), Talumbra = f9.t("alumbra");
const Tpone = f10.t("pone"), Tpista = f10.t("pista"), Tnotan = f10.t("notan");
const Tmientras = f11.t("mientras"), Tbaila = f11.t("bailando"), Tfin = v.frase(12).inicio;
export const momentos = { rie: Trie, abre: Tabre, saca: Tsaca, brillo: Tbrillo + 0.1, alumbra: Talumbra, pone: Tpone, notan: Tnotan, baila: Tbaila };

// Ella: la cabeza (620 px) mirando a la izquierda; sus labios y su cuello, en pantalla.
const ELLA = { x: 650, y: 890, esc: 1 };
const BOCA = { x: ELLA.x + BOCA_CHICA[0] * 620, y: ELLA.y + BOCA_CHICA[1] * 620 };
const CUELLO = { x: ELLA.x + 0.05 * 620, y: ELLA.y + 0.62 * 620 };
const GIRO = { x: ELLA.x + 0.05 * 620, y: ELLA.y + 0.75 * 620 }; // alrededor de dónde gira la cabeza
// El gloss en su mano, delante de ella; y dónde se deja el tubo mientras se lo pone.
const MANO = { x: 300, y: 980, esc: 0.55, ang: -0.12 }, PARKING = { x: 250, y: 1230, ang: -0.3 };
const PISTA = [
  { x: 1010, y: 1580, h: 760, pelo: 3, vestido: "200,60,60", borde: NEON[0], bolso: 1, fase: 3 },
  { x: 890, y: 1450, h: 560, pelo: 2, vestido: "120,40,200", borde: NEON[2], bolso: -1, fase: 1 },
];

function fondo(g, t, luz) {
  g.fillStyle = "#07030d"; g.fillRect(0, 0, 1080, 1920);
  const gr = g.createRadialGradient(540, 900, 0, 540, 900, 1100);
  gr.addColorStop(0, `rgba(90,30,120,${0.6 * luz})`); gr.addColorStop(1, "rgba(10,4,20,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 1080, 1920);
  // la fila, al fondo a la izquierda: pequeñas, a contraluz, que se pierden hacia la puerta (que brilla)
  k.brillo(g, -60, 1100, 380, "blanca", 0.35 * luz + 0.1);
  for (let i = 18; i >= 0; i--) {
    const m = FILA[i], s = 1 / (1 + i * 0.22);
    silueta(g, 400 - 440 * (1 - s), 1200 + 170 * s, 430 * s, { ...m, luz: 0, cadera: Math.sin(t + m.fase) * 0.01 });
  }
  haces(g, t, 0.6 * luz);
}

export function dibuja(g, t) {
  // la luz de la fiesta: se apaga en «oscuridad» y vuelve suave cuando ella ya baila
  const apaga = su(tr(t, Tosc - 0.2, Tosc + 0.5));
  const luz = mez(1, 0.12, apaga) + 0.35 * su(tr(t, Tmientras - 0.2, Tbaila));
  const abreG = su(tr(t, Talumbra - 0.3, Talumbra + 0.02));
  const brilla = su(tr(t, Talumbra - 0.08, Talumbra + 0.25));
  const pone = su(tr(t, Tpone - 0.35, Tpone + 0.15)) * (1 - su(tr(t, Tpista - 0.1, Tpista + 0.45)));
  const pasa = tr(t, Tpone + 0.15, Tpista - 0.1);
  const labiosBrillan = su(tr(t, Tpone + 0.2, Tpista - 0.2));
  const notan = su(tr(t, Tnotan - 0.2, Tnotan + 0.4));
  const aleja = su(tr(t, Tmientras - 0.1, Tbaila + 0.2));
  const baila = su(tr(t, Tmientras + 0.3, Tbaila));

  // la cámara: se aleja al final, alrededor de ella
  const Z = mez(1, 0.62, aleja);
  g.save(); g.translate(540, 1150); g.scale(Z, Z); g.translate(-540, -1150);
  g.save(); g.translate(540, 1150); g.scale(1 / Z, 1 / Z); g.translate(-540, -1150);
  fondo(g, t, luz);
  g.restore();

  // las de la pista, detrás de ella; en «notan» se encienden de rosa
  for (const p of PISTA) silueta(g, p.x, p.y, p.h, { ...p, borde: notan > 0.5 ? "255,120,190" : p.borde, luz: 0.2 + 0.8 * notan, cadera: Math.sin(t * 2 + p.fase) * 0.02 });

  // ella: se ríe (la cabeza atrás, dos veces) y luego baila (se mece al ritmo)
  const risa = pulso(t, Trie + 0.2, 0.25) + 0.7 * pulso(t, Trie + 0.55, 0.18);
  const meneo = baila * (Math.sin(t * 7.5) * 0.05), salto = baila * Math.abs(Math.sin(t * 7.5)) * -18;
  g.save(); g.translate(0, salto);
  g.save(); g.translate(GIRO.x, GIRO.y); g.rotate(meneo); g.translate(-GIRO.x, -GIRO.y);
  const cabeza = (capa) => { g.save(); g.translate(GIRO.x, GIRO.y); g.rotate(0.1 * risa); g.translate(-GIRO.x, -GIRO.y); chica(g, ELLA.x, ELLA.y, ELLA.esc, { risa: Math.min(1, risa), gloss: labiosBrillan + 0.15 * baila, luzAl: 0.6 * brilla, t, pelo: 0.4 + 0.6 * baila, capa }); g.restore(); };
  cabeza("cara");
  torso(g, t);
  cabeza("pelo");
  g.restore();
  // la oscuridad sobre ella (salvo lo que alumbra el gloss)
  if (apaga > 0) { g.fillStyle = `rgba(6,3,12,${0.72 * apaga * (1 - 0.6 * brilla)})`; g.fillRect(-400, 0, 1900, 2400); }
  g.restore();

  // su bolso crema, abajo a la derecha: se abre en «abre»
  const abre = su(tr(t, Tabre - 0.1, Tabre + 0.3));
  const bx = 830, by = 1800;
  g.save(); g.translate(bx, by);
  const bg = g.createLinearGradient(-170, -120, 170, 120); bg.addColorStop(0, "#f6e4cc"); bg.addColorStop(1, "#b9997a");
  g.fillStyle = "#1a0d10"; g.beginPath(); g.ellipse(0, -120, 150, 30 * abre + 3, 0, 0, Math.PI * 1.98); g.fill();
  g.fillStyle = bg; k.redondo(g, -170, -120, 340, 260, 40); g.fill();
  g.save(); g.scale(1, mez(1, -0.5, abre)); g.fillStyle = abre > 0.5 ? "#3a2426" : "#ead2b4"; g.beginPath(); g.moveTo(-175, -120); g.lineTo(175, -120); g.lineTo(175, -40); g.quadraticCurveTo(0, 40, -175, -40); g.closePath(); g.fill(); g.restore();
  if (abre < 0.5) { g.fillStyle = `rgb(${ORO})`; k.redondo(g, -24, -52, 48, 26, 6); g.fill(); }
  g.restore();

  // el gloss: sale del bolso y sube a su mano; brilla; se abre con la luz encendida; la tapa va a los labios y vuelve
  const sale = k.entra(tr(t, Tsaca - 0.1, Tsaca + 0.7));
  if (sale > 0) {
    const G = {
      x: mez(mez(bx, MANO.x, sale), PARKING.x, pone), y: mez(mez(by - 80, MANO.y, sale), PARKING.y, pone),
      esc: mez(0.4, MANO.esc, sale), ang: mez(mez(0.3, MANO.ang, sale), PARKING.ang, pone),
    };
    const abierto = 0.55 * abreG;
    if (pone < 0.001) {
      gloss(g, G.x, G.y, G.esc, { ang: G.ang, abierto, luz: brilla, t });
    } else {
      // el tubo, sin tapa, y la tapa con la varita encendida, que va de la mano a los labios
      gloss(g, G.x, G.y, G.esc, { ang: G.ang, t, conTapa: false });
      const d = (122 - 330 * abierto) * G.esc;
      const desde0 = { x: G.x - Math.sin(G.ang) * d, y: G.y + Math.cos(G.ang) * d };
      const recorre = Math.sin(pasa * Math.PI * 4) * 14;
      const px = mez(desde0.x, BOCA.x - 8 + recorre, pone), py = mez(desde0.y, BOCA.y + 4 + recorre * 0.3, pone);
      tapa(g, px, py, G.esc, mez(G.ang, -0.95, pone), brilla, t);
    }
    destello(g, G.x + 10, G.y - 60 * G.esc, pulso(t, Tbrillo + 0.12, 0.12), 230);
  }
  g.restore();

  // el golpe de luz rosa en «alumbra»
  const golpe = pulso(t, Talumbra + 0.08, 0.14);
  if (golpe > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,150,200,${0.5 * golpe})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  velo(g, 0.45);
  golpeLuz(g, t, T0, "255,120,190", 0.25);
  marca(g);
}

// Su cuerpo, de perfil: los hombros y un top de lentejuelas doradas, con la correa del bolso.
function torso(g, t) {
  const { x, y } = CUELLO, e = 0.9;
  g.save(); g.translate(x, y); g.scale(e, e);
  // los hombros y el pecho (piel)
  const pg = g.createLinearGradient(0, -60, 0, 300); pg.addColorStop(0, "#b9775a"); pg.addColorStop(0.35, "#c98a6b"); pg.addColorStop(1, "#e7b293");
  g.fillStyle = pg; g.beginPath();
  g.moveTo(-80, -60); g.quadraticCurveTo(-90, 80, -190, 170); g.quadraticCurveTo(-290, 260, -280, 1500); g.lineTo(330, 1500);
  g.quadraticCurveTo(320, 180, 230, 120); g.quadraticCurveTo(110, 70, 80, -60); g.closePath(); g.fill();
  // la clavícula
  g.strokeStyle = "rgba(150,80,60,0.35)"; g.lineWidth = 6; g.beginPath(); g.moveTo(-150, 190); g.quadraticCurveTo(-60, 160, 20, 200); g.stroke();
  // el top: dorado con lentejuelas que brillan
  const tg = g.createLinearGradient(-300, 200, 330, 600); tg.addColorStop(0, "#f6dc93"); tg.addColorStop(0.5, "#c99a45"); tg.addColorStop(1, "#6a4a1a");
  g.fillStyle = tg; g.beginPath(); g.moveTo(-290, 300); g.quadraticCurveTo(0, 250, 320, 290); g.lineTo(330, 1500); g.lineTo(-300, 1500); g.closePath(); g.fill();
  g.save(); g.clip(); g.globalCompositeOperation = "lighter";
  for (let i = 0; i < 90; i++) { const px = -290 + ((i * 71) % 610), py = 290 + ((i * 43) % 600), tw = Math.max(0, Math.sin(t * 4 + i * 2.1)); g.fillStyle = `rgba(255,240,200,${0.35 * tw})`; g.beginPath(); g.arc(px, py, 7, 0, Math.PI * 1.98); g.fill(); }
  g.restore();
  // la correa del bolso, por el hombro de atrás
  g.strokeStyle = "#3a2426"; g.lineWidth = 16; g.beginPath(); g.moveTo(150, 100); g.lineTo(240, 800); g.stroke();
  g.restore();
}
