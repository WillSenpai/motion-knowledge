# Estratti mirati dalle trascrizioni (hindi): testo continuo senza tempi, finestre attorno a parole chiave o da un minuto.
# Uso: python estratti.py <lezione> [parola ...] [--da M:SS] [--max N]
import sys, re, glob, os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'trascrizioni'))
sys.stdout.reconfigure(encoding='utf-8')
a = sys.argv[1:]
lez = a.pop(0)
da, mx = None, 2500
if '--da' in a: i = a.index('--da'); da = a[i + 1]; del a[i:i + 2]
if '--max' in a: i = a.index('--max'); mx = int(a[i + 1]); del a[i:i + 2]
f = glob.glob(f'{lez}-*.txt')[0]
righe = []
for r in open(f, encoding='utf-8'):
    m = re.match(r'\[(\d+):(\d+(?:\.\d+)?)\]\s*(.*)', r.strip())
    if m: righe.append((int(m[1]) * 60 + float(m[2]), m[3]))
if da:
    mm, ss = da.split(':'); t0 = int(mm) * 60 + float(ss)
    testo = ' '.join(f'[{int(t)//60}:{int(t)%60:02d}] {x}' if k % 8 == 0 else x for k, (t, x) in enumerate(r for r in righe if r[0] >= t0))
    print(testo[:mx])
elif a:
    for k, (t, x) in enumerate(righe):
        if any(p.lower() in x.lower() for p in a):
            ctx = ' '.join(y for _, y in righe[max(0, k - 2):k + 4])
            print(f'[{int(t)//60}:{int(t)%60:02d}] {ctx[:mx // 4]}')
else:
    print(' '.join(x for _, x in righe)[:mx])
