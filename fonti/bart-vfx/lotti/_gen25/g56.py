from common import *

# ---------------- 5. envelope-icon ----------------
BW, BH = 700, 480
FL = 260  # altezza dell'aletta
els = [
 {"id": "frame", "type": "frame", "style": {"background": P("background")}},
 {"id": "busta", "type": "shape", "parent": "frame", "style": {"width": f"{BW}px", "height": f"{BH}px", "perspective": "1600px"}},
 {"id": "retro", "type": "shape", "parent": "busta", "style": {
   "position": "absolute", "left": "0px", "top": "0px", "width": f"{BW}px", "height": f"{BH}px", "borderRadius": "36px",
   "background": P("coloreRetro")}},
 {"id": "alettaAperta", "type": "svg", "parent": "busta", "attrs": {"viewBox": f"0 0 {BW} {FL}"}, "style": {
   "position": "absolute", "left": "0px", "top": f"{-FL}px", "width": f"{BW}px", "height": f"{FL}px", "transformOrigin": "50% 100%"}},
 {"id": "alettaAimpronta", "type": "path", "parent": "alettaAperta", "attrs": {
   "d": f"M0 {FL} L{BW//2} 0 L{BW} {FL} Z", "fill": P("coloreRetro"), "stroke": P("coloreRetro"), "strokeWidth": 24, "strokeLinejoin": "round"}},
 {"id": "biglietto", "type": "shape", "parent": "busta", "style": {
   "position": "absolute", "left": "70px", "top": "40px", "width": "560px", "height": "400px", "borderRadius": "20px",
   "backgroundImage": {"template": "linear-gradient(160deg, {coloreBigliettoA} 0%, {coloreBigliettoB} 100%)"}}},
 {"id": "fronte", "type": "svg", "parent": "busta", "attrs": {"viewBox": f"0 0 {BW} {BH}"}, "style": {
   "position": "absolute", "left": "0px", "top": "0px", "width": f"{BW}px", "height": f"{BH}px", "borderRadius": "36px", "overflow": "hidden"}},
 {"id": "latoSx", "type": "path", "parent": "fronte", "attrs": {"d": f"M0 0 L{BW//2} {FL} L0 {BH} Z", "fill": P("coloreLati")}},
 {"id": "latoDx", "type": "path", "parent": "fronte", "attrs": {"d": f"M{BW} 0 L{BW//2} {FL} L{BW} {BH} Z", "fill": P("coloreLati")}},
 {"id": "latoBasso", "type": "path", "parent": "fronte", "attrs": {"d": f"M0 {BH} L{BW//2} {FL} L{BW} {BH} Z", "fill": P("coloreBasso")}},
 {"id": "pieghe", "type": "path", "parent": "fronte", "attrs": {
   "d": f"M0 {BH} L{BW//2} {FL} L{BW} {BH} M0 0 L{BW//2} {FL} L{BW} 0", "fill": "none", "stroke": P("colorePieghe"),
   "strokeWidth": P("spessorePieghe"), "strokeLinejoin": "round"}},
 {"id": "alettaChiusa", "type": "svg", "parent": "busta", "attrs": {"viewBox": f"0 0 {BW} {FL}"}, "style": {
   "position": "absolute", "left": "0px", "top": "0px", "width": f"{BW}px", "height": f"{FL}px", "transformOrigin": "50% 0%"}},
 {"id": "alettaChiusaForma", "type": "path", "parent": "alettaChiusa", "attrs": {
   "d": f"M0 0 L{BW} 0 L{BW//2} {FL} Z", "fill": P("coloreAletta"), "stroke": P("coloreAletta"), "strokeWidth": 4, "strokeLinejoin": "round"}},
]
tracks = [
 {"element": "busta", "property": "scale", "keyframes": [{"t": 0, "value": 0.7}, {"t": 0.35, "value": 1, "easing": "expo.out"}]},
 {"element": "busta", "property": "opacity", "keyframes": [{"t": 0, "value": 0}, {"t": 0.2, "value": 1, "easing": "power2.out"}]},
 {"element": "alettaChiusa", "property": "rotateX", "unit": "deg", "keyframes": [
   {"t": 0, "value": 0}, {"t": 0.3, "value": 0}, {"t": 0.5, "value": -90, "easing": "power2.in"}]},
 {"element": "alettaAperta", "property": "rotateX", "unit": "deg", "keyframes": [
   {"t": 0, "value": 90}, {"t": 0.5, "value": 90}, {"t": 0.7, "value": 0, "easing": "power2.out"}]},
 {"element": "biglietto", "property": "translate", "unit": "px", "keyframes": [
   {"t": 0, "value": [0, 0]}, {"t": 0.55, "value": [0, 0]}, {"t": 1, "value": [0, P("salita", scale=-1)], "easing": P("easing")}]},
]
spec = {"id": "motion-163", "slug": "envelope-icon", "name": "Busta con alette", "category": "ui", "version": "1.0.0",
 "description": "Icona di busta da lettera: retro, aletta superiore, due alette laterali e una a base, tutte triangoli ricavati da un rettangolo con un punto trascinato verso l'alto; un biglietto con gradiente lineare a due colori esce dalla busta e linee di 2 px semitrasparenti suggeriscono le pieghe. L'aletta si apre in 3D (rotateX con prospettiva) e il biglietto sale con coda lunga.",
 "canvas": CANVAS, "duration": DUR,
 "parameters": {
  "durationInFrames": par_dur(72, 12, 600),
  "salita": par_num(260, "Quanto sale il biglietto (px)", 0, 600, 1, "px"),
  "easing": par_easing("expo.out", ["expo.out", "power4.out", "power3.out"], "Easing della salita del biglietto"),
  "coloreRetro": par_col("#c4862a", "Retro della busta e interno dell'aletta aperta"),
  "coloreLati": par_col("#eeb04a", "Alette laterali"),
  "coloreBasso": par_col("#f6c768", "Aletta inferiore"),
  "coloreAletta": par_col("#fbd685", "Aletta superiore chiusa"),
  "coloreBigliettoA": par_col("#ffffff", "Biglietto: punto alto del gradiente"),
  "coloreBigliettoB": par_col("#bcd3ff", "Biglietto: punto basso del gradiente"),
  "colorePieghe": par_col("rgba(255,255,255,0.4)", "Colore delle linee di piega (semitrasparente)"),
  "spessorePieghe": par_num(2, "Spessore delle linee di piega (px, Bart 2)", 1, 12, 1, "px"),
  "background": par_col("#1b1a2e", "Sfondo")},
 "elements": els, "tracks": tracks,
 "states": {"initial": "Busta chiusa, piccola e trasparente, con il biglietto nascosto dietro le alette.",
            "final": "Busta aperta, aletta rovesciata verso l'alto e biglietto uscito di salita px."},
 "constraints": [
  "Valori di Bart: stroke di 2 px, opacità delle linee tra 20% e 50% (poi 20%), gradiente lineare a due colori sul biglietto, retro duplicato con colore diverso. Colori, dimensioni (700 × 480), angoli e tempi sono stimati; le animazioni (apertura, salita) sono un'aggiunta: nel tutorial l'icona è statica.",
  "Le alette sono tracciati poligonali: il punto trascinato verso l'alto di Bart diventa il vertice centrale (350, 260) e gli angoli sono arrotondati da un border-radius con overflow nascosto sul fronte, non da curve.",
  "L'aletta chiusa ruota di −90° attorno al bordo alto e l'aletta aperta (copia rovesciata dietro il biglietto) passa da +90° a 0°: a 90° sono di taglio e invisibili, quindi lo scambio non si vede. Il segno dell'angolo dipende dalla prospettiva (1600 px sul contenitore).",
  "Il flip orizzontale per il lato opposto è risolto disegnando entrambe le alette laterali.",
  "L'opacità reale delle linee è nel colore rgba (0,4) e non ha una traccia: lo spessore e l'opacità sono parametri."],
 "requires": ["easing-curves"],
 "validation": {"checks": [
  {"frame": 0, "element": "busta", "property": "opacity", "equals": 0},
  {"frame": "end", "element": "busta", "property": "opacity", "equals": 1},
  {"frame": 0, "element": "alettaChiusa", "property": "rotateX", "equals": 0},
  {"frame": "end", "element": "alettaChiusa", "property": "rotateX", "equals": -90},
  {"frame": 0, "element": "alettaAperta", "property": "rotateX", "equals": 90},
  {"frame": "end", "element": "alettaAperta", "property": "rotateX", "equals": 0},
  {"frame": 0, "element": "biglietto", "property": "translate", "equals": [0, 0]},
  {"frame": "end", "element": "biglietto", "property": "translate", "equals": [0, -260], "when": {"salita": 260}}]}}
write("envelope-icon", spec, {
 "blu-corta": {"coloreRetro": "#2d5fd0", "coloreLati": "#4a7de8", "coloreBasso": "#6f98f0", "coloreAletta": "#8fb0f5", "salita": 180, "durationInFrames": 48},
 "pieghe-forti": {"colorePieghe": "rgba(255,255,255,0.7)", "spessorePieghe": 4, "salita": 340, "easing": "power4.out"}})

# ---------------- 6. counter-rotating-frame-push ----------------
els = [
 {"id": "frame", "type": "frame", "style": {"background": P("background")}},
 {"id": "controller1", "type": "group", "parent": "frame"},
 {"id": "cornice", "type": "shape", "parent": "controller1", "style": {
   "width": P("larghezzaCornice", unit="px"), "height": P("altezzaCornice", unit="px"), "borderRadius": "70px",
   "border": {"template": "10px solid {coloreCornice}"}, "boxSizing": "border-box", "background": P("coloreFondoCornice")}},
 {"id": "controller2", "type": "group", "parent": "controller1"},
 {"id": "testo", "type": "text", "parent": "controller2", "text": P("text"), "style": dict(FONT)},
]
tracks = [
 {"element": "controller1", "property": "rotate", "unit": "deg", "keyframes": [
   {"t": 0, "value": 0}, {"t": 0.35, "value": P("rotazione1"), "easing": "power2.inOut"},
   {"t": 0.75, "value": P("rotazione1", scale=-1), "easing": "power2.inOut"}, {"t": 1, "value": 0, "easing": "power3.out"}]},
 {"element": "controller1", "property": "translate", "unit": "px", "keyframes": [
   {"t": 0, "value": [0, 0]}, {"t": 0.35, "value": [P("spostamento1"), 0], "easing": "power2.inOut"},
   {"t": 0.75, "value": [P("spostamento1", scale=-1), 0], "easing": "power2.inOut"}, {"t": 1, "value": [0, 0], "easing": "power3.out"}]},
 {"element": "controller2", "property": "rotate", "unit": "deg", "keyframes": [
   {"t": 0, "value": 0}, {"t": 0.35, "value": P("rotazione2", scale=-1), "easing": "power2.inOut"},
   {"t": 0.75, "value": P("rotazione2"), "easing": "power2.inOut"}, {"t": 1, "value": 0, "easing": "power3.out"}]},
 {"element": "controller2", "property": "translate", "unit": "px", "keyframes": [
   {"t": 0, "value": [0, 0]}, {"t": 0.35, "value": [P("spostamento2", scale=-1), 0], "easing": "power2.inOut"},
   {"t": 0.75, "value": [P("spostamento2"), 0], "easing": "power2.inOut"}, {"t": 1, "value": [0, 0], "easing": "power3.out"}]},
]
spec = {"id": "motion-164", "slug": "counter-rotating-frame-push", "name": "Controller con rotazioni contrarie su cornice", "category": "effetto", "version": "1.0.0",
 "description": "Due null in catena ruotano in direzioni opposte (circa da -8 a 8 gradi, poi invertite) con spostamenti laterali contrari: la cornice, agganciata al primo, sembra spingere contro il bordo prima di aprirsi, mentre il contenuto, agganciato al secondo, compensa la rotazione e resta quasi dritto. Il secondo controller è figlio del primo, quindi le rotazioni si sommano lungo la catena.",
 "canvas": CANVAS, "duration": DUR,
 "parameters": {
  "text": par_str("PUSH", "Testo"),
  "durationInFrames": par_dur(48, 8, 600),
  "rotazione1": par_num(8, "Rotazione del primo controller (° — Bart 8)", 0, 30, 0.5, "deg"),
  "rotazione2": par_num(8, "Rotazione contraria del secondo controller (°; uguale al primo = contenuto dritto)", 0, 30, 0.5, "deg"),
  "spostamento1": par_num(36, "Spostamento laterale del primo controller (px)", 0, 300, 1, "px"),
  "spostamento2": par_num(36, "Spostamento laterale contrario del secondo controller (px)", 0, 300, 1, "px"),
  "larghezzaCornice": par_num(900, "Larghezza della cornice (px)", 200, 1080, 1, "px"),
  "altezzaCornice": par_num(1100, "Altezza della cornice (px)", 200, 1920, 1, "px"),
  "coloreCornice": par_col("#ffb27a", "Colore del bordo della cornice"),
  "coloreFondoCornice": par_col("#1d1816", "Colore di fondo della cornice"),
  **font_params(200),
  "background": par_col("#0b0909", "Sfondo")},
 "elements": els, "tracks": tracks,
 "states": {"initial": "Cornice dritta e ferma, al centro.",
            "final": "Cornice di nuovo dritta e ferma, dopo la spinta a destra e il ritorno a sinistra."},
 "constraints": [
  "Valori di Bart: rotazione 8° (il primo a +8 con X a destra, il secondo a −8 con X a sinistra), poi il primo da 8 a −8 e il secondo da −8 a 8. Spostamenti (36 px), dimensioni, tempi e colori sono stime.",
  "Aggiunta non citata: l'ultimo keyframe riporta tutto a 0 (power3.out), così la tecnica si chiude su uno stato di quiete. Il tutorial si ferma alla rotazione invertita.",
  "I due controller sono nulli a pivot centrale (group a tutto quadro): con rotazioni uguali e contrarie il contenuto resta dritto, con valori diversi appare inclinato rispetto alla cornice.",
  "Non modellati: la copia dei keyframe incollata dietro e sovrapposta, F9 (Easy Ease) e l'allungamento con Alt: i tre keyframe usano power2.inOut come mid-graph. L'apertura della cornice dopo la spinta non è inclusa (vedi frame-layout-morph).",
  "La spinta contro il bordo è visibile perché la cornice è larga 900 su 1080 px: ruotata di 8° i suoi angoli toccano e superano i bordi del quadro."],
 "requires": ["easing-curves"],
 "validation": {"checks": [
  {"frame": 0, "element": "controller1", "property": "rotate", "equals": 0},
  {"frame": 0, "element": "controller2", "property": "rotate", "equals": 0},
  {"frame": 16, "element": "controller1", "property": "rotate", "equals": 8, "when": {"durationInFrames": 48, "rotazione1": 8}},
  {"frame": 16, "element": "controller2", "property": "rotate", "equals": -8, "when": {"durationInFrames": 48, "rotazione2": 8}},
  {"frame": 16, "element": "controller1", "property": "translate", "equals": [36, 0], "when": {"durationInFrames": 48, "spostamento1": 36}},
  {"frame": 35, "element": "controller1", "property": "rotate", "equals": -8, "when": {"durationInFrames": 48, "rotazione1": 8}},
  {"frame": 35, "element": "controller2", "property": "rotate", "equals": 8, "when": {"durationInFrames": 48, "rotazione2": 8}},
  {"frame": "end", "element": "controller1", "property": "rotate", "equals": 0},
  {"frame": "end", "element": "controller2", "property": "translate", "equals": [0, 0]}]}}
write("counter-rotating-frame-push", spec, {
 "dritto-storto": {"rotazione1": 12, "rotazione2": 5, "spostamento1": 60, "spostamento2": 20, "durationInFrames": 60},
 "veloce": {"rotazione1": 6, "rotazione2": 6, "spostamento1": 24, "spostamento2": 24, "durationInFrames": 30, "text": "OPEN"}})
