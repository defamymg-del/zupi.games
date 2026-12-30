"""Genera los WebP adaptativos desde fuentes/. Uso: python3 scripts/images.py
Si existe fuentes/hd/<nombre>.* tiene prioridad sobre el recorte de las capturas."""
import glob, os, sys, json, concurrent.futures as cf
from PIL import Image, ImageFilter
Image.MAX_IMAGE_PIXELS = None
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, OUT, OUTS = f"{R}/fuentes", f"{R}/src/assets/img", f"{R}/src/assets/img-s"
WIDTHS = (640, 1100, 1800, 2560)
# Solo lo que llega a ocupar toda la pantalla necesita la variante de 2560.
FULL = {"facade", "facade-tall", "entrance", "reception", "piano-bar", "restaurant-window", "square", "rooftop", "king-1", "twin-1", "city-1", "corner-2", "hall-1", "suite-1"}
META_FILE = f"{R}/src/assets/images.json"
META = json.load(open(META_FILE)) if os.path.exists(META_FILE) else {}
def job(item):
    name, path = item
    cached = META.get(name)
    if cached and "--todo" not in sys.argv and glob.glob(f"{OUTS}/{name}-[0-9]*.webp") and os.path.getmtime(path) < os.path.getmtime(META_FILE): return name, cached
    im = Image.open(path).convert("RGB"); w, h = im.size
    if max(w, h) < 1000:  # recorte de captura: ampliación limpia x2 con enfoque suave
        im = im.resize((w * 2, h * 2), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.6, 55, 2)); w, h = im.size
    top = 2560 if name in FULL else 1600; sizes = [x for x in WIDTHS if x < min(w, top) * .92] + [min(w, top)]
    out = []
    for x in dict.fromkeys(sizes):
        y = round(h * x / w); im.resize((x, y), Image.LANCZOS).save(f"{OUT}/{name}-{x}.webp", quality=80 if x < 1500 else 74 if x < 2000 else 66, method=4); out.append([x, y])
    xs = min(w, 1600 if name in ("facade", "facade-tall", "entrance", "reception", "square") else 1000); im.resize((xs, round(h * xs / w)), Image.LANCZOS).save(f"{OUTS}/{name}-{xs}.webp", quality=66, method=4)
    c = im.resize((1, 1), Image.BOX).getpixel((0, 0))
    return name, {"w": w, "h": h, "c": "#%02x%02x%02x" % c}
if __name__ == "__main__":
    for d in (OUT, OUTS):
        os.makedirs(d, exist_ok=True)
    files = {}
    for d in (SRC, SRC + "/hd"):
        for f in sorted(glob.glob(d + "/*.*")):
            if f.lower().endswith(("png", "jpg", "jpeg", "webp", "avif")): files[os.path.basename(f).rsplit(".", 1)[0]] = f
    for d in (OUT, OUTS):  # fuera lo que ya no tiene fuente
        for f in glob.glob(d + "/*.webp"):
            if os.path.basename(f).rsplit("-", 1)[0] not in files or "--todo" in sys.argv: os.remove(f)
    with cf.ProcessPoolExecutor(4) as ex: meta = dict(ex.map(job, files.items()))
    json.dump(meta, open(f"{R}/src/assets/images.json", "w"), indent=0, sort_keys=True); print(len(meta), "imágenes")
