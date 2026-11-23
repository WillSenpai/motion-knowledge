import json, os
B = "C:/Users/William Casotto/AI Video Editor/motion-knowledge/library/techniques"
CANVAS = {"width": 1080, "height": 1920, "fps": 30, "aspectRatio": "9:16"}


def P(n, **k): return {"param": n, **k}
def px(n, **k): return {"param": n, "unit": "px", **k}
def par(t, d, label, **k): return {"type": t, "default": d, "label": label, **k}


def font_params(size):
    return {"fontFamily": par("string", "Arial Black", "Font"),
            "fontSize": par("number", size, "Dimensione (px)", min=12, max=900, step=1, unit="px")}


def spec(id_, slug, name, cat, desc, params, elements, tracks, states, constraints, requires, checks):
    return {"$schema": "../../../schema/motionspec.schema.json", "schemaVersion": "1.0", "id": id_, "slug": slug, "name": name,
            "category": cat, "version": "1.0.0", "description": desc, "canvas": CANVAS, "duration": {"param": "durationInFrames"},
            "parameters": params, "elements": elements, "tracks": tracks, "states": states, "constraints": constraints,
            "requires": requires, "validation": {"checks": checks}}


def write(slug, s, tests):
    d = f"{B}/{slug}"
    os.makedirs(d + "/tests", exist_ok=True)
    json.dump(s, open(d + "/motion-spec.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)
    for n, v in tests.items():
        json.dump(v, open(f"{d}/tests/{n}.params.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)


dur = lambda d: par("integer", d, "Durata (fotogrammi)", min=8, max=900)
bg = lambda c="#0b0909": par("color", c, "Sfondo")
ease = lambda d, sug, label="Easing": par("easing", d, label, suggested=sug)
FRAME = {"id": "frame", "type": "frame", "style": {"background": P("background")}}

# ---------- 177 apertura-cc-jaws
p = {"text": par("string", "APERTURA", "Testo della scena"), "durationInFrames": dur(36),
     "orientamento": par("enum", "orizzontale", "Direzione di apertura (orizzontale = dai lati, verticale = dall'alto e dal basso)", options=["orizzontale", "verticale"]),
     "easing": ease("power2.inOut", ["power2.inOut", "power3.inOut", "expo.out"], "Easing dell'apertura"),
     "coloreScena": par("color", "#d94a2b", "Colore della scena che si apre"), "color": par("color", "#f4efe6", "Colore del testo"),
     **font_params(160), "background": bg()}
els = [FRAME,
       {"id": "scena", "type": "group", "parent": "frame"},
       {"id": "scenaFondo", "type": "shape", "parent": "scena", "style": {"position": "absolute", "left": "0px", "top": "0px", "width": "100%", "height": "100%", "background": P("coloreScena"), "zIndex": -1}},
       {"id": "scenaTesto", "type": "text", "parent": "scena", "text": P("text"), "style": {"fontFamily": P("fontFamily"), "fontSize": px("fontSize"), "color": P("color"), "textAlign": "center"}}]
chiuso = {"param": "orientamento", "map": {"orizzontale": [0, 50, 0, 50], "verticale": [50, 0, 50, 0]}}
tr = [{"element": "scena", "property": "clip", "keyframes": [{"t": 0, "value": chiuso}, {"t": 1, "value": [0, 0, 0, 0], "easing": P("easing")}]}]
ck = [{"frame": 0, "element": "scena", "property": "clip", "equals": [0, 50, 0, 50], "when": {"orientamento": "orizzontale"}},
      {"frame": 0, "element": "scena", "property": "clip", "equals": [50, 0, 50, 0], "when": {"orientamento": "verticale"}},
      {"frame": "end", "element": "scena", "property": "clip", "equals": [0, 0, 0, 0]}]
s = spec("motion-177", "apertura-cc-jaws", "Apertura a sipario (CC Jaws)", "transizione",
         "La scena è chiusa in una fessura al centro e si apre fino a coprire il quadro: CC Jaws con altezza che cresce da 0% e direzione 90 (apertura dai lati, come un sipario). Implementata con un ritaglio rettangolare animato (clip) sul gruppo della scena; la direzione può essere orizzontale o verticale.",
         p, els, tr, {"initial": "Scena invisibile: ritaglio di larghezza zero al centro (sul fondo scuro).", "final": "Scena aperta a tutto quadro."},
         ["CC Jaws ha denti (Overlap, Shape) e un bordo: qui è un ritaglio rettangolare netto, senza dentellatura.",
          "Nel tutorial l'apertura parte da 0%, si sposta avanti nel tempo e si apre «lentamente»: durata di 36 fotogrammi ed easing power2.inOut sono stimati.",
          "Direzione 90 (apertura dai lati) = parametro orientamento «orizzontale»; «verticale» è una variante non citata nel tutorial."],
         ["easing-curves", "masking"], ck)
write("apertura-cc-jaws", s, {"verticale": {"orientamento": "verticale"}, "lenta": {"durationInFrames": 72, "easing": "expo.out"}})

# ---------- 178 wave-warp-sfondo
p = {"durationInFrames": dur(60),
     "coloreScuro": par("color", "#146b36", "Verde scuro delle fasce"), "coloreChiaro": par("color", "#6fe08f", "Verde chiaro delle fasce"),
     "periodo": par("number", 260, "Passo delle fasce (px)", min=60, max=600, step=10),
     "ampiezzaIniziale": par("number", 40, "Ampiezza dell'onda all'inizio (px)", min=0, max=400, step=5),
     "ampiezza": par("number", 130, "Ampiezza dell'onda alla fine (px)", min=0, max=400, step=5),
     "frequenzaIniziale": par("number", 0.004, "Frequenza dell'onda all'inizio", min=0.0005, max=0.03, step=0.0005),
     "frequenzaFinale": par("number", 0.008, "Frequenza dell'onda alla fine (più alta = onde più strette)", min=0.0005, max=0.03, step=0.0005),
     "rimanente": par("number", 0, "Parte alta del quadro ancora vuota alla fine (% dell'altezza; 0 = sfondo a tutto quadro)", min=0, max=90, step=1),
     "easing": ease("power2.inOut", ["power2.inOut", "power3.inOut", "sine.inOut"], "Easing del ritaglio e dell'onda"),
     "background": bg("#041a0d")}
els = [FRAME,
       {"id": "fx", "type": "filter", "parent": "frame", "attrs": {"tipo": "displace"}},
       {"id": "riquadro", "type": "group", "parent": "frame"},
       {"id": "fondoOnda", "type": "shape", "parent": "riquadro", "style": {
           "position": "absolute", "left": "-100px", "top": "-100px", "width": "1280px", "height": "2120px",
           "background": {"template": "repeating-linear-gradient(180deg, {coloreChiaro} 0px, {coloreScuro} {periodo|px}, {coloreChiaro} {periodo|px})"},
           "filter": "url(#fx)"}}]
tr = [{"element": "fx", "property": "displaceScale", "keyframes": [{"t": 0, "value": P("ampiezzaIniziale")}, {"t": 1, "value": P("ampiezza"), "easing": P("easing")}]},
      {"element": "fx", "property": "baseFrequency", "keyframes": [{"t": 0, "value": P("frequenzaIniziale")}, {"t": 1, "value": P("frequenzaFinale"), "easing": P("easing")}]},
      {"element": "fx", "property": "seed", "keyframes": [{"t": 0, "value": 3}, {"t": 1, "value": 3}]},
      {"element": "riquadro", "property": "clip", "keyframes": [{"t": 0, "value": [100, 0, 0, 0]}, {"t": 1, "value": [P("rimanente"), 0, 0, 0], "easing": P("easing")}]}]
ck = [{"frame": 0, "element": "fx", "property": "displaceScale", "equals": 40, "when": {"ampiezzaIniziale": 40}},
      {"frame": "end", "element": "fx", "property": "displaceScale", "equals": 130, "when": {"ampiezza": 130}},
      {"frame": 0, "element": "riquadro", "property": "clip", "equals": [100, 0, 0, 0]},
      {"frame": "end", "element": "riquadro", "property": "clip", "equals": [0, 0, 0, 0], "when": {"rimanente": 0}}]
s = spec("motion-178", "wave-warp-sfondo", "Sfondo con Wave Warp", "effetto",
         "Sfondo verde a fasce che si deforma in onde sempre più ampie, mentre un ritaglio rettangolare (la maschera del tutorial) lo scopre dal basso: Wave Warp su un solid verde con maschera. L'onda è un filtro di spostamento (feTurbulence + feDisplacementMap) la cui ampiezza e frequenza crescono nel tempo.",
         p, els, tr, {"initial": "Quadro scuro: il ritaglio è chiuso (100% dall'alto).", "final": "Sfondo a fasce verdi ondulate a tutto quadro (con «rimanente» = 0)."},
         ["Wave Warp è un'onda sinusoidale con velocità propria: qui è una deformazione da rumore frattale, che a bassa frequenza dà ondulazioni morbide ma non un'onda regolare. Approssimazione dichiarata.",
          "Wave speed 4 (valore del tutorial) non è modellato: il moto nasce dall'aumento graduale di ampiezza e frequenza (seed fisso 3). Le fasce orizzontali servono a rendere visibile la deformazione.",
          "La maschera rettangolare con i due punti trascinati verso il basso è resa come ritaglio che sale dal basso (clip). Durata, ampiezza (40 → 130 px), frequenza e colori sono stimati."],
         ["easing-curves", "masking"], ck)
write("wave-warp-sfondo", s, {"onde-larghe": {"ampiezza": 260, "frequenzaFinale": 0.004, "periodo": 400}, "verde-brillante": {"coloreScuro": "#0c8f43", "coloreChiaro": "#b6f5a8"}})

# ---------- 179 solido-bianco-3d-testo
p = {"text": par("string", "SCENA", "Testo della scena sotto il solid"), "testoNero": par("string", "SOLID", "Testo nero che attraversa il solid"),
     "durationInFrames": dur(60),
     "prospettiva": par("number", 1200, "Prospettiva della camera (px)", min=300, max=4000, step=50, unit="px"),
     "rotazioneY": par("number", 25, "Rotazione Y iniziale del solid e del testo (°)", min=-80, max=80, step=1),
     "rotazioneFinaleY": par("number", 10, "Rotazione Y finale (°)", min=-80, max=80, step=1),
     "rotazioneX": par("number", -6, "Rotazione X del solid e del testo (°)", min=-80, max=80, step=1),
     "zSolido": par("number", 400, "Distanza Z del solid dalla scena, verso la camera (px)", min=0, max=1000, step=10),
     "zTestoInizio": par("number", 600, "Z iniziale del testo nero (px, davanti al solid)", min=-1000, max=1000, step=10),
     "zTestoFine": par("number", -600, "Z finale del testo nero (px, oltre il solid)", min=-2000, max=1000, step=10),
     "scalaTesto": par("number", 30, "Scala del testo nero (%)", min=5, max=300, step=1),
     "dimensioneNero": par("number", 520, "Corpo del testo nero prima della scala (px)", min=40, max=1500, step=10, unit="px"),
     "easing": ease("power2.inOut", ["power2.inOut", "power3.inOut", "expo.out"], "Easing del movimento"),
     "coloreSolido": par("color", "#ffffff", "Colore del solid"), "coloreNero": par("color", "#000000", "Colore del testo che attraversa"),
     "color": par("color", "#f4efe6", "Colore del testo della scena"), **font_params(170), "background": bg("#1c3a5e")}
els = [{"id": "frame", "type": "frame", "style": {"background": P("background"), "perspective": px("prospettiva")}},
       {"id": "scena", "type": "group", "parent": "frame"},
       {"id": "testoScena", "type": "text", "parent": "scena", "text": P("text"), "style": {"position": "absolute", "left": "0px", "width": "100%", "top": "50%", "marginTop": "-0.55em", "fontFamily": P("fontFamily"), "fontSize": px("fontSize"), "color": P("color"), "textAlign": "center"}},
       {"id": "solido", "type": "shape", "parent": "scena", "style": {"position": "absolute", "left": "-110px", "top": "-140px", "width": "1300px", "height": "2200px", "background": P("coloreSolido")}},
       {"id": "testoNero", "type": "text", "parent": "scena", "text": P("testoNero"), "style": {"position": "absolute", "left": "0px", "width": "100%", "top": "50%", "marginTop": "-0.55em", "fontFamily": P("fontFamily"), "fontSize": px("dimensioneNero"), "color": P("coloreNero"), "textAlign": "center"}}]
sc = P("scalaTesto", scale=0.01)
tr = [
    {"element": "solido", "property": "translateZ", "unit": "px", "keyframes": [{"t": 0, "value": P("zSolido")}, {"t": 1, "value": P("zSolido")}]},
    {"element": "solido", "property": "rotateY", "unit": "deg", "keyframes": [{"t": 0, "value": P("rotazioneY")}, {"t": 1, "value": P("rotazioneFinaleY"), "easing": P("easing")}]},
    {"element": "solido", "property": "rotateX", "unit": "deg", "keyframes": [{"t": 0, "value": P("rotazioneX")}, {"t": 1, "value": P("rotazioneX")}]},
    {"element": "solido", "property": "opacity", "keyframes": [{"t": 0, "value": 1}, {"t": 0.35, "value": 1}, {"t": 0.9, "value": 0, "easing": "power2.inOut"}]},
    {"element": "testoNero", "property": "translateZ", "unit": "px", "keyframes": [{"t": 0, "value": P("zTestoInizio")}, {"t": 1, "value": P("zTestoFine"), "easing": P("easing")}]},
    {"element": "testoNero", "property": "rotateY", "unit": "deg", "keyframes": [{"t": 0, "value": P("rotazioneY")}, {"t": 1, "value": P("rotazioneFinaleY"), "easing": P("easing")}]},
    {"element": "testoNero", "property": "rotateX", "unit": "deg", "keyframes": [{"t": 0, "value": P("rotazioneX")}, {"t": 1, "value": P("rotazioneX")}]},
    {"element": "testoNero", "property": "scale", "keyframes": [{"t": 0, "value": sc}, {"t": 1, "value": sc}]},
    {"element": "testoNero", "property": "opacity", "keyframes": [{"t": 0, "value": 0}, {"t": 0.2, "value": 1, "easing": "power2.out"}, {"t": 0.6, "value": 1}, {"t": 1, "value": 0, "easing": "power3.in"}]}]
ck = [{"frame": 0, "element": "solido", "property": "opacity", "equals": 1}, {"frame": "end", "element": "solido", "property": "opacity", "equals": 0},
      {"frame": 0, "element": "testoNero", "property": "opacity", "equals": 0}, {"frame": "end", "element": "testoNero", "property": "opacity", "equals": 0},
      {"frame": 0, "element": "solido", "property": "translateZ", "equals": 400, "when": {"zSolido": 400}},
      {"frame": 0, "element": "testoNero", "property": "scale", "equals": 0.3, "when": {"scalaTesto": 30}},
      {"frame": 0, "element": "testoNero", "property": "translateZ", "equals": 600, "when": {"zTestoInizio": 600}},
      {"frame": "end", "element": "testoNero", "property": "translateZ", "equals": -600, "when": {"zTestoFine": -600}}]
s = spec("motion-179", "solido-bianco-3d-testo", "Solido bianco 3D con testo nero", "3d",
         "Un solid bianco 3D, ruotato e vicino alla camera, copre la scena e sfuma, mentre un testo nero 3D (scala 30) lo attraversa allontanandosi in profondità con opacità e movimento. Prospettiva CSS sul quadro, rotateX/rotateY e translateZ sugli elementi del gruppo 3D.",
         p, els, tr, {"initial": "Solid bianco opaco davanti alla scena; il testo nero non è ancora visibile.", "final": "Solid dissolto: resta visibile la scena; il testo nero è già svanito in lontananza."},
         ["Il null duplicato e parentato del tutorial è sostituito da un'unica animazione di translateZ del testo (zTestoInizio → zTestoFine).",
          "Scala 30 (valore del tutorial) è letta come 30%: il testo nero ha corpo 520 px prima della scala, quindi circa 156 px. Rotazioni (25° → 10° su Y, -6° su X), distanze Z, tempi di dissolvenza e durata sono stimati.",
          "I due testi sono centrati in assoluto (non nel flex del gruppo, dove si disporrebbero in fila). Il solid è un rettangolo di 1300×2200 px che copre il quadro anche dopo rotazione e prospettiva. Z e rotazione vanno tenute in equilibrio (Z maggiore di metà larghezza × seno della rotazione, altrimenti una parte del solid finisce dietro la scena e i motori ordinano la profondità in modo diverso; Z lontano dalla prospettiva): se un bordo del solid si avvicina al piano della camera (Z vicino alla prospettiva) i motori lo ritagliano in modo diverso e il foglio non coincide; la scena sotto è un testo semplice, sostituibile."],
         ["easing-curves"], ck)
write("solido-bianco-3d-testo", s, {"solid-vicino": {"zSolido": 550, "rotazioneY": 35}, "testo-grande": {"scalaTesto": 60, "zTestoFine": -1200}})

# ---------- 180 banner-testo-scorrevole
N = 6
p = {"text": par("string", "NUOVA COLLEZIONE  •", "Testo del banner (una ripetizione, separatore incluso)"), "durationInFrames": dur(90),
     "periodo": par("number", 960, "Larghezza di una ripetizione (px): distanza percorsa in un ciclo", min=420, max=1400, step=10),
     "altezzaBanner": par("number", 220, "Altezza del banner (px)", min=60, max=600, step=5),
     "direzione": par("enum", "destra", "Verso dello scorrimento", options=["destra", "sinistra"]),
     "easing": ease("linear", ["linear", "sine.inOut"], "Easing (linear = velocità costante, ciclo senza stacco)"),
     "coloreBanner": par("color", "#f4efe6", "Colore del banner"), "color": par("color", "#0b0909", "Colore del testo"),
     **font_params(72), "background": bg("#d94a2b")}
els = [FRAME,
       {"id": "banner", "type": "shape", "parent": "frame", "style": {"position": "relative", "width": "100%", "height": px("altezzaBanner"), "background": P("coloreBanner"), "overflow": "hidden"}},
       {"id": "nastro", "type": "shape", "parent": "banner", "style": {"position": "absolute", "left": "0px", "top": "0px", "height": "100%", "display": "flex", "flexDirection": "row", "width": px("periodo", scale=N)}}]
for i in range(1, N + 1):
    els.append({"id": f"copia{i}", "type": "shape", "parent": "nastro", "style": {"width": px("periodo"), "height": "100%", "display": "flex", "alignItems": "center", "justifyContent": "center", "flexShrink": 0}})
    els.append({"id": f"testo{i}", "type": "text", "parent": f"copia{i}", "text": P("text"), "style": {"fontFamily": P("fontFamily"), "fontSize": px("fontSize"), "color": P("color")}})
meno = P("periodo", scale=-1)
inizio = {"param": "direzione", "map": {"destra": [meno, 0], "sinistra": [0, 0]}}
fine = {"param": "direzione", "map": {"destra": [0, 0], "sinistra": [meno, 0]}}
tr = [{"element": "nastro", "property": "translate", "unit": "px", "keyframes": [{"t": 0, "value": inizio}, {"t": 1, "value": fine, "easing": P("easing")}]}]
ck = [{"frame": 0, "element": "nastro", "property": "translate", "equals": [-960, 0], "when": {"direzione": "destra", "periodo": 960}},
      {"frame": "end", "element": "nastro", "property": "translate", "equals": [0, 0], "when": {"direzione": "destra"}},
      {"frame": 0, "element": "nastro", "property": "translate", "equals": [0, 0], "when": {"direzione": "sinistra"}},
      {"frame": "end", "element": "nastro", "property": "translate", "equals": [-960, 0], "when": {"direzione": "sinistra", "periodo": 960}}]
s = spec("motion-180", "banner-testo-scorrevole", "Banner di testo scorrevole (Motion Tile)", "testo",
         "Un banner largo e basso con il testo ripetuto che scorre senza fine in orizzontale, come Motion Tile con Position animata. Il nastro contiene 6 copie identiche di larghezza fissa e trasla esattamente di una larghezza: l'ultimo fotogramma coincide con il primo, quindi il ciclo si ripete senza stacco.",
         p, els, tr, {"initial": "Banner a tutta larghezza con il testo ripetuto (nastro spostato di una ripetizione verso sinistra se direzione = destra).", "final": "Nastro spostato di una ripetizione: aspetto identico al primo fotogramma, ciclo ripetibile."},
         ["Motion Tile del tutorial usa un Output Width per ripetere il banner: qui 6 copie di larghezza «periodo». Con periodo ≥ 420 px bastano a coprire 1080 px più una ripetizione di scorrimento.",
          "Il testo di una ripetizione deve stare nella larghezza del periodo (default 960 px con corpo 72 px per «NUOVA COLLEZIONE  •»): se è più largo sborda sulla copia vicina.",
          "Il tutorial muove il banner «dal lato sinistro verso destra» (direzione destra, default). Altezza del banner (220 px), periodo, colori e durata (90 fotogrammi, una ripetizione ogni 3 s) sono stimati. Il banner è pre-composto nel tutorial, qui è un elemento diretto."],
         ["easing-curves"], ck)
write("banner-testo-scorrevole", s, {"sinistra": {"direzione": "sinistra"}, "stretto-veloce": {"periodo": 560, "durationInFrames": 45, "altezzaBanner": 140, "fontSize": 40}})

# ---------- 181 typewriter-blinking-cursor
p = {"text": par("string", "Buongiorno mondo", "Testo (una sola riga)"), "durationInFrames": dur(90),
     "lettereTotali": par("integer", 16, "Lettere alla fine (almeno la lunghezza del testo)", min=1, max=200, step=1),
     "fineScrittura": par("number", 0.6, "Quando finisce la scrittura (0-1 della durata; poi resta il solo cursore)", min=0.1, max=1, step=0.05),
     "easingScrittura": ease("linear", ["linear", "power2.inOut"], "Easing della scrittura"),
     "margineSinistro": par("number", 110, "Margine sinistro del testo (px)", min=0, max=600, step=5),
     "larghezzaCursore": par("number", 14, "Larghezza del cursore (px)", min=2, max=60, step=1),
     "altezzaCursore": par("number", 100, "Altezza del cursore (px)", min=20, max=600, step=1),
     "coloreCursore": par("color", "#f4efe6", "Colore del cursore"), "color": par("color", "#f4efe6", "Colore del testo"),
     **font_params(80), "background": bg()}
els = [FRAME,
       {"id": "riga", "type": "group", "parent": "frame", "style": {"justifyContent": "flex-start", "paddingLeft": px("margineSinistro"), "gap": "6px"}},
       {"id": "testo", "type": "text", "parent": "riga", "text": P("text"), "style": {"fontFamily": P("fontFamily"), "fontSize": px("fontSize"), "color": P("color")}},
       {"id": "cursore", "type": "shape", "parent": "riga", "style": {"width": px("larghezzaCursore"), "height": px("altezzaCursore"), "background": P("coloreCursore")}}]
hold = []
for k in range(12):  # 6 lampeggi (acceso/spento ogni 1/12 della durata), salti netti
    v = 1 if k % 2 == 0 else 0
    hold.append({"t": round(k / 12, 6), "value": v})
    hold.append({"t": round((k + 1) / 12 - 0.001, 6), "value": v})
hold.append({"t": 1, "value": 0})
tr = [{"element": "testo", "property": "chars", "keyframes": [{"t": 0, "value": 0}, {"t": P("fineScrittura"), "value": P("lettereTotali"), "easing": P("easingScrittura")}, {"t": 1, "value": P("lettereTotali")}]},
      {"element": "cursore", "property": "opacity", "keyframes": hold}]
ck = [{"frame": 0, "element": "testo", "property": "chars", "equals": 0},
      {"frame": "end", "element": "testo", "property": "chars", "equals": 16, "when": {"lettereTotali": 16}},
      {"frame": 0, "element": "cursore", "property": "opacity", "equals": 1},
      {"frame": 8, "element": "cursore", "property": "opacity", "equals": 0, "when": {"durationInFrames": 90}}]
s = spec("motion-181", "typewriter-blinking-cursor", "Typewriter con cursore lampeggiante", "testo",
         "Il testo si scrive da sinistra a destra, lettera per lettera, con un cursore che lampeggia di continuo e segue la fine del testo (Blinking Cursor / Typewriter Console). Testo allineato a sinistra: se fosse centrato si rivelerebbe dal centro. Il cursore è affiancato al testo in una riga flessibile, quindi avanza da solo con la larghezza visibile.",
         p, els, tr, {"initial": "Nessuna lettera, cursore acceso a sinistra.", "final": "Testo completo con il cursore che continua a lampeggiare dopo l'ultima lettera."},
         ["Velocità di lampeggio 2 del tutorial: 6 lampeggi sulla durata (default 90 fotogrammi = 2 al secondo). I fotogrammi chiave sono a posizioni fisse (1/12 della durata): se si cambia la durata cambia anche la frequenza di lampeggio.",
          "lettereTotali va impostato almeno uguale alla lunghezza del testo (default 16 = «Buongiorno mondo»).",
          "Il cursore lampeggia anche durante la scrittura (come l'effetto automatico). Fine della scrittura al 60% della durata, linear, margine sinistro, dimensioni e colore del cursore sono stimati."],
         ["easing-curves"], ck)
write("typewriter-blinking-cursor", s, {"lenta": {"durationInFrames": 150, "fineScrittura": 0.8}, "cursore-largo": {"larghezzaCursore": 24, "altezzaCursore": 130, "text": "Ciao", "lettereTotali": 4}})

# ---------- 182 text-slide-mid-stop
p = {"text": par("string", "SOSTA", "Testo"), "durationInFrames": dur(90),
     "partenza": par("number", 2040, "Distanza di partenza sotto il centro (px): Y 3000 in AE = 3000 - 960", min=0, max=4000, step=10),
     "arrivo": par("number", -1460, "Posizione finale rispetto al centro (px): Y -500 in AE = -500 - 960", min=-4000, max=0, step=10),
     "inizioSosta": par("number", 0.35, "Quando il testo arriva al centro (0-1 della durata)", min=0.05, max=0.8, step=0.05),
     "fineSosta": par("number", 0.6, "Quando il testo riparte (0-1 della durata)", min=0.2, max=0.95, step=0.05),
     "easingArrivo": ease("power4.out", ["power4.out", "expo.out", "power3.out"], "Easing dell'arrivo (parte veloce, frena)"),
     "easingUscita": ease("power3.in", ["power3.in", "power2.in", "expo.in"], "Easing dell'uscita (accelera)"),
     "color": par("color", "#f4efe6", "Colore del testo"), **font_params(200), "background": bg()}
els = [FRAME, {"id": "testo", "type": "text", "parent": "frame", "text": P("text"), "style": {"fontFamily": P("fontFamily"), "fontSize": px("fontSize"), "color": P("color")}}]
tr = [{"element": "testo", "property": "translate", "unit": "px", "keyframes": [
    {"t": 0, "value": [0, P("partenza")]},
    {"t": P("inizioSosta"), "value": [0, 0], "easing": P("easingArrivo")},
    {"t": P("fineSosta"), "value": [0, 0]},
    {"t": 1, "value": [0, P("arrivo")], "easing": P("easingUscita")}]}]
ck = [{"frame": 0, "element": "testo", "property": "translate", "equals": [0, 2040], "when": {"partenza": 2040}},
      {"frame": "end", "element": "testo", "property": "translate", "equals": [0, -1460], "when": {"arrivo": -1460}},
      {"frame": 45, "element": "testo", "property": "translate", "equals": [0, 0], "when": {"durationInFrames": 90, "inizioSosta": 0.35, "fineSosta": 0.6}}]
s = spec("motion-182", "text-slide-mid-stop", "Testo con sosta a metà percorso", "testo",
         "Il testo sale da sotto il quadro, si ferma al centro dello schermo e poi riparte verso l'alto: nella curva di velocità della posizione Y c'è un tratto piatto (velocità zero) a metà. Parte veloce, frena fino al centro, sosta, poi accelera in uscita. Quattro keyframe di traslazione con un tratto di sosta tra il secondo e il terzo.",
         p, els, tr, {"initial": "Testo sotto il quadro (2040 px sotto il centro).", "final": "Testo sopra il quadro (1460 px sopra il centro)."},
         ["Il valore di posizione Y di After Effects (3000 → -500, centro del quadro 960) è convertito in scostamenti dal centro: +2040 e -1460 px.",
          "Il tutorial disegna la curva a mano nel Value Graph: qui è resa con arrivo power4.out, sosta e uscita power3.in (nessun rimbalzo indietro). Posizione e durata della sosta (35%-60% di 90 fotogrammi) sono stimate.",
          "Durante la sosta il testo è fermo sul centro: con pochi fotogrammi il tratto piatto si riduce a pochi fotogrammi."],
         ["easing-curves"], ck)
write("text-slide-mid-stop", s, {"sosta-lunga": {"inizioSosta": 0.3, "fineSosta": 0.75}, "veloce": {"durationInFrames": 45, "easingArrivo": "expo.out"}})
print("ok")
