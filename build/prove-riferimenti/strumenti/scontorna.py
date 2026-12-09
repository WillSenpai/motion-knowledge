import os, sys
os.environ['U2NET_HOME'] = os.path.expanduser('~/.rembg/models/isnet-general-use')
sys.path.insert(0, 'C:/Users/William Casotto/AI Video Editor/strumenti/ritaglio/.deps')
from rembg import remove, new_session
from PIL import Image
s = new_session('isnet-general-use')
A = 'C:/Users/William Casotto/AI Video Editor/motion-knowledge/build/prove-riferimenti/assets/'
for n in sys.argv[1:]:
    src = [f for f in os.listdir(A) if f.startswith(n + '.')][0]
    im = Image.open(A + src).convert('RGB'); im.thumbnail((1400, 1400))
    out = remove(im, session=s); bb = out.getbbox(); out = out.crop(bb)
    out.save(A + 'livelli/' + n + '-ritaglio.png'); print(n, out.size)
