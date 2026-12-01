const fs = require("fs"), path = require("path");
const R = process.argv[2], OUT = process.argv[3];
const cal = fs.readFileSync(path.join(R, "calendario/2026-12.md"), "utf8");
const links = (s) => { const out = []; s.replace(/\[([^\]]+)\]\((https:[^)]+)\)/g, (_, t, u) => out.push({ t, u })); return out; };
const dias = [];
for (const line of cal.split("\n")) {
  const m = line.match(/^\|\s*(\d+)( ✓)?\s*\|\s*([^|]+)\|\s*([^|]+)\|\s*([^|]+)\|\s*([^|]+)\|\s*(.*)\|\s*$/);
  if (!m) continue;
  dias.push({ n: +m[1], hecho: !!m[2], fecha: m[3].trim(), tipo: m[4].trim(), tema: m[5].trim(), gloss: m[6].trim(), fuentes: links(m[7]) });
}
const reserva = [];
let enReserva = false;
for (const line of cal.split("\n")) {
  if (line.startsWith("## Reserva")) enReserva = true;
  const m = enReserva && line.match(/^\|\s*(Promo|Pregunta|Mito|Historia)[^|]*\|\s*([^|]+)\|\s*([^|]+)\|/);
  if (m) reserva.push({ tipo: m[1], tema: m[2].trim(), gloss: m[3].trim() });
}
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
const entregas = JSON.parse(fs.readFileSync(path.join(R, "portal/fuente/entregas.json"), "utf8")); const _viejo = {
  1: { carpeta: "2026-11-28-por-que-no-se-ve-el-labial-en-la-oscurid", titulo: "¿Por qué no se ve tu labial en la oscuridad?", dur: "43 s" },
  2: { carpeta: "2026-11-28-por-que-el-gloss-brilla-y-el-labial-mate", titulo: "¿Por qué el gloss brilla y el labial mate no?", dur: "48 s" },
  3: { carpeta: "2026-11-29-taxi-de-noche-gloss-con-luz-y-espejo", titulo: "En el taxi de noche", dur: "44 s" },
};
for (const d of dias) {
  const e = entregas[d.n];
  if (e) Object.assign(d, { titulo: e.titulo, dur: e.dur, video: `media/dia-${d.n}.mp4`, flyer: `media/flyer-${d.n}.jpg`, desc: descripciones(path.join(SAL, e.carpeta, "descripciones.md")) });
}
const extra = [{ id: "fila", titulo: "La fila del baño", fecha: "28 nov", tipo: "Promo", dur: "45 s", video: "media/dia-fila.mp4", flyer: "media/flyer-fila.jpg", desc: descripciones(path.join(SAL, "2026-11-28-fila-del-bano-labial-que-brilla/descripciones.md")) }];
fs.writeFileSync(OUT, JSON.stringify({ dias, reserva, extra }));
console.log(dias.length, "días;", dias.filter(d => d.video).length, "con video;", reserva.length, "reserva;", fs.statSync(OUT).size, "bytes");
