# Piezas

Lo que ya se hizo bien en un video y sirve para otros: se importa, no se rehace. Cada pieza dice arriba cómo se usa.
`muestras.jpg`: cómo se ven. Se importan con `#piezas/…` desde cualquier archivo de un proyecto.

| Pieza | Qué es | Para qué |
|---|---|---|
| `celular.js` | El celular (`telefono`), un reel dentro (`reel`), el fondo de noche (`fondo`), el pulgar por fuera (`pulgar` en `encima`), los gestos (`gesto`) y los clips de otros videos (`cargarClips`). `CEL`: dónde queda; a escala `LLENA` la pantalla llena la imagen (pasar de pantalla completa al celular sin salto). | promos, videos de venta, todo lo que pasa en un celular |
| `capturas.js` | Capturas de perfiles dentro del celular, que parezcan de verdad: barra de estado simulada si está recortada, barra de Instagram abajo, cabecera fija al subir. Mientras falte una captura, un perfil de muestra (`perfilMuestra`). | enseñar cuentas o resultados de verdad |
| `foto-producto.js` | El producto real, de su foto recortada (`portal/recortar.py`): flota, se inclina, sombra en el piso, destello que lo cruza y brillo detrás (`cargarProducto`, `fotoProducto`). | cuando el pedido trae fotos del producto: sale el de verdad, no uno parecido |
| `subtitulos.js` | Más sombra a los subtítulos (`sombraSubtitulos(g, t)` al final de cada `dibuja`). | fondos con detalle (capturas, fotos, clips) |
| `boton-comprar.js` | El botón «COMPRAR» (o la palabra que se le pase). | el CTA de un video de venta |
| `titulo-portada.js` | El título de portada: blanco arriba, la clave en rojo. | enseñar portadas dentro de un video |
| `instagram.js` | Instagram dibujado, dentro del celular: el post (`postInstagram`: foto, video, me gusta, descripción y comentarios) y el perfil como uno de verdad (`perfilInstagram`: foto, nombre, cifras, bio, Seguir y Mensaje, la grilla que se llena con su sello «hecho por…», la cabecera fija al subir). La foto, con `avatarDeImagen` (la de verdad) o `avatarInicial`. | enseñar el resultado publicado o la cuenta del creador |
| `reloj-arena.js` | El reloj de arena dorado: se da vuelta (`gira`), la arena baja y el chorro cae. | la urgencia de un video de venta |
| `escudo.js` | El escudo verde de la garantía: el número enorme («7»), la palabra («DÍAS»), un brillo que lo cruza y el tilde. | la garantía |
| `etiqueta-colgada.js` | La etiqueta de punta colgada de un hilo, que se balancea (`balanceo`): amarilla o blanca, con sus líneas y una franja oscura abajo. | precios, «pago único», «precio de hoy», sellos |
| `objetos.js` | Objetos con acabado, en 3D con la cámara del kit: cajas sombreadas con bisel (`caja`), la madera clara de veta fina (`conMadera`), la sombra de contacto de lo que apoya (`sombraContacto`) y la cota con topes, flechas y su cifra (`cota`). Para que un objeto no parezca de juguete. | herramientas, piezas, medidas |
| `perfil-barba.js` | Un perfil de hombre dibujado (oreja, ceja, ojo, pelo corto) con su barba pelo a pelo, que crece por zonas (bigote, mentón, mejilla, cuello) y puede salir a parches (`densTu`) o tupida (`densAmigo`). | barba, cabello, comparar dos caras, huecos, una barba que se llena |
| `piel-foliculo.js` | La piel en corte (epidermis, dermis, grasa) con folículos: vaina, bulbo, papila, pelo y el vasito de sangre (`vaso(u)`, para que algo suba por la sangre); el bulbo se enciende (`enc`). | lo que pasa debajo de la piel: folículos, hormonas, crecimiento del pelo |
| `estudio.js` | Un estudio verde de fondo (`fondo`), la cámara 2D (`vista`, `camino2D`), el velo del subtítulo, la viñeta y el golpe de luz al entrar (`golpeLuz`). | una base de estudio con cámara para cualquier video |
| `mujer.js` | La mujer de perfil (pelo largo, pestañas, labios); `fino` afina su pelo por toda la cabeza. | mamá, pareja, comparar hombres y mujeres |
| `serie.js` | La insignia de una serie (`insignia(g, n, título)`) y un calendario que pasa los meses (`calendarioMeses`). | videos en serie, «meses después» |
| `calvo.js` | El hombre de perfil (sobre `perfil-barba.js`) que se queda calvo: entradas y coronilla que asoman (`calva` 0..1), brillo que cruza la cabeza, tinte rojo; los pelos que se sueltan y caen (`pelosQueCaen`); la DHT como bola violeta (`bolaDHT`). | calvicie, caída del pelo, DHT, calvo con barba |
| `ojo-ceja.js` | El ojo de frente que parpadea, con su ceja pelito a pelito (`ceja` con un factor de largo por pelito: crecer, caer sobre el ojo, ciclos distintos, canas) y la piel de la cara (`pielCara`). | cejas, pestañas, la cara de cerca |
| `barrera-piel.js` | La barrera de la piel como muro de ladrillos con su cemento dorado (`muro`, cemento 0..1) y la gota de agua (`gota`). | piel, cuero cabelludo, ceramidas, hidratación |
| `chica-perfil.js` | La chica linda de perfil (`chica`), estilo ilustración de moda: perfil fino, pestañas, rubor, aro dorado, melena larga ondulada que se mece; se ríe (`risa`), labios con gloss que brillan (`gloss`), luz en la cara (`luzAl`). Por capas (`capa`: "cara", cuerpo, "pelo") para ponerle hombros y top. | belleza, maquillaje, una chica protagonista de perfil |
| `chica-frente.js` | La chica de frente en primer plano (`chicaFrente`): melena con raya al lado, delineado y sombra rosa, rubor, labios llenos, top dorado; parpadea (`cierra`) y el gloss le va quedando en los labios (`gloss` 0..1, devuelve la x del aplicador). | ponerse labial o gloss, maquillaje de cerca, mirar a cámara |
| `gloss-luz.js` | El lip gloss con luz de Innata (`gloss`): tubo transparente cuadrado, gloss rosa nacarado, la marca en crema (`nombre`), la cara del espejo, una tira a lo largo del tubo (`cara: "espejo"`), tapa plateada o negra (`colorTapa`) con LED que ilumina la varita al abrir (`abierto`, `luz`); la tapa suelta con su varita (`tapa`) y un destello (`destello`). | promos de Innata, cualquier gloss o labial |
| `planos/susurro.js` | Plano entero: primer plano de una oreja de lado; unos labios con la mano ahuecada le susurran (para «la verdad…», un secreto). Cambia `SUSURRO` y `OYE` por tus palabras. | un secreto, una confesión |
| `planos/comprar.js` | Plano entero: el botón COMPRAR, el pulgar lo aprieta, confeti. Cambia `APRIETA`, `BRILLA` y `TEXTO`. | el CTA de un video de venta |
| `planos/cuentas.js` | Plano entero: tres capturas de cuentas en abanico; luego la de más vistas al frente con círculos rojos en sus vistas y la cifra que corre. Cambia las palabras de `T`, `CIFRA` y `ETIQUETAS`. | la prueba social de un video de venta |

Los planos de `planos/` son para copiarlos al proyecto (`video/planos/`) y cambiar sus palabras: ya importan de
`#piezas/…`. Las piezas `.js` de arriba no se copian: se importan.

## Cómo añadir una pieza

Al terminar un video, si algo costó trabajo y servirá otra vez (y el creador lo aprobó), sácalo aquí: sin nada del
proyecto dentro (ni palabras de su voz ni rutas a sus datos: que se pasen como parámetros), con su comentario de uso
arriba, una fila en esta tabla y, si se ve, en `muestras.jpg`.
