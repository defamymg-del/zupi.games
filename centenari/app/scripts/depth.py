"""Mapas de profundidad de la fachada y de la puerta, trazados sobre las fotos reales.
Gris 128 = plano de la fachada; más oscuro = más lejos (cielo 0); más claro = más cerca.
Los polígonos usan coordenadas sobre 1600 x 1067. Uso: python3 scripts/depth.py"""
from PIL import Image, ImageDraw, ImageFilter
import numpy as np, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); W, H = 1600, 1067
def photo(n): return np.asarray(Image.open(f"{R}/fuentes/hd/{n}.jpg").convert("RGB").resize((W, H), Image.LANCZOS)).astype(int)
def poly(*pts):
    m = Image.new("L", (W, H), 0); ImageDraw.Draw(m).polygon(pts, fill=1); return np.asarray(m).astype(bool)
def soft(m, grow, blur): return np.asarray(Image.fromarray((m * 255).astype("uint8")).filter(ImageFilter.MaxFilter(grow)).filter(ImageFilter.GaussianBlur(blur))) / 255
def over(d, a, g): return d * (1 - a) + g * a
def save(d, n, box=None, size=None):
    im = Image.fromarray(np.clip(d, 0, 255).astype("uint8")); im = im.crop(box) if box else im
    w = size or 640; im.resize((w, round(w * im.height / im.width)), Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.2)).save(f"{R}/src/assets/depth-{n}.png", optimize=True)

p = photo("facade"); r, g, b = p[..., 0], p[..., 1], p[..., 2]; lum = p.mean(2); yy = np.mgrid[0:H, 0:W][0]
d = np.full((H, W), 128.0)
d = over(d, soft(poly((0, 0), (560, 0), (572, 60), (572, 985), (0, 985)), 1, 2), 112)                                # edificio de la esquina, tras la calle lateral
sky = poly((0, 0), (1150, 0), (1150, 22), (545, 24), (575, 80), (575, 470), (470, 300), (350, 240), (100, 540), (0, 640)) & (b > r + 26) & (b > 95)
sky = np.asarray(Image.fromarray((sky * 255).astype('uint8')).filter(ImageFilter.MedianFilter(13))) > 127
d = over(d, soft(sky, 3, 1.5), 0)
d = np.where(yy > 978, 128 + 104 * (yy - 978) / (H - 978), d)                                                        # calzada
leaves = poly((1400, 0), (1600, 0), (1600, 770), (1480, 770), (1180, 600), (1200, 420), (1430, 240)) & (lum < 82)
d = over(d, soft(leaves, 11, 9), 176)
d = over(d, soft(poly((0, 490), (60, 500), (175, 640), (150, 760), (40, 790), (0, 800)) & (lum < 95), 7, 4), 170)      # olivo
d = over(d, soft(poly((0, 860), (110, 850), (140, 960), (262, 990), (262, 1040), (0, 1050)), 3, 5), 200)              # seto
save(d, "facade"); save(d, "facade-tall", (round(800 / 1.8), 0, round(2400 / 1.8), H), 512)

p = photo("entrance"); r, g, b = p[..., 0], p[..., 1], p[..., 2]; lum = p.mean(2)
d = np.full((H, W), 128.0)
d = over(d, soft(poly((0, 230), (178, 230), (178, 795), (0, 795)), 1, 3), 60)                                         # escaparate
d = over(d, soft(poly((550, 14), (1370, 14), (1370, 1000), (550, 1000)), 1, 6), 150)                                  # portada de piedra
d = over(d, soft(poly((752, 196), (1168, 196), (1130, 270), (1130, 960), (765, 960), (765, 270)), 1, 6), 78)          # vano
d = over(d, soft(poly((905, 35), (1018, 35), (1000, 188), (918, 188)), 1, 3), 176)                                    # clave
d = np.where(yy > 1000, np.maximum(d, 150 + 80 * (yy - 1000) / (H - 1000)), d)
for a in (((540, 640), (705, 640), (705, 800), (665, 1018), (585, 1018), (540, 800)), ((1195, 640), (1430, 640), (1430, 800), (1352, 1018), (1268, 1018), (1195, 800))):
    d = over(d, soft(poly(*a), 1, 9), 232)                                                                            # maceteros
save(d, "entrance")
