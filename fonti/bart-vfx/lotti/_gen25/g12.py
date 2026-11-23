from common import *

# ---------------- 1. venetian-blinds-wipe ----------------
N = 32
els = [{"id": "frame", "type": "frame", "style": {"background": P("background")}},
       {"id": "strisce", "type": "group", "parent": "frame", "style": {"filter": {"template": "blur({sfumatura|px})"}}}]
tracks = []
for i in range(N):
    eid = f"striscia{i+1:02d}"
    els.append({"id": eid, "type": "shape", "parent": "strisce", "style": {
        "position": "absolute", "left": "-60px", "width": "1200px", "top": P("larghezza", scale=i, unit="px"),
        "background": P("coloreStrisce")}})
    tracks.append({"element": eid, "property": "height", "unit": "px", "keyframes": [
        {"t": 0, "value": P("aperturaIniziale")},
        {"t": 1, "value": P("aperturaFinale"), "easing": P("easing")}]})
els.append({"id": "testo", "type": "text", "parent": "frame", "text": P("text"), "style": dict(FONT)})
tracks.append({"element": "testo", "property": "opacity", "keyframes": [
    {"t": 0, "value": 0}, {"t": 0.4, "value": 0}, {"t": 1, "value": 1, "easing": "power2.out"}]})
spec = {"id": "motion-159", "slug": "venetian-blinds-wipe", "name": "Tendina a veneziana", "category": "transizione", "version": "1.0.0",
 "description": "Strisce orizzontali che si aprono come una veneziana: l'effetto Venetian Blinds di After Effects (direzione 90°, larghezza 90, feather 17) con il completamento animato da 18% a 65%. Usata come track matte mostra la notifica solo dentro le strisce, oppure su un adjustment layer di 2 fotogrammi fa da cambio scena. Qui le strisce sono 32 rettangoli di altezza animata (passo = larghezza) con un leggero blur sul gruppo per il feather.",
 "canvas": CANVAS, "duration": DUR,
 "parameters": {
  "text": par_str("NOTIFICA", "Testo (compare quando le strisce si aprono)"),
  "durationInFrames": par_dur(12, 2, 300),
  "larghezza": par_num(90, "Passo delle strisce (px, larghezza Venetian Blinds)", 60, 240, 1, "px"),
  "aperturaIniziale": par_num(16.2, "Apertura iniziale di ogni striscia (px; 16,2 = 18% di 90)", 0, 240, 0.1, "px"),
  "aperturaFinale": par_num(58.5, "Apertura finale di ogni striscia (px; 58,5 = 65% di 90; uguale al passo = tutto aperto)", 0, 240, 0.1, "px"),
  "sfumatura": par_num(6, "Feather (blur in px; stima per feather 17)", 0, 40, 1, "px"),
  "easing": par_easing("expo.out", ["expo.out", "power4.out", "power2.inOut"], "Easing dell'apertura"),
  "coloreStrisce": par_col("#ff6b57", "Colore delle strisce"),
  **font_params(150),
  "background": par_col("#0b0909", "Sfondo (scena che le strisce coprono)")},
 "elements": els, "tracks": tracks,
 "states": {"initial": "Strisce aperte di aperturaIniziale (circa il 18% del passo), testo invisibile.",
            "final": "Strisce aperte di aperturaFinale (65% del passo), testo visibile sopra."},
 "constraints": [
  "Valori di Bart: direzione 90°, larghezza 90, feather 17, completamento da 18% a 65% in un fotogramma, opacità del livello 25% (non è chiaro su quale livello: non modellata).",
  "Nel tutorial il completamento salta da 18 a 65 in un fotogramma (adjustment layer di 2 fotogrammi): qui la durata è un parametro (default 12) e l'apertura segue un easing a coda lunga; con durationInFrames 2 si ottiene lo scatto originale.",
  "Il completamento è espresso in px di apertura per striscia (le spec non moltiplicano due parametri): 16,2 e 58,5 sono il 18% e il 65% del passo di 90 px. Cambiando il passo, cambiare anche l'apertura.",
  "Solo strisce orizzontali (direzione 90°). Le strisce sono 32 con top = indice × passo: con passo 60 coprono tutto il quadro; con passo maggiore le ultime escono dal quadro.",
  "Il feather è un blur() sul gruppo delle strisce (17 di After Effects → 6 px, stima): sfuma i bordi alti e bassi delle strisce.",
  "Il track matte sul contenuto non è replicato: le strisce sono colorate e il testo sta sopra. Per mascherare un contenuto con le strisce servirebbe una maschera a forma libera, che non esiste."],
 "requires": ["easing-curves"],
 "validation": {"checks": [
  {"frame": 0, "element": "striscia01", "property": "height", "equals": 16.2, "when": {"aperturaIniziale": 16.2}},
  {"frame": "end", "element": "striscia01", "property": "height", "equals": 58.5, "when": {"aperturaFinale": 58.5}},
  {"frame": "end", "element": "striscia22", "property": "height", "equals": 58.5, "when": {"aperturaFinale": 58.5}},
  {"frame": 0, "element": "testo", "property": "opacity", "equals": 0},
  {"frame": "end", "element": "testo", "property": "opacity", "equals": 1}]}}
write("venetian-blinds-wipe", spec, {
 "aperta-tutta": {"aperturaIniziale": 0, "aperturaFinale": 90, "durationInFrames": 18, "easing": "power2.inOut"},
 "strisce-larghe": {"larghezza": 160, "aperturaIniziale": 30, "aperturaFinale": 120, "sfumatura": 14, "coloreStrisce": "#3ddc97", "text": "NEW"}})

# ---------------- 2. curved-motion-path ----------------
W = H = 800
X0, Y0 = 140, 560
X1, Y1 = X0 + W, Y0 + H
D_SCENDE = f"M{X0} {Y0} Q{X0+W//2} {Y0} {X1} {Y1}"
D_SALE = f"M{X0} {Y0} Q{X0+W//2} {Y1} {X1} {Y1}"
D_DIRITTA = f"M{X0} {Y0} Q{X0+W//2} {Y0+H//2} {X1} {Y1}"


def mp(a, b, c):
    return {"param": "curva", "map": {"scende": a, "sale": b, "diritta": c}}


R = 32
els = [{"id": "frame", "type": "frame", "style": {"background": P("background")}},
 {"id": "traccia", "type": "svg", "parent": "frame", "attrs": {"viewBox": "0 0 1080 1920"},
  "style": {"position": "absolute", "left": "0px", "top": "0px", "width": "1080px", "height": "1920px"}},
 {"id": "percorso", "type": "path", "parent": "traccia", "attrs": {"d": mp(D_SCENDE, D_SALE, D_DIRITTA), "stroke": P("coloreTraccia"),
   "strokeWidth": P("spessoreTraccia"), "fill": "none", "strokeLinecap": "round"}},
 {"id": "arrivo", "type": "shape", "parent": "frame", "style": {"position": "absolute", "left": f"{X1-48}px", "top": f"{Y1-48}px", "width": "96px", "height": "96px",
   "borderRadius": "50%", "border": {"template": "6px solid {coloreTraccia}"}, "boxSizing": "border-box"}},
 {"id": "puntoX", "type": "group", "parent": "frame", "style": {"inset": "auto", "left": f"{X0-R}px", "top": f"{Y0-R}px", "width": f"{2*R}px", "height": f"{2*R}px"}},
 {"id": "punto", "type": "shape", "parent": "puntoX", "style": {"position": "absolute", "left": "0px", "top": "0px", "width": f"{2*R}px", "height": f"{2*R}px", "borderRadius": "50%",
   "background": P("colorePunto"), "boxShadow": {"template": "0px 0px 30px {colorePunto}"}}}]
tracks = [
 {"element": "puntoX", "property": "translate", "unit": "px", "keyframes": [{"t": 0, "value": [0, 0]}, {"t": 1, "value": [W, 0], "easing": "linear"}]},
 {"element": "punto", "property": "translate", "unit": "px", "keyframes": [{"t": 0, "value": [0, 0]}, {"t": 1, "value": [0, H], "easing": mp("power2.in", "power2.out", "linear")}]},
 {"element": "percorso", "property": "trim", "keyframes": [{"t": 0, "value": [0, 0]}, {"t": 1, "value": [0, 1], "easing": "linear"}]}]
spec = {"id": "motion-160", "slug": "curved-motion-path", "name": "Traiettoria curva e percorso seguito", "category": "effetto", "version": "1.0.0",
 "description": "Un punto segue un arco invece di una retta, come quando si piega la curva di Position con la Penna o si incolla sulla Position il percorso copiato da una forma. Resa con due movimenti sovrapposti: l'orizzontale è lineare, il verticale ha un easing diverso, e insieme descrivono esattamente una Bezier quadratica; la linea (Trim Paths) mostra il percorso mentre il punto lo percorre.",
 "canvas": CANVAS, "duration": DUR,
 "parameters": {
  "durationInFrames": par_dur(42, 6, 600),
  "curva": {"type": "enum", "default": "scende", "options": ["scende", "sale", "diritta"], "label": "Forma dell'arco (scende: parte in orizzontale; sale: parte in verticale; diritta: nessuna curvatura)"},
  "coloreTraccia": par_col("#ffb27a", "Colore del percorso e del bersaglio"),
  "spessoreTraccia": par_num(6, "Spessore del percorso (px)", 1, 40, 1, "px"),
  "colorePunto": par_col("#f4efe6", "Colore del punto"),
  "background": par_col("#0b0909", "Sfondo")},
 "elements": els, "tracks": tracks,
 "states": {"initial": "Punto all'inizio dell'arco, nessun tratto del percorso disegnato.",
            "final": "Punto sul bersaglio, percorso disegnato per intero."},
 "constraints": [
  "Il tutorial non dà valori numerici (non esagerare la correzione della curva): la geometria (arco di 800 × 800 px da (140, 560) a (940, 1360)) e la durata sono stime.",
  "Il percorso è una Bezier quadratica con x lineare e y con power2.in (scende) o power2.out (sale): è esattamente la traiettoria del punto. Il punto procede a velocità orizzontale costante: l'allineamento dei keyframe alla velocità del tratto e l'Easy Ease del Keyframe Assistant non sono modellati.",
  "La geometria è fissa perché il tracciato SVG non accetta calcoli sui parametri: cambiare l'arco significa cambiare il tracciato nella spec.",
  "Non c'è il plugin del percorso incollato: stesso risultato visivo con keyframe di Position piegati."],
 "requires": ["easing-curves"],
 "validation": {"checks": [
  {"frame": 0, "element": "puntoX", "property": "translate", "equals": [0, 0]},
  {"frame": "end", "element": "puntoX", "property": "translate", "equals": [W, 0]},
  {"frame": "end", "element": "punto", "property": "translate", "equals": [0, H]},
  {"frame": 0, "element": "percorso", "property": "trim", "equals": [0, 0]},
  {"frame": "end", "element": "percorso", "property": "trim", "equals": [0, 1]}]}}
write("curved-motion-path", spec, {
 "arco-sale": {"curva": "sale", "durationInFrames": 36, "coloreTraccia": "#7ad0ff"},
 "diritta": {"curva": "diritta", "durationInFrames": 30}})
