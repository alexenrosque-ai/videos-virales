// Rehace portal/index.html con el calendario y las entregas al día:
//   node portal/fuente/armar.cjs        (desde la carpeta Revenue Virales)
// Lee calendario/2026-12.md, portal/fuente/entregas.json y las descripciones de salida/.
const fs = require("fs"), p = require("path"), { execFileSync } = require("child_process");
const R = process.cwd(), F = p.join(R, "portal/fuente");
execFileSync(process.execPath, [p.join(F, "datos.cjs"), R, p.join(F, "data.json")], { stdio: "inherit" });
const d0 = JSON.parse(fs.readFileSync(p.join(F, "data.json"), "utf8"));
try { d0.portalSocio = JSON.parse(fs.readFileSync(p.join(F, "socio.json"), "utf8")).url; } catch {}
const datos = JSON.stringify(d0).replace(/</g, "\\u003c");
const html = fs.readFileSync(p.join(F, "plantilla.html"), "utf8").replace("__DATOS__", () => datos);
const m = html.match(/<script>\n([\s\S]*)<\/script>\s*$/); new Function(m[1]);
fs.writeFileSync(p.join(R, "portal/index.html"), html);
console.log("portal/index.html listo");
