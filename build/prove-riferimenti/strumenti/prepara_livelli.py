# Livelli per le prove T1-T4 (foto reali di Commons, vedi assets/SOURCES.jsonl).
# palazzo2.jpg ritagliato a sinistra della scultura di Cattelan; cielo reso trasparente con riempimento dall'alto.
import sys
sys.path.insert(0, 'C:/Users/William Casotto/AI Video Editor/strumenti/ritaglio/.deps')
import numpy as np
from PIL import Image, ImageFilter, ImageDraw
from scipy import ndimage
A = 'C:/Users/William Casotto/AI Video Editor/motion-knowledge/build/prove-riferimenti/assets/'
O = A + 'livelli/'
import os; os.makedirs(O, exist_ok=True)

# --- palazzo: ritaglio verticale, cielo trasparente
P = Image.open(A + 'palazzo2.jpg').convert('RGB')
X0, X1 = 1150, 2400
P = P.crop((X0, 0, X1, 2555))
a = np.asarray(P).astype(np.int16)
r, g, b = a[..., 0], a[..., 1], a[..., 2]
cielo = ((b - r) > 10) | ((np.minimum(np.minimum(r, g), b) > 205) & (np.abs(r - b) < 14))
lab, n = ndimage.label(cielo)
top = set(np.unique(lab[0])) - {0}
m = np.isin(lab, list(top))
m = ndimage.binary_opening(m, iterations=2)
m = ndimage.binary_fill_holes(~m) == False  # chiude i buchi dentro il palazzo
alpha = Image.fromarray(((~m) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2))
pal = P.copy(); pal.putalpha(alpha)
pal.save(O + 'palazzo.png')
print('palazzo', pal.size)

# --- finestra a lunetta (coordinate nel ritaglio): semicerchio + rettangolo di base
cx, cy, R = 1901 - X0, 600 - 0, 205   # da affinare guardando l'anteprima
info = {'cx': cx, 'cy': cy, 'R': R}
print(info)

# --- T2: muro con il buco della lunetta + vetro separato (coordinate verificate sul ritaglio)
cx, cy, R = 760, 602, 208
H, W = pal.size[1], pal.size[0]
buco = Image.new('L', pal.size, 0); d = ImageDraw.Draw(buco)
d.pieslice((cx - R, cy - R, cx + R, cy + R), 180, 360, fill=255); d.rectangle((cx - R, cy - 2, cx + R, cy + 4), fill=255)
buco = buco.filter(ImageFilter.GaussianBlur(1.5))
al = np.asarray(pal.getchannel('A')).astype(np.float32) * (1 - np.asarray(buco) / 255.0)
muro = pal.copy(); muro.putalpha(Image.fromarray(al.astype(np.uint8))); muro.save(O + 'palazzo-buco.png')
vetro = pal.copy(); vetro.putalpha(buco); vetro = vetro.crop((cx - R - 4, cy - R - 4, cx + R + 4, cy + 8)); vetro.save(O + 'vetro.png')
print('vetro', vetro.size, 'in', (cx - R - 4, cy - R - 4))

# --- T4: colonna sfocata con bordi sfumati
C = Image.open(A + 'colonna.jpg').convert('RGB')
Cw, Ch = C.size
col = C.crop((int(Cw * 0.36), 0, int(Cw * 0.66), Ch)).filter(ImageFilter.GaussianBlur(28))
col = Image.eval(col, lambda v: int(v * 0.62))
w = col.size[0]; x = np.linspace(-1, 1, w)
fade = np.clip((1 - np.abs(x)) / 0.35, 0, 1) ** 1.2
col.putalpha(Image.fromarray(np.tile((fade * 255).astype(np.uint8), (col.size[1], 1))))
col.save(O + 'colonna-sfocata.png'); print('colonna', col.size)

# --- scene verticali per T2/T4
def verticale(nome, cxr, out):
    I = Image.open(A + nome).convert('RGB'); w, h = I.size; vw = int(h * 9 / 16)
    x0 = max(0, min(w - vw, int(cxr * w - vw / 2)))
    I.crop((x0, 0, x0 + vw, h)).resize((1080, 1920), Image.LANCZOS).save(O + out, quality=90)
verticale('scrivania.jpg', 0.56, 'scrivania-v.jpg')
verticale('biblioteca.jpg', 0.5, 'biblioteca-v.jpg')
# T3: ritratto e giornale ridotti
Image.open(A + 'ritratto.jpg').convert('RGB').save(O + 'ritratto.jpg', quality=92)
Image.open(A + 'giornale.jpg').convert('RGB').resize((2400, int(2400 * 5589 / 3600)), Image.LANCZOS).save(O + 'giornale.jpg', quality=90)
Image.open(A + 'cielo.jpg').convert('RGB').save(O + 'cielo.jpg', quality=90)
