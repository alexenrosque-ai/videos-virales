// El gloss de Innata: ahora es una pieza (#piezas/gloss-luz.js); aquí, con su nombre puesto.
import { gloss as glossPieza } from "#piezas/gloss-luz.js";
export { tapa, destello } from "#piezas/gloss-luz.js";
export const gloss = (g, x, y, esc, o = {}) => glossPieza(g, x, y, esc, { nombre: "innata", ...o });
