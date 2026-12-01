// Frases 4-5. Corte en «¿Por»: una calle de negocios de noche. En la vitrina de la óptica, su video: «¿Por qué se
// empañan las gafas?»; en «empañan», el vaho sube por los cristales; «óptica»: se enciende su letrero. La cámara
// viaja por la calle hasta el consultorio: «duele», un rayo rojo en la muela; «frío», la escarcha; «consultorio», su
// letrero. Frase 5: la cámara entra en la vitrina hasta que su video llena la pantalla; «final»: llega el cierre del
// video (el logo del consultorio y su botón); «negocio»: el logo se enciende.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { golpeLuz } from "#piezas/estudio.js";
import { portada, PW, PH, muela, velo, texto, textoCabe } from "../mundo.js";

const { suave, tramo, mez, entra, sale } = k;
const f4 = v.frase(4), f5 = v.frase(5);
const T = {
  ini: f4.inicio, empanan: f4.t("empanan"), optica: f4.t("optica"), por2: f4.t("por", 2), duele: f4.t("duele"), frio: f4.t("frio"),
  consultorio: f4.t("consultorio"), f5: f5.inicio, final: f5.t("final"), respuesta: f5.t("respuesta"), negocio: f5.t("negocio"), fin: v.frase(6).inicio,
};
export const desde = (vv) => vv.frase(4).inicio - 0.04;
export const momentos = { empana: T.empanan, letrero1: T.optica, viaja: T.por2 - 0.45, dolor: T.duele, frio: T.frio, letrero2: T.consultorio, entra: T.f5, cierre: T.final + 0.1, logo: T.negocio };

const ESC = 0.8, VW = PW * ESC, VH = PH * ESC; // el video en la vitrina
const TIENDAS = [
  { c: 540, nombre: "ÓPTICA VISIÓN", muro: ["#2c5d86", "#163452"], toldo: ["#e94f6a", "#f4f1ea"], neon: "255,120,170", tipo: "optica", enc: () => T.optica },
  { c: 1700, nombre: "CONSULTORIO DENTAL", muro: ["#2f8a7a", "#16483f"], toldo: ["#2fb5e8", "#f4f1ea"], neon: "120,230,255", tipo: "muela", enc: () => T.consultorio },
];
const ventana = (s) => ({ x: s.c - 170, y: 1120 }); // centro del video en la vitrina

const ESTRELLAS = (() => { const a = k.azar(9), l = []; for (let i = 0; i < 160; i++) l.push([a() * 2600 - 300, a() * 560, 1 + a() * 2.2, a()]); return l; })();

function calle(g, t) {
  // el cielo y las estrellas
  const cg = g.createLinearGradient(0, -400, 0, 600); cg.addColorStop(0, "#090a24"); cg.addColorStop(1, "#2a1846");
  g.fillStyle = cg; g.fillRect(-600, -1200, 3600, 1800);
  for (const [x, y, r, f] of ESTRELLAS) { g.fillStyle = `rgba(255,255,255,${0.4 + 0.4 * f})`; g.beginPath(); g.arc(x, y - 200, r, 0, Math.PI * 2); g.fill(); }
  // la acera y la calle
  const ac = g.createLinearGradient(0, 1480, 0, 1640); ac.addColorStop(0, "#5a5566"); ac.addColorStop(1, "#3a3644");
  g.fillStyle = ac; g.fillRect(-600, 1480, 3600, 160);
  g.fillStyle = "#1a1822"; g.fillRect(-600, 1640, 3600, 1200);
  g.fillStyle = "rgba(255,210,120,0.5)"; for (let x = -500; x < 3000; x += 260) g.fillRect(x, 1760, 130, 16);
  // las farolas entre las tiendas
  for (const x of [-60, 1120, 2280]) {
    g.fillStyle = "#2b2a33"; g.fillRect(x - 10, 560, 20, 940);
    g.fillStyle = "#ffe7a8"; g.beginPath(); g.arc(x, 560, 26, 0, Math.PI * 2); g.fill();
    g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, x, 560, 700, "255,200,120", 0.5); g.restore();
  }
  for (const s of TIENDAS) tienda(g, t, s);
}

function tienda(g, t, s) {
  const c = s.c;
  // el edificio
  const mg = g.createLinearGradient(c - 500, 0, c + 500, 0); mg.addColorStop(0, s.muro[1]); mg.addColorStop(0.5, s.muro[0]); mg.addColorStop(1, s.muro[1]);
  g.fillStyle = mg; g.fillRect(c - 480, 300, 960, 1180);
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.3; g.drawImage(k.manchas, c - 480, 300, 960, 1180); g.restore();
  g.fillStyle = "rgba(0,0,0,0.3)"; g.fillRect(c - 500, 280, 1000, 30);
  // las ventanas de arriba, con luz cálida
  for (const dx of [-300, 0, 300]) { g.fillStyle = "#ffcf7a"; k.redondo(g, c + dx - 70, 360, 140, 150, 10); g.fill(); g.fillStyle = "rgba(80,40,20,0.35)"; g.fillRect(c + dx - 3, 360, 6, 150); }
  // el letrero, que se enciende en su palabra
  const enc = 0.35 + 0.65 * suave(tramo(t, s.enc() - 0.05, s.enc() + 0.3));
  g.fillStyle = "#15131c"; k.redondo(g, c - 400, 590, 800, 130, 22); g.fill();
  if (enc > 0.4) { g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, c, 655, 900, s.neon, 0.45 * (enc - 0.35)); g.restore(); }
  g.save(); g.shadowColor = `rgba(${s.neon},${enc})`; g.shadowBlur = 40 * enc;
  textoCabe(g, s.nombre, c, 657, 78, 740, k.mezColor("#555060", "#ffffff", enc), 900); g.restore();
  // el toldo a rayas
  for (let i = 0; i < 12; i++) {
    g.fillStyle = s.toldo[i % 2]; g.beginPath(); const x0 = c - 460 + i * 76.6;
    g.moveTo(x0, 730); g.lineTo(x0 + 76.6, 730); g.lineTo(x0 + 76.6, 800); g.quadraticCurveTo(x0 + 38, 830, x0, 800); g.fill();
  }
  g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(c - 460, 800, 920, 14);
  // la vitrina con el video
  const w = ventana(s);
  g.fillStyle = "#0b0a10"; k.redondo(g, w.x - VW / 2 - 26, w.y - VH / 2 - 26, VW + 52, VH + 52, 14); g.fill();
  g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, w.x, w.y, 700, s.neon, 0.25); g.restore();
  // la puerta
  g.fillStyle = "#1a1620"; g.fillRect(c + 110, 880, 280, 600);
  const pg = g.createLinearGradient(c + 130, 900, c + 370, 1460); pg.addColorStop(0, "rgba(255,220,160,0.55)"); pg.addColorStop(1, "rgba(255,170,90,0.2)");
  g.fillStyle = pg; g.fillRect(c + 130, 900, 240, 560);
  g.fillStyle = "#d8b25a"; g.fillRect(c + 140, 1170, 14, 70);
}

// El video de cada vitrina, en sus coordenadas (0..PW, 0..PH), con lo que pasa en su momento.
function video(g, t, s) {
  const w = ventana(s);
  g.save(); g.translate(w.x - VW / 2, w.y - VH / 2); g.scale(ESC, ESC);
  if (s.tipo === "optica") portada(g, 0, 0, "optica", t, { empana: 0.05 + 0.95 * suave(tramo(t, T.empanan - 0.1, T.empanan + 0.9)) });
  else {
    const dolor = Math.max(0, suave(tramo(t, T.duele - 0.05, T.duele + 0.25)) * (0.7 + 0.3 * Math.sin(t * 14)));
    portada(g, 0, 0, "muela", t, { dolor, frio: 0.1 + 0.9 * suave(tramo(t, T.frio - 0.1, T.frio + 0.6)) });
    cierre(g, t);
  }
  g.restore();
}

// El cierre del video del consultorio: sube desde abajo y tapa la portada.
function cierre(g, t) {
  const u = entra(tramo(t, T.final, T.final + 0.6));
  if (u <= 0) return;
  g.save(); k.redondo(g, 0, 0, PW, PH, 28); g.clip();
  g.translate(0, PH * (1 - u));
  const cg = g.createLinearGradient(0, 0, 0, PH); cg.addColorStop(0, "#0e3b45"); cg.addColorStop(1, "#06171c");
  g.fillStyle = cg; g.fillRect(0, 0, PW, PH);
  const logo = entra(tramo(t, T.final + 0.45, T.final + 0.85)), nombre = entra(tramo(t, T.respuesta - 0.1, T.respuesta + 0.3)), luz = k.pulso(t, T.negocio + 0.12, 0.3);
  if (logo > 0) {
    g.save(); g.translate(PW / 2, 300); g.scale(logo, logo);
    k.brillo(g, 0, 0, 520, "120,230,255", 0.35 + 0.6 * luz);
    g.beginPath(); g.arc(0, 0, 112, 0, Math.PI * 2); const lg = g.createLinearGradient(0, -112, 0, 112); lg.addColorStop(0, "#5fe0ff"); lg.addColorStop(1, "#1a8fb5"); g.fillStyle = lg; g.fill();
    g.strokeStyle = "#fff"; g.lineWidth = 8; g.stroke();
    muela(g, 0, 8, 0.36, 0, 0);
    g.restore();
    g.save(); g.globalAlpha *= nombre; textoCabe(g, "Consultorio Sonrisa", PW / 2, 470, 44, PW - 50, "#fff", 900); g.restore();
  }
  const bt = entra(tramo(t, T.negocio - 0.1, T.negocio + 0.3));
  if (bt > 0) {
    g.save(); g.translate(PW / 2, 565); g.scale(bt * (1 + 0.06 * luz), bt * (1 + 0.06 * luz));
    k.redondo(g, -150, -40, 300, 80, 40); g.fillStyle = "#2fd27a"; g.fill();
    texto(g, "Agenda tu cita", 0, 2, 34, "#fff", 900, 0.3); g.restore();
  }
  g.restore();
}

function camara(t) {
  const a = ventana(TIENDAS[0]), b = ventana(TIENDAS[1]);
  const viaja = suave(tramo(t, T.por2 - 0.45, T.por2 + 0.1));
  let x = mez(a.x + 90, b.x + 90, viaja), y = 975;
  let Z = 1.2 + 0.05 * tramo(t, T.ini, T.por2 - 0.45) * (1 - viaja) + 0.05 * tramo(t, T.por2 + 0.1, T.f5) * viaja;
  const entraU = suave(tramo(t, T.f5, T.f5 + 0.85));
  x = mez(x, b.x, entraU); y = mez(y, b.y, entraU);
  Z = mez(Z, 1080 / VW, entraU);
  return { x, y, Z };
}

export function dibuja(g, t) {
  const c = camara(t);
  g.save(); g.translate(540, 960); g.scale(c.Z, c.Z); g.translate(-c.x, -c.y);
  calle(g, t);
  for (const s of TIENDAS) video(g, t, s);
  // el reflejo del cristal de la vitrina (se va al entrar)
  g.restore();
  golpeLuz(g, t, T.ini, "120,160,255", 0.2);
  velo(g, 0.45);
  sombraSubtitulos(g, t);
}
