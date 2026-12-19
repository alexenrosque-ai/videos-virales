# Recorta el producto de una foto (le quita el fondo) para animarlo con piezas/foto-producto.js.
#   python3 portal/recortar.py <foto> <salida.png>
# Deja un PNG transparente, ajustado al producto y de 1400 px de alto como mucho. La primera vez instala lo que
# necesita: pip install --break-system-packages "rembg[cpu]" (descarga el modelo, unos 170 MB).
import sys
from PIL import Image, ImageOps
from rembg import remove, new_session

ent, sal = sys.argv[1], sys.argv[2]
im = ImageOps.exif_transpose(Image.open(ent)).convert("RGB")
cut = remove(im, session=new_session("isnet-general-use"))
a = cut.getchannel("A").point(lambda v: 0 if v < 12 else v)
cut.putalpha(a)
caja = a.getbbox()
if not caja:
    sys.exit("No se encontró el producto en la foto.")
cut = cut.crop(caja)
if cut.height > 1400:
    cut = cut.resize((round(cut.width * 1400 / cut.height), 1400), Image.LANCZOS)
cut.save(sal)
print(sal, cut.size)
