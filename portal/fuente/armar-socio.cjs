// Rehace portal-socio/index.html: el portal del socio (solo pedidos de producto nuevo, nada de Innata), con la misma
// plantilla que el portal de Innata.
//   node portal/fuente/armar-socio.cjs        (desde la carpeta Revenue Virales)
const fs = require("fs"), p = require("path");
const R = process.cwd(), F = p.join(R, "portal/fuente"), OUT = p.join(R, "portal-socio");
const datos = JSON.stringify({ calendarios: [], extra: [], socio: true });
let html = fs.readFileSync(p.join(F, "plantilla.html"), "utf8").replace("__DATOS__", () => datos);
html = html.replace("<title>Portal Innata</title>", "<title>Portal de videos</title>");
// nada de Innata en el código del portal del socio: lo que solo usa el portal de Innata se cambia por algo neutro
html = html.replace("Para cualquier producto o marca, aunque no sea de Innata. Claude", "Claude")
  .replace('"[Portal Innata] "', '"[Portal] "').replace('"producto nuevo, no de Innata («"', '"producto nuevo («"')
  .replace(/"Innata · " \+ cal\.producto/, "cal.producto");
const quedan = html.match(/.{0,40}innata.{0,40}/gi);
if (quedan) { console.error("El portal del socio aún menciona Innata:\n" + quedan.join("\n")); process.exit(1); }
const m = html.match(/<script>\n([\s\S]*)<\/script>\s*$/); new Function(m[1]);
// la página lleva su propia fuente, para volver a guardarse a sí misma (la señal a Claude cuando el socio aprueba algo)
const MARCA = "__FUENTE__";
html = html.replace("\n<script>\n(() => {", () => `\n<script type="application/json" id="fuente-pagina">${MARCA}</script>\n<script>\n(() => {`);
if (html.split(MARCA).length !== 2) { console.error("La marca de la fuente no está una sola vez"); process.exit(1); }
const fuente = JSON.stringify(html).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
html = html.replace(MARCA, () => fuente);
fs.mkdirSync(p.join(OUT, "media"), { recursive: true });
fs.writeFileSync(p.join(OUT, "index.html"), html);
console.log("portal-socio/index.html listo");
