import json, os, math
ROOT = r"C:/Users/William Casotto/AI Video Editor/motion-knowledge/library/techniques"
P = lambda n, **k: {"param": n, **k}
def px(n): return {"param": n, "unit": "px"}
CENTER = {"position": "absolute", "left": "0px", "top": "0px", "right": "0px", "bottom": "0px", "margin": "auto"}
E = P("easing")

def base(id_, slug, name, cat, desc, params, elements, tracks, states, cons, requires, checks, dur=60):
    pr = {"durationInFrames": {"type": "integer", "default": dur, "min": 8, "max": 600, "label": "Durata (fotogrammi)"}}
    pr.update(params)
    return {"$schema": "../../../schema/motionspec.schema.json", "schemaVersion": "1.0", "id": id_, "slug": slug,
            "name": name, "category": cat, "version": "1.0.0", "description": desc,
            "canvas": {"width": 1080, "height": 1920, "fps": 30, "aspectRatio": "9:16"},
            "duration": {"param": "durationInFrames"}, "parameters": pr,
            "elements": [{"id": "frame", "type": "frame", "style": {"background": P("background")}}] + elements,
            "tracks": tracks, "states": states, "constraints": cons, "requires": requires,
            "validation": {"checks": checks}}

def common(easing="power2.inOut", sugg=None):
    return {
        "easing": {"type": "easing", "default": easing, "suggested": sugg or ["power2.inOut", "expo.out", "power4.out"], "label": "Easing"},
        "background": {"type": "color", "default": "#0b0909", "label": "Sfondo"},
    }
FONT = {"type": "string", "default": "Arial Black", "label": "Font"}
def fsize(d): return {"type": "number", "default": d, "min": 12, "max": 600, "step": 1, "unit": "px", "label": "Dimensione (px)"}

def tr(el, prop, kfs, unit=None, **kw):
    t = {"element": el, "property": prop, "keyframes": [{"t": a, "value": v, **({"easing": e} if e else {})} for a, v, e in kfs]}
    if unit is not None: t["unit"] = unit
    t.update(kw); return t

def write(spec, tests):
    d = os.path.join(ROOT, spec["slug"]); os.makedirs(os.path.join(d, "tests"), exist_ok=True)
    json.dump(spec, open(os.path.join(d, "motion-spec.json"), "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    for n, v in tests.items():
        json.dump(v, open(os.path.join(d, "tests", n + ".params.json"), "w", encoding="utf-8"), ensure_ascii=False)

# ---------- 165
def s165():
    pr = common(); pr.update({
        "text": {"type": "string", "default": "LOGO", "label": "Testo del logo"},
        "scalaFinale": {"type": "number", "default": 0.82, "min": 0.3, "max": 1.5, "step": 0.01, "label": "Scala finale (camera che arretra)"},
        "rotazione": {"type": "number", "default": 6, "min": -45, "max": 45, "step": 1, "unit": "deg", "label": "Rotazione finale (gradi)"},
        "spostamentoX": {"type": "number", "default": 90, "min": -400, "max": 400, "step": 5, "unit": "px", "label": "Spostamento orizzontale (px)"},
        "sfasamentoLogo": {"type": "number", "default": 0.017, "min": 0, "max": 0.3, "step": 0.001, "label": "Ritardo del logo (frazione della durata; 0,017 = 1 fotogramma a 60)"},
        "ingressoLogo": {"type": "number", "default": 420, "min": 0, "max": 1200, "step": 10, "unit": "px", "label": "Scivolamento del logo da sinistra (px)"},
        "coloreScheda": {"type": "color", "default": "#26364a", "label": "Colore della scena"},
        "colorePuntatore": {"type": "color", "default": "#ffb27a", "label": "Colore del puntatore"},
        "color": {"type": "color", "default": "#f4efe6", "label": "Colore del testo"},
        "fontFamily": FONT, "fontSize": fsize(150)})
    els = [
      {"id": "scheda", "type": "shape", "parent": "frame", "style": {"position": "absolute", "left": "160px", "top": "700px", "width": "760px", "height": "520px", "borderRadius": "48px", "background": P("coloreScheda"), "border": "4px solid rgba(255,255,255,0.25)", "boxSizing": "border-box"}},
      {"id": "puntatore", "type": "shape", "parent": "frame", "style": {"position": "absolute", "left": "640px", "top": "1000px", "width": "76px", "height": "76px", "borderRadius": "50%", "background": P("colorePuntatore"), "boxShadow": "0 0 0 14px rgba(255,178,122,0.3)"}},
      {"id": "logo", "type": "text", "parent": "frame", "text": P("text"), "style": {"position": "absolute", "left": "0px", "right": "0px", "top": "380px", "textAlign": "center", "fontFamily": P("fontFamily"), "fontSize": px("fontSize"), "color": P("color")}},
    ]
    tracks = []
    for el in ["scheda", "puntatore"]:
        tracks += [tr(el, "translate", [(0, [0, 0], None), (1, [P("spostamentoX"), 0], E)], "px"),
                   tr(el, "rotate", [(0, 0, None), (1, P("rotazione"), E)], "deg"),
                   tr(el, "scale", [(0, 1, None), (1, P("scalaFinale"), E)])]
    S = P("sfasamentoLogo")
    tracks += [tr("logo", "translate", [(0, [P("ingressoLogo", scale=-1), 0], None), (S, [P("ingressoLogo", scale=-1), 0], None), (1, [P("spostamentoX"), 0], E)], "px"),
               tr("logo", "rotate", [(0, 0, None), (S, 0, None), (1, P("rotazione"), E)], "deg"),
               tr("logo", "scale", [(0, 1, None), (S, 1, None), (1, P("scalaFinale"), E)]),
               tr("logo", "opacity", [(0, 0, None), (S, 0, None), (0.3, 1, "power2.out"), (1, 1, None)])]
    chk = [
      {"frame": 0, "element": "scheda", "property": "scale", "equals": 1},
      {"frame": "end", "element": "scheda", "property": "scale", "equals": 0.82, "when": {"scalaFinale": 0.82}},
      {"frame": "end", "element": "puntatore", "property": "rotate", "equals": 6, "when": {"rotazione": 6}},
      {"frame": 0, "element": "logo", "property": "translate", "equals": [-420, 0], "when": {"ingressoLogo": 420}},
      {"frame": "end", "element": "logo", "property": "translate", "equals": [90, 0], "when": {"spostamentoX": 90}},
      {"frame": 0, "element": "logo", "property": "opacity", "equals": 0}]
    spec = base("motion-165", "oggetti-agganciati-keyframe-copiati", "Oggetti agganciati alla camera copiando i keyframe", "flusso-di-lavoro",
      "I keyframe di posizione e rotazione del cam control (camera che arretra e si inclina) vengono copiati sul puntatore e sul logo: tutti e tre i livelli si muovono con la stessa curva e restano agganciati alla scena. Il logo parte un fotogramma dopo (keyframe sfalsati) e scivola da sinistra. Equivale a incollare gli stessi keyframe di Position e Rotation su più livelli.",
      pr, els, tracks, {"initial": "Scena, puntatore e logo fermi; il logo è fuori a sinistra e invisibile.", "final": "Scena e puntatore ridotti e ruotati; il logo allineato alla stessa trasformazione."},
      ["Il 3D di After Effects non è modellato: l'arretramento della camera è una scala e l'inclinazione una rotazione 2D. Il null parent è sostituito dalla copia degli stessi keyframe sui tre livelli, come nel tutorial.",
       "Valori stimati (non dati nel digest): scala finale 0,82, rotazione 6°, spostamento 90 px, scivolamento del logo 420 px. Dato dal digest: sfasamento del logo di 1 fotogramma (0,017 della durata a 60 fotogrammi: cambiando la durata va riscalato).",
       "Il puntatore non è un cursore di sistema: è un cerchio con alone."],
      ["easing-curves"], chk, dur=60)
    return spec, {"camera-lenta": {"durationInFrames": 90, "easing": "power4.out", "rotazione": -10, "scalaFinale": 0.7}, "logo-lontano": {"ingressoLogo": 700, "sfasamentoLogo": 0.05, "text": "BRAND"}}

# ---------- 166
def s166():
    pr = common("sine.inOut", ["sine.inOut", "power2.inOut", "expo.out"]); pr.update({
        "velocita1": {"type": "number", "default": 25, "min": -200, "max": 200, "step": 1, "label": "Quadrato: moltiplicatore time*N (gradi al secondo)"},
        "velocita2": {"type": "number", "default": -50, "min": -200, "max": 200, "step": 1, "label": "Barra: time*N (segno meno = direzione inversa)"},
        "velocita3": {"type": "number", "default": 55, "min": -200, "max": 200, "step": 1, "label": "Croce: time*N"},
        "ampiezza": {"type": "number", "default": 180, "min": 0, "max": 450, "step": 5, "unit": "px", "label": "Ampiezza del movimento in loop (px)"},
        "colore1": {"type": "color", "default": "#ffb27a", "label": "Colore quadrato"},
        "colore2": {"type": "color", "default": "#4ecdc4", "label": "Colore barra"},
        "colore3": {"type": "color", "default": "#f4efe6", "label": "Colore croce"}})
    def abs_(top, w, h, color, extra=None):
        s = {"position": "absolute", "left": "0px", "right": "0px", "top": f"{top}px", "margin": "0 auto", "width": f"{w}px", "height": f"{h}px", "background": color}
        if extra: s.update(extra)
        return s
    els = [
      {"id": "quadrato", "type": "shape", "parent": "frame", "style": abs_(430, 220, 220, P("colore1"), {"borderRadius": "20px"})},
      {"id": "barra", "type": "shape", "parent": "frame", "style": abs_(930, 380, 90, P("colore2"), {"borderRadius": "20px"})},
      {"id": "croce", "type": "group", "parent": "frame", "style": {"position": "absolute", "left": "0px", "right": "0px", "top": "1250px", "margin": "0 auto", "width": "300px", "height": "300px"}},
      {"id": "croceH", "type": "shape", "parent": "croce", "style": {"position": "absolute", "left": "0px", "top": "105px", "width": "300px", "height": "90px", "borderRadius": "16px", "background": P("colore3")}},
      {"id": "croceV", "type": "shape", "parent": "croce", "style": {"position": "absolute", "left": "105px", "top": "0px", "width": "90px", "height": "300px", "borderRadius": "16px", "background": P("colore3")}},
    ]
    tracks = []
    for el in ["quadrato", "barra", "croce"]:
        kf = [(k / 6, [P("ampiezza", scale=(-1 if k % 2 == 0 else 1)), 0], None if k == 0 else E) for k in range(7)]
        tracks.append(tr(el, "translate", kf, "px"))
    for el, v in [("quadrato", "velocita1"), ("barra", "velocita2"), ("croce", "velocita3")]:
        tracks.append(tr(el, "rotate", [(0, 0, None), (1, P(v, scale=3), "linear")], "deg"))
    chk = [{"frame": 0, "element": "quadrato", "property": "translate", "equals": [-180, 0], "when": {"ampiezza": 180}},
           {"frame": "end", "element": "quadrato", "property": "translate", "equals": [-180, 0], "when": {"ampiezza": 180}},
           {"frame": 0, "element": "barra", "property": "rotate", "equals": 0},
           {"frame": "end", "element": "quadrato", "property": "rotate", "equals": 75, "when": {"velocita1": 25, "durationInFrames": 90}},
           {"frame": "end", "element": "barra", "property": "rotate", "equals": -150, "when": {"velocita2": -50, "durationInFrames": 90}}]
    spec = base("motion-166", "espressioni-loop-tempo", "Espressioni loopOut e time", "effetto",
      "Tre forme ruotano di continuo con time*N (ogni forma ha il suo moltiplicatore, il segno meno inverte la direzione) mentre il movimento di posizione si ripete con loopOut(): bastano due keyframe e l'espressione, senza keyframe aggiuntivi. Qui il loop è espanso in tratte identiche e la rotazione lineare è la retta gradi = N × secondi.",
      pr, els, tracks, {"initial": "Forme a sinistra, non ruotate.", "final": "Forme tornate a sinistra dopo 3 cicli di posizione, ruotate di N × 3 gradi."},
      ["Le espressioni non esistono nel motore: loopOut(cycle) è espanso in 3 cicli fissi A→B→A (la durata di default è 90 fotogrammi = 3 s, un ciclo ogni 30 fotogrammi); time*N è una rotazione lineare di N × 3 gradi sull'intera durata, quindi cambiando durationInFrames la velocità reale cambia (N × durata/30 gradi in totale).",
       "Moltiplicatori dal digest: 25 (time*25) e gli esempi 50, 10, 45, 22, 55 (croce). Qui: 25, -50, 55. Il movimento in loop (ampiezza 180 px, sine.inOut) è stimato.",
       "Le forme (quadrato, barra, croce) sono dimostrative: nel tutorial sono le forme di una grafica."],
      ["easing-curves"], chk, dur=90)
    return spec, {"veloci": {"velocita1": 90, "velocita2": -120, "velocita3": 180}, "ampio": {"ampiezza": 300, "easing": "power2.inOut", "durationInFrames": 120}}

# ---------- 167
def s167():
    pr = common("expo.out", ["expo.out", "power4.out", "power2.inOut"]); pr.update({
        "immagine": {"type": "string", "default": "", "label": "Miniatura: file o URL (vuoto = gradiente)"},
        "larghezzaCornice": {"type": "number", "default": 760, "min": 200, "max": 1000, "step": 10, "unit": "px", "label": "Larghezza del frame (px)"},
        "altezza": {"type": "number", "default": 560, "min": 200, "max": 1200, "step": 10, "unit": "px", "label": "Altezza finale del frame (px)"},
        "altezzaIniziale": {"type": "number", "default": 160, "min": 20, "max": 600, "step": 10, "unit": "px", "label": "Altezza schiacciata del frame (px)"},
        "scalaYIniziale": {"type": "number", "default": 0.18, "min": 0.02, "max": 1, "step": 0.01, "label": "Scala Y iniziale della miniatura (altezza interna schiacciata / 480)"},
        "coloreCornice": {"type": "color", "default": "#26364a", "label": "Colore del frame"}})
    els = [
      {"id": "cornice", "type": "shape", "parent": "frame", "style": {**CENTER, "width": px("larghezzaCornice"), "height": px("altezzaIniziale"), "borderRadius": "56px", "background": P("coloreCornice"), "border": "4px solid rgba(255,255,255,0.25)", "boxSizing": "border-box", "boxShadow": "0 24px 48px rgba(0,0,0,0.45)"}},
      {"id": "miniatura", "type": "image", "parent": "frame", "style": {**CENTER, "width": "680px", "height": "480px", "borderRadius": "32px",
         "backgroundImage": {"param": "immagine", "fallback": "linear-gradient(135deg, #d97757 0%, #6c3b8f 55%, #1f6f8b 100%)", "url": True}}},
    ]
    tracks = [tr("cornice", "height", [(0, P("altezzaIniziale"), None), (1, P("altezza"), E)], "px"),
              tr("miniatura", "scale", [(0, [1, P("scalaYIniziale")], None), (1, [1, 1], E)]),
              tr("miniatura", "opacity", [(0, 0, None), (0.35, 1, "power2.out"), (1, 1, None)])]
    chk = [{"frame": 0, "element": "miniatura", "property": "opacity", "equals": 0},
           {"frame": 0, "element": "cornice", "property": "height", "equals": 160, "when": {"altezzaIniziale": 160}},
           {"frame": "end", "element": "cornice", "property": "height", "equals": 560, "when": {"altezza": 560}},
           {"frame": "end", "element": "miniatura", "property": "scale", "equals": [1, 1]},
           {"frame": "end", "element": "miniatura", "property": "opacity", "equals": 1}]
    spec = base("motion-167", "miniatura-sincronizzata-frame", "Miniatura sincronizzata al frame", "ui",
      "La miniatura cambia scala in Y con gli stessi tempi e la stessa curva del frame che si schiaccia e si apre, e compare con opacità da 0: il contenuto segue il contenitore invece di restare fermo. Equivale a keyframe di Scale (proporzioni sbloccate) allineati a quelli del frame.",
      pr, els, tracks, {"initial": "Frame schiacciato, miniatura compressa in Y e invisibile.", "final": "Frame aperto, miniatura a scala 1 e opaca."},
      ["Il motion blur del comp (valori non dati nel digest) non è modellato.",
       "Stimati: altezza schiacciata 160 px e scala Y iniziale 0,18 (circa 80 px di contenuto su 480: tenerli coerenti se si cambia altezza); frame 760x560, miniatura 680x480.",
       "Dato dal digest: opacità iniziale 0%. Senza il parametro immagine si vede un gradiente."],
      ["easing-curves"], chk, dur=36)
    return spec, {"lento": {"durationInFrames": 60, "easing": "power2.inOut"}, "frame-alto": {"altezza": 760, "altezzaIniziale": 240, "scalaYIniziale": 0.33}}

# ---------- 168
def split_quad(p0, c, p2, parts):
    def pt(t): return [(1-t)**2*p0[i] + 2*(1-t)*t*c[i] + t*t*p2[i] for i in range(2)]
    def tan(t): return [2*(1-t)*(c[i]-p0[i]) + 2*t*(p2[i]-c[i]) for i in range(2)]
    out = []
    for k in range(parts):
        a, b = k/parts, (k+1)/parts
        A, B, Ta = pt(a), pt(b), tan(a)
        out.append((A, [A[i] + Ta[i]*(b-a)/2 for i in range(2)], B))
    return out
def s168():
    pr = common("power2.inOut", ["power2.inOut", "expo.out", "power3.inOut"]); pr.update({
        "spessore": {"type": "number", "default": 36, "min": 6, "max": 80, "step": 1, "unit": "px", "label": "Spessore massimo del tratto (px)"},
        "colore": {"type": "color", "default": "#ffb27a", "label": "Colore della freccia"},
        "dimensione": {"type": "number", "default": 760, "min": 200, "max": 1000, "step": 10, "unit": "px", "label": "Dimensione (px)"}})
    p0, c, p2 = [70, 500], [90, 110], [480, 130]
    segs = split_quad(p0, c, p2, 4)
    ratios = [0.25, 0.5, 0.75, 1.0]
    els = [{"id": "svg", "type": "svg", "parent": "frame", "attrs": {"viewBox": "0 0 600 600"}, "style": {**CENTER, "width": px("dimensione"), "height": px("dimensione")}}]
    f = lambda v: f"{v:.2f}"
    for i, (A, C, B) in enumerate(segs):
        els.append({"id": f"tratto{i+1}", "type": "path", "parent": "svg", "attrs": {"d": f"M {f(A[0])} {f(A[1])} Q {f(C[0])} {f(C[1])} {f(B[0])} {f(B[1])}", "fill": "none", "stroke": P("colore"), "strokeWidth": P("spessore", scale=ratios[i]), "strokeLinecap": "round", "strokeLinejoin": "round"}})
    tan = [p2[0]-c[0], p2[1]-c[1]]; L = math.hypot(*tan); u = [tan[0]/L, tan[1]/L]
    def arm(sign):
        a = math.radians(32*sign); ux, uy = -u[0], -u[1]
        return [p2[0] + 130*(ux*math.cos(a) - uy*math.sin(a)), p2[1] + 130*(ux*math.sin(a) + uy*math.cos(a))]
    a1, a2 = arm(1), arm(-1)
    els.append({"id": "punta", "type": "path", "parent": "svg", "attrs": {"d": f"M {f(a1[0])} {f(a1[1])} L {f(p2[0])} {f(p2[1])} L {f(a2[0])} {f(a2[1])}", "fill": "none", "stroke": P("colore"), "strokeWidth": P("spessore"), "strokeLinecap": "round", "strokeLinejoin": "round"}})
    tracks = []
    w = 0.8 / 5
    for i, n in enumerate([f"tratto{i+1}" for i in range(4)] + ["punta"]):
        a, b = i*w, (i+1)*w
        kf = [(0, [0, 0], None)]
        if a > 0: kf.append((round(a, 4), [0, 0], None))
        kf.append((round(b, 4), [0, 1], E))
        kf.append((1, [0, 1], None))
        tracks.append(tr(n, "trim", kf))
    chk = [{"frame": 0, "element": "tratto1", "property": "trim", "equals": [0, 0]},
           {"frame": "end", "element": "tratto1", "property": "trim", "equals": [0, 1]},
           {"frame": "end", "element": "punta", "property": "trim", "equals": [0, 1]}]
    spec = base("motion-168", "pen-arrow-shape", "Freccia a penna con taper", "forma",
      "Freccia ad arco disegnata come tracciato aperto con Pen tool: line cap e join rotondi per la punta e Taper al 100% che assottiglia il tratto verso l'inizio, come disegnata a mano. Il disegno avviene a scatti sequenziali con Trim Paths.",
      pr, els, tracks, {"initial": "Nessun tratto visibile.", "final": "Freccia completa: coda sottile che si ingrossa verso la punta, estremità rotonde."},
      ["Il Taper non esiste nel motore: è approssimato dividendo la curva in 4 tratti con spessori 25%, 50%, 75%, 100% dello spessore massimo; con i cap rotondi il raccordo è morbido ma a gradini (non è un vero taper continuo). Il taper è sempre al 100% (dato dal digest).",
       "La curva (quadratica) e la lunghezza della punta (130 px su 600) sono stimate; l'accorciamento dopo il disegno non è modellato.",
       "Il disegno animato (Trim Paths) è aggiunto per mostrare la forma: nel tutorial la freccia è statica."],
      ["easing-curves"], chk, dur=60)
    return spec, {"sottile": {"spessore": 20, "colore": "#4ecdc4"}, "veloce": {"durationInFrames": 30, "easing": "expo.out", "spessore": 56}}

# ---------- 169
def s169():
    pr = common("power2.inOut", ["power2.inOut", "power3.inOut", "expo.out"]); pr.update({
        "larghezza": {"type": "number", "default": 760, "min": 200, "max": 1000, "step": 10, "unit": "px", "label": "Larghezza della cornice (px)"},
        "altezza": {"type": "number", "default": 420, "min": 100, "max": 1200, "step": 10, "unit": "px", "label": "Altezza della cornice (px)"},
        "spessore": {"type": "number", "default": 10, "min": 2, "max": 40, "step": 1, "unit": "px", "label": "Spessore del bordo (px)"},
        "coloreCornice": {"type": "color", "default": "#4ecdc4", "label": "Colore della cornice"},
        "colorePenna": {"type": "color", "default": "#f4efe6", "label": "Colore della penna"},
        "inclinazione": {"type": "number", "default": 14, "min": -60, "max": 60, "step": 1, "unit": "deg", "label": "Oscillazione della penna (gradi)"},
        "uscitaPenna": {"type": "number", "default": 640, "min": 0, "max": 1400, "step": 10, "unit": "px", "label": "Distanza di uscita della penna (px)"}})
    els = [
      {"id": "cornice", "type": "shape", "parent": "frame", "style": {**CENTER, "width": "0px", "height": "0px", "borderRadius": "36px", "borderStyle": "solid", "borderWidth": px("spessore"), "borderColor": P("coloreCornice"), "boxSizing": "border-box"}},
      {"id": "penna", "type": "svg", "parent": "frame", "attrs": {"viewBox": "0 0 220 220"}, "style": {**CENTER, "width": "220px", "height": "220px"}},
      {"id": "corpo", "type": "path", "parent": "penna", "attrs": {"d": "M 110 110 L 192 28", "fill": "none", "stroke": P("colorePenna"), "strokeWidth": 28, "strokeLinecap": "round"}},
      {"id": "punta", "type": "path", "parent": "penna", "attrs": {"d": "M 110 110 L 126 94", "fill": "none", "stroke": P("coloreCornice"), "strokeWidth": 28, "strokeLinecap": "round"}},
    ]
    W, H = P("larghezza"), P("altezza")
    t0, t1 = 0.08, 0.72
    mW = P("larghezza", scale=-0.5)
    tracks = [
      tr("cornice", "opacity", [(0, 0, None), (t0, 0, None), (t0 + 0.02, 1, "power2.out"), (1, 1, None)]),
      tr("cornice", "width", [(0, 0, None), (t0, 0, None), (t1, W, E), (1, W, None)], "px"),
      tr("cornice", "height", [(0, 0, None), (t0, 0, None), (t1, H, E), (1, H, None)], "px"),
      tr("cornice", "translate", [(0, [mW, 0], None), (t0, [mW, 0], None), (t1, [0, 0], E), (1, [0, 0], None)], "px"),
      tr("penna", "translate", [(0, [mW, 0], None), (t0, [mW, 0], None), (t1, [P("larghezza", scale=0.5), P("altezza", scale=0.5)], E),
                                (1, [P("uscitaPenna"), P("altezza", scale=0.5)], "power3.in")], "px"),
      tr("penna", "rotate", [(0, 0, None), (t0, 0, None), (0.4, P("inclinazione", scale=-1), "power2.out"), (t1, 0, "power2.inOut"), (1, P("inclinazione"), "power3.in")], "deg"),
      tr("penna", "opacity", [(0, 0, None), (t0, 0, None), (t0 + 0.04, 1, "power2.out"), (0.9, 1, None), (1, 0, "power3.in")]),
    ]
    chk = [{"frame": 0, "element": "cornice", "property": "width", "equals": 0},
           {"frame": 0, "element": "cornice", "property": "opacity", "equals": 0},
           {"frame": "end", "element": "cornice", "property": "width", "equals": 760, "when": {"larghezza": 760}},
           {"frame": "end", "element": "cornice", "property": "height", "equals": 420, "when": {"altezza": 420}},
           {"frame": "end", "element": "penna", "property": "opacity", "equals": 0}]
    spec = base("motion-169", "pen-tip-draws-frame", "Penna che disegna una cornice", "forma",
      "Una penna, guidata da un null con posizione e rotazione, attraversa lo schermo mentre il rettangolo si allarga in X e in Y sotto la sua punta: il bordo sinistro resta fermo e la punta segue l'angolo in basso a destra. Mid-graph: arrivo con coda lunga e uscita veloce.",
      pr, els, tracks, {"initial": "Cornice di dimensione 0 (invisibile), penna ferma sul lato sinistro.", "final": "Cornice completa; la penna è uscita a destra ed è invisibile."},
      ["Il null parent è sostituito dagli stessi keyframe sulla penna; il perno di rotazione è la punta (al centro dell'SVG della penna).",
       "Dato dal digest: Constrain Proportions disattivato (larghezza e altezza animate separatamente), altezza iniziale 0. Valori stimati: cornice 760x420, oscillazione 14°, tempi 8% / 72% della durata, uscita della penna di 640 px.",
       "Il bordo sinistro è tenuto fermo compensando la traslazione (la cornice cresce dal centro); il mid-graph è reso con la curva dell'easing."],
      ["easing-curves"], chk, dur=60)
    return spec, {"larga": {"larghezza": 900, "altezza": 300, "coloreCornice": "#ffb27a"}, "lenta": {"durationInFrames": 96, "easing": "power3.inOut", "inclinazione": 24}}

# ---------- 170
def s170():
    pr = common("expo.out", ["expo.out", "power4.out", "power2.inOut"]); pr.update({
        "text": {"type": "string", "default": "New York", "label": "Testo"},
        "staggerFrames": {"type": "integer", "default": 2, "min": 0, "max": 12, "label": "Sfasamento tra lettere (fotogrammi)"},
        "distanzaTesto": {"type": "number", "default": 110, "min": 0, "max": 300, "step": 5, "unit": "%", "label": "Salita delle lettere (% dell'altezza)"},
        "profondita": {"type": "number", "default": 500, "min": 0, "max": 1500, "step": 10, "unit": "px", "label": "Profondità di partenza Z (px)"},
        "angoloX": {"type": "number", "default": 35, "min": -80, "max": 80, "step": 1, "unit": "deg", "label": "Inclinazione X di partenza (gradi)"},
        "caduta": {"type": "number", "default": 420, "min": 0, "max": 1200, "step": 10, "unit": "px", "label": "Spostamento Y di partenza (px)"},
        "prospettiva": {"type": "number", "default": 1400, "min": 400, "max": 4000, "step": 50, "unit": "px", "label": "Prospettiva (px)"},
        "sfasamentoTesto": {"type": "number", "default": 0.12, "min": 0, "max": 0.5, "step": 0.01, "label": "Ritardo del testo rispetto al pin (frazione)"},
        "colorePin": {"type": "color", "default": "#ff5a4d", "label": "Colore del pin"},
        "color": {"type": "color", "default": "#f4efe6", "label": "Colore del testo"},
        "fontFamily": FONT, "fontSize": fsize(150)})
    els = [
      {"id": "pin", "type": "svg", "parent": "frame", "attrs": {"viewBox": "0 0 100 140"}, "style": {"position": "absolute", "left": "0px", "right": "0px", "top": "520px", "margin": "0 auto", "width": "280px", "height": "392px"}},
      {"id": "pinCorpo", "type": "path", "parent": "pin", "attrs": {"d": "M 50 136 C 50 136 8 88 8 50 A 42 42 0 1 1 92 50 C 92 88 50 136 50 136 Z", "fill": P("colorePin")}},
      {"id": "pinForo", "type": "path", "parent": "pin", "attrs": {"d": "M 50 30 A 20 20 0 1 0 50.01 30 Z", "fill": P("background")}},
      {"id": "gruppoTesto", "type": "group", "parent": "frame", "style": {"position": "absolute", "left": "0px", "right": "0px", "top": "1020px", "height": "240px"}},
      {"id": "chars", "type": "text-split", "parent": "gruppoTesto", "split": "chars", "text": P("text"), "style": {"fontFamily": P("fontFamily"), "fontSize": px("fontSize"), "color": P("color")}},
    ]
    S = P("sfasamentoTesto")
    tracks = []
    def copy3d(el, delay):
        hold = lambda v: [(S, v, None)] if delay else []
        tracks.append(tr(el, "translate", [(0, [0, P("caduta", scale=-1)], None)] + hold([0, P("caduta", scale=-1)]) + [(1, [0, 0], E)], "px"))
        tracks.append(tr(el, "translateZ", [(0, P("profondita", scale=-1), None)] + hold(P("profondita", scale=-1)) + [(1, 0, E)], "px"))
        tracks.append(tr(el, "rotateX", [(0, P("angoloX"), None)] + hold(P("angoloX")) + [(1, 0, E)], "deg"))
    copy3d("pin", False); copy3d("gruppoTesto", True)
    tracks.append(tr("pin", "opacity", [(0, 0, None), (0.25, 1, "power2.out"), (1, 1, None)]))
    tracks += [tr("chars", "translate", [(0, [0, P("distanzaTesto")], None), (1, [0, 0], E)], "%", stagger=P("staggerFrames")),
               tr("chars", "opacity", [(0, 0, None), (0.6, 1, "power2.out")], stagger=P("staggerFrames")),
               tr("chars", "blur", [(0, 14, None), (0.8, 0, "power2.out")], "px", stagger=P("staggerFrames"))]
    chk = [{"frame": 0, "element": "pin", "property": "translateZ", "equals": -500, "when": {"profondita": 500}},
           {"frame": 0, "element": "pin", "property": "rotateX", "equals": 35, "when": {"angoloX": 35}},
           {"frame": "end", "element": "pin", "property": "translate", "equals": [0, 0]},
           {"frame": "end", "element": "gruppoTesto", "property": "rotateX", "equals": 0},
           {"frame": 0, "element": "chars", "child": 0, "property": "opacity", "equals": 0},
           {"frame": "end", "element": "chars", "child": "last", "property": "opacity", "equals": 1}]
    spec = base("motion-170", "pin-testo-3d-preset", "Pin e testo 3D con preset di animazione", "3d",
      "Pin e testo vengono portati in 3D con la stessa trasformazione copiata (arrivo dall'alto con profondità e inclinazione che si raddrizza). Sul testo, un preset di ingresso (stile «Smooth Up» di Motion Boost) fa salire le lettere una dopo l'altra con dissolvenza e un velo di sfocatura.",
      pr, els, tracks, {"initial": "Pin lontano, inclinato e trasparente; lettere invisibili e sfocate.", "final": "Pin e testo nella posizione finale, dritti; tutte le lettere visibili e nitide."},
      ["Il preset MB Smooth Up (Motion Boost) è proprietario e non è descritto nel digest: è approssimato con salita + opacità + sfocatura per lettera (stagger 2 fotogrammi), non è una copia fedele.",
       "Il Ctrl+C / Ctrl+V della trasformazione è reso copiando gli stessi keyframe su pin e gruppo del testo (testo ritardato del 12% della durata). La prospettiva è quella del frame.",
       "Valori stimati: profondità 500 px, inclinazione 35°, caduta 420 px, salita delle lettere 110%. Il pin di Motion Essence non è riprodotto: è un tracciato SVG semplice."],
      ["easing-curves"], chk, dur=60)
    spec["elements"][0]["style"]["perspective"] = px("prospettiva")
    return spec, {"profondo": {"profondita": 900, "angoloX": 55, "durationInFrames": 90}, "testo-lungo": {"text": "Los Angeles", "fontSize": 120, "staggerFrames": 3}}

if __name__ == "__main__":
    for fn in [s165, s166, s167, s168, s169, s170]:
        spec, tests = fn(); write(spec, tests); print("ok", spec["slug"])
