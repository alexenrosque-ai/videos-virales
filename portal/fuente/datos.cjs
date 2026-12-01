// Lee los calendarios (portal/fuente/calendarios.json), sus entregas (entregas.json, por calendario) y las
// descripciones de salida/, y deja todo en data.json para la plantilla.
// Vídeos de cada día: el primer calendario usa media/dia-N.mp4 y media/flyer-N.jpg; los demás,
// media/<id>-dia-N.mp4 y media/<id>-flyer-N.jpg.
const fs = require("fs"), path = require("path");
const R = process.argv[2], OUT = process.argv[3];
const links = (s) => { const out = []; s.replace(/\[([^\]]+)\]\((https:[^)]+\)?)\)/g, (_, t, u) => out.push({ t, u })); return out; };
function descripciones(f) {
  const txt = fs.readFileSync(f, "utf8"), secs = {}; let cur = null;
  for (const l of txt.split("\n")) {
    const h = l.match(/^## (.+)/);
    if (h) { cur = h[1].trim(); secs[cur] = []; continue; }
    if (cur && !l.startsWith("# ") && !l.startsWith("Marca:")) secs[cur].push(l.replace(/\*\*/g, ""));
  }
  return Object.entries(secs).map(([red, ls]) => ({ red, texto: ls.join("\n").trim() }));
}
const SAL = path.join(R, "salida");
const metas = JSON.parse(fs.readFileSync(path.join(R, "portal/fuente/calendarios.json"), "utf8"));
const entregas = JSON.parse(fs.readFileSync(path.join(R, "portal/fuente/entregas.json"), "utf8"));
const calendarios = metas.map((meta, k) => {
  const cal = fs.readFileSync(path.join(R, meta.archivo), "utf8");
  const dias = [], reserva = [];
  let enReserva = false;
  for (const line of cal.split("\n")) {
    if (line.startsWith("## Reserva")) enReserva = true;
    if (!enReserva) {
      const m = line.match(/^\|\s*(\d+)( ✓)?\s*\|\s*([^|]+)\|\s*([^|]+)\|\s*([^|]+)\|\s*([^|]+)\|\s*(.*)\|\s*$/);
      if (m) dias.push({ n: +m[1], hecho: !!m[2], fecha: m[3].trim(), tipo: m[4].trim(), tema: m[5].trim(), gloss: m[6].trim(), fuentes: links(m[7]) });
    } else {
      const m = line.match(/^\|\s*(Promo|Pregunta|Mito|Historia|Comparación)[^|]*\|\s*([^|]+)\|\s*([^|]+)\|/);
      if (m) reserva.push({ tipo: m[1], tema: m[2].trim(), gloss: m[3].trim() });
    }
  }
  const ent = entregas[meta.id] || {}, pre = k === 0 ? "" : meta.id + "-";
  for (const d of dias) {
    const e = ent[d.n];
    if (e) Object.assign(d, { titulo: e.titulo, dur: e.dur, video: `media/${pre}dia-${d.n}.mp4`, flyer: `media/${pre}flyer-${d.n}.jpg`, desc: descripciones(path.join(SAL, e.carpeta, "descripciones.md")) });
  }
  const { archivo, ...resto } = meta;
  return { ...resto, dias, reserva };
});
const extra = [{ id: "fila", titulo: "La fila del baño", fecha: "28 nov", tipo: "Promo", dur: "45 s", video: "media/dia-fila.mp4", flyer: "media/flyer-fila.jpg", desc: descripciones(path.join(SAL, "2026-11-28-fila-del-bano-labial-que-brilla/descripciones.md")) }];
fs.writeFileSync(OUT, JSON.stringify({ calendarios, extra }));
for (const c of calendarios) console.log(c.id + ":", c.dias.length, "días;", c.dias.filter((d) => d.video).length, "con video;", c.reserva.length, "reserva");
