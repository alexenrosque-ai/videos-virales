// Instagram dibujado (pieza compartida; para enseñar el resultado o la cuenta dentro de un celular): un post del feed
// con su video, sus me gusta y sus comentarios, y un perfil como uno de verdad (foto, nombre, cifras, bio, Seguir y
// Mensaje, pestañas, la grilla que se llena y la cabecera fija al subir). Todo en coordenadas de la pantalla del
// celular (SW × SH): se dibuja dentro de `telefono` de `#piezas/celular.js`.
//   import { postInstagram, perfilInstagram, avatarDeImagen } from "#piezas/instagram.js";
//   const AV = avatarDeImagen(await loadImage(readFileSync(new URL("../datos/avatar.png", import.meta.url))));
//   telefono(g, 540, 1050, 0.86, 0, (gs) => postInstagram(gs, { usuario: "tu.cuenta", avatar: AV, megusta: 6045,
//     comentarios: 312, descripcion: ["Comenta GUIA y te la mando", "por privado."], lista: [["ana.mkt", "GUIA"]] },
//     (gm, x, y, w, h) => { /* el video del post */ }));
//   telefono(g, 540, 1010, 0.93, 0, (gs) => perfilInstagram(gs, t, { usuario: "tu.cuenta", nombre: "Tu marca", avatar: AV,
//     cifras: ["148", "12,4 mil", "52"], bio: ["Línea 1", "Línea 2"], n: 15, tile: (gt, i, x, y, w, h) => { … },
//     aparece: (i) => k.tramo(t, t0 + i * 0.16, t0 + 0.2 + i * 0.16), sube: 540 * k.suave(k.tramo(t, t1, t2)) }));
// Las cifras de una cuenta real son las suyas: si el creador pide otras, que sea él quien las decida.
import * as k from "#kit";
import { SW, SH } from "#piezas/celular.js";

// Una foto de perfil a partir de una imagen ya cargada (loadImage): dibuja el círculo de radio r en (x, y) con el
// borde gris de Instagram.
export function avatarDeImagen(img) {
  return (g, x, y, r) => {
    g.save(); g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.clip(); g.drawImage(img, x - r, y - r, r * 2, r * 2); g.restore();
    g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.lineWidth = Math.max(1.5, r * 0.04); g.strokeStyle = "#3a3b40"; g.stroke();
  };
}
// Sin imagen: un círculo de color con la inicial.
export function avatarInicial(letra, color = "#ffd500") {
  return (g, x, y, r) => {
    g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fillStyle = color; g.fill();
    g.fillStyle = "#14130c"; g.font = `900 ${Math.round(r * 0.95)}px Figtree`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(letra, x, y + r * 0.04); g.textAlign = "left";
  };
}
const formatoMiles = (n) => (typeof n === "number" ? Math.round(n).toLocaleString("es-AR") : n);

// La barra de estado (la hora y la batería).
function barraEstado(g, hora = "12:31") {
  g.fillStyle = "#fff"; g.font = "700 26px Figtree"; g.textBaseline = "middle"; g.textAlign = "left"; g.fillText(hora, 46, 40);
  g.fillRect(SW - 92, 32, 40, 18); g.fillRect(SW - 50, 37, 4, 8);
}

// ---------------------------------------------------------------- el post
// o: { usuario, avatar (avatarDeImagen o avatarInicial), megusta, comentarios (números o texto), descripcion: [l1, l2],
// lista: [[usuario, texto]], corazon (0 a 1: el corazón lleno y rojo) }. media(g, x, y, w, h): el video del post (4:5).
export function postInstagram(g, o, media) {
  g.fillStyle = "#000"; g.fillRect(0, 0, SW, SH);
  barraEstado(g, o.hora);
  const yc = 104;
  (o.avatar ?? avatarInicial((o.usuario || "?")[0].toUpperCase()))(g, 52, yc, 30);
  g.fillStyle = "#f4f4f0"; g.font = "700 28px Figtree"; g.textBaseline = "middle"; g.fillText(o.usuario, 98, yc);
  for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(SW - 70 + i * 14, yc, 3.5, 0, Math.PI * 2); g.fill(); }
  const my = 150, mh = SW * 1.25;
  g.save(); g.beginPath(); g.rect(0, my, SW, mh); g.clip(); media(g, 0, my, SW, mh); g.restore();
  const yi = my + mh + 46;
  iconoCorazon(g, 46, yi, 30, o.corazon ?? 0);
  iconoComentario(g, 112, yi, 28); iconoEnviar(g, 176, yi, 28); iconoGuardar(g, SW - 48, yi, 28);
  g.fillStyle = "#f4f4f0"; g.textBaseline = "alphabetic";
  g.font = "800 28px Figtree"; g.fillText(`${formatoMiles(o.megusta)} Me gusta`, 28, yi + 70);
  g.font = "800 27px Figtree"; const wu = g.measureText(o.usuario).width;
  g.fillText(o.usuario, 28, yi + 112);
  const d = o.descripcion || [];
  g.font = "500 27px Figtree"; if (d[0]) g.fillText(d[0], 38 + wu, yi + 112); if (d[1]) g.fillText(d[1], 28, yi + 146);
  g.fillStyle = "#9aa0a8"; g.font = "500 26px Figtree"; g.fillText(`Ver los ${formatoMiles(o.comentarios)} comentarios`, 28, yi + 186);
  (o.lista || []).forEach(([u, txt], i) => {
    g.fillStyle = "#f4f4f0"; g.font = "800 26px Figtree"; g.fillText(u, 28, yi + 224 + i * 36);
    const w = g.measureText(u).width; g.font = "500 26px Figtree"; g.fillText(txt, 38 + w, yi + 224 + i * 36);
  });
}
// Los íconos del post (centrados en x, y; r: su tamaño). El corazón se llena de rojo con lleno (0 a 1).
export function iconoCorazon(g, x, y, r, lleno = 0) {
  g.save(); g.translate(x, y); g.scale(r / 30, r / 30);
  g.beginPath(); g.moveTo(0, 22); g.bezierCurveTo(-34, 0, -30, -30, 0, -14); g.bezierCurveTo(30, -30, 34, 0, 0, 22); g.closePath();
  if (lleno > 0) { g.fillStyle = `rgba(255,48,64,${lleno})`; g.fill(); }
  g.lineWidth = 4.5; g.strokeStyle = lleno > 0.5 ? "#ff3040" : "#f4f4f0"; g.stroke(); g.restore();
}
function iconoComentario(g, x, y, r) {
  g.save(); g.translate(x, y); g.lineWidth = 4.5; g.strokeStyle = "#f4f4f0";
  g.beginPath(); g.arc(0, 0, r * 0.82, 0.35 * Math.PI, 2.25 * Math.PI); g.lineTo(r * 0.9, r * 0.9); g.closePath(); g.stroke(); g.restore();
}
function iconoEnviar(g, x, y, r) {
  g.save(); g.translate(x, y); g.lineWidth = 4.5; g.strokeStyle = "#f4f4f0"; g.lineJoin = "round";
  g.beginPath(); g.moveTo(-r, -r * 0.8); g.lineTo(r, -r * 0.8); g.lineTo(-r * 0.15, r); g.lineTo(-r * 0.3, -r * 0.05); g.closePath(); g.stroke();
  g.beginPath(); g.moveTo(-r * 0.3, -r * 0.05); g.lineTo(r, -r * 0.8); g.stroke(); g.restore();
}
function iconoGuardar(g, x, y, r) {
  g.save(); g.translate(x, y); g.lineWidth = 4.5; g.strokeStyle = "#f4f4f0"; g.lineJoin = "round";
  g.beginPath(); g.moveTo(-r * 0.7, -r); g.lineTo(r * 0.7, -r); g.lineTo(r * 0.7, r); g.lineTo(0, r * 0.45); g.lineTo(-r * 0.7, r); g.closePath(); g.stroke(); g.restore();
}

// ---------------------------------------------------------------- el perfil
// o: { usuario, nombre, avatar, cifras: [publicaciones, seguidores, seguidos] (texto), sumaPublicaciones (true: a las
// publicaciones se suman los reels que ya aparecieron), etiquetaIA (la línea gris «Perfil con contenido generado con
// IA»), bio: [líneas], n (cuántos reels en la grilla), tile(g, i, x, y, w, h): lo que se ve en el reel i (3:4),
// aparece(i): de 0 a 1, cuándo aparece el reel i (por defecto, todos), sello(i): de 0 a 1, la etiqueta amarilla de
// abajo de cada reel (selloTexto, por defecto «hecho por Revenue Virales»), sube: cuánto subió la grilla (px), hora }.
export function perfilInstagram(g, t, o) {
  const aparece = o.aparece ?? (() => 1), GY = 600;
  g.fillStyle = "#000"; g.fillRect(0, 0, SW, SH);
  g.save(); g.translate(0, -(o.sube ?? 0));
  g.textBaseline = "middle"; g.textAlign = "left";
  // la foto, el nombre y las cifras
  (o.avatar ?? avatarInicial((o.nombre || o.usuario || "?")[0].toUpperCase()))(g, 96, 240, 68);
  g.fillStyle = "#fff"; g.font = "800 28px Figtree"; g.fillText(o.nombre ?? o.usuario, 196, 192);
  const [pub, seg, sdo] = o.cifras ?? ["0", "0", "0"];
  const vistos = Array.from({ length: o.n ?? 0 }, (_, i) => i).filter((i) => aparece(i) > 0.5).length;
  const publicaciones = o.sumaPublicaciones ? String(Number(pub) + vistos) : pub;
  [[publicaciones, "publicaciones", 196], [seg, "seguidores", 360], [sdo, "seguidos", 500]].forEach(([n, et, x]) => {
    g.fillStyle = "#fff"; g.font = "800 30px Figtree"; g.fillText(n, x, 238);
    g.font = "500 22px Figtree"; g.fillText(et, x, 272);
  });
  // la bio
  let yb = 338;
  if (o.etiquetaIA) { g.fillStyle = "#a8acb4"; g.font = "500 20px Figtree"; g.fillText("Perfil con contenido generado con IA", 30, yb); yb += 34; }
  g.fillStyle = "#f4f4f0"; g.font = "500 23px Figtree"; (o.bio || []).slice(0, 3).forEach((l, i) => g.fillText(l, 30, yb + i * 31));
  // los botones
  k.redondo(g, 24, 466, 294, 58, 14); g.fillStyle = "#0095f6"; g.fill();
  k.redondo(g, 330, 466, 294, 58, 14); g.fillStyle = "#2a2b30"; g.fill();
  g.fillStyle = "#fff"; g.font = "700 25px Figtree"; g.textAlign = "center"; g.fillText("Seguir", 171, 496); g.fillText("Mensaje", 477, 496); g.textAlign = "left";
  // las pestañas: la grilla (elegida), los reels y las etiquetas
  g.strokeStyle = "#fff"; g.lineWidth = 3.5;
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) g.strokeRect(SW / 6 - 15 + i * 10, 553 + j * 10, 8, 8);
  g.strokeStyle = "#8a8d94"; k.redondo(g, SW / 2 - 16, 552, 32, 30, 8); g.stroke();
  g.fillStyle = "#8a8d94"; g.beginPath(); g.moveTo(SW / 2 - 5, 559); g.lineTo(SW / 2 + 8, 567); g.lineTo(SW / 2 - 5, 575); g.closePath(); g.fill();
  k.redondo(g, SW * 5 / 6 - 16, 552, 32, 30, 8); g.stroke(); g.beginPath(); g.arc(SW * 5 / 6, 563, 6, 0, Math.PI * 2); g.stroke();
  g.fillStyle = "#fff"; g.fillRect(0, GY - 8, SW / 3, 3);
  // la grilla (3 columnas, 3:4), que se llena de a uno
  const w = (SW - 6) / 3, h = w * 4 / 3;
  for (let i = 0; i < (o.n ?? 0); i++) {
    const ap = aparece(i);
    if (ap <= 0) continue;
    const x = (i % 3) * (w + 3), y = GY + Math.floor(i / 3) * (h + 3);
    g.save(); g.globalAlpha *= ap; g.beginPath(); g.rect(x, y, w, h); g.clip();
    const sc = 0.9 + 0.1 * k.entra(ap);
    g.translate(x + w / 2, y + h / 2); g.scale(sc, sc); g.translate(-(x + w / 2), -(y + h / 2));
    o.tile?.(g, i, x, y, w, h);
    g.fillStyle = "rgba(255,255,255,0.9)"; k.redondo(g, x + w - 40, y + 12, 28, 24, 6); g.fill(); // el ícono de reel
    g.fillStyle = "#000"; g.beginPath(); g.moveTo(x + w - 31, y + 17); g.lineTo(x + w - 19, y + 24); g.lineTo(x + w - 31, y + 31); g.closePath(); g.fill();
    g.restore();
    const se = o.sello ? o.sello(i) : 0;
    if (se > 0) {
      g.save(); g.globalAlpha *= k.entra(se);
      const ew = w - 18, ey = y + h - 46 + 10 * (1 - k.entra(se));
      k.redondo(g, x + 9, ey, ew, 36, 18); g.fillStyle = "#ffd500"; g.fill();
      g.fillStyle = "#14130c"; g.font = "900 16px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(o.selloTexto ?? "hecho por Revenue Virales", x + 9 + ew / 2, ey + 19);
      g.restore();
    }
  }
  g.restore();
  // la cabecera, fija arriba mientras la grilla sube
  g.fillStyle = "#000"; g.fillRect(0, 0, SW, 148);
  barraEstado(g, o.hora);
  g.fillStyle = "#fff"; g.font = "800 32px Figtree"; g.fillText(o.usuario, 92, 110);
  g.lineWidth = 5; g.strokeStyle = "#fff"; g.lineCap = "round"; g.beginPath(); g.moveTo(52, 96); g.lineTo(38, 110); g.lineTo(52, 124); g.stroke();
  for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(SW - 62 + i * 13, 110, 3.5, 0, Math.PI * 2); g.fill(); }
}
